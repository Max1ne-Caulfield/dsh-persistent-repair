import {test} from 'node:test'
import assert from 'node:assert/strict'
import {apply} from '../host-3.2.0.js'

function setup(marked=true){
  const events=[], hooks={}, queue=[], controller=new AbortController()
  const session={requestHeader:()=>({tools:state.tools||[]}),header:{},id:'fixture',snapshotEvents:(a,b)=>events.slice(a,b)}
  const agent={session,model:{current:()=>({provider:'mock',model:'mock'})},
    inbox:{nextStep:queue,nextTurn:[]},inject:m=>queue.push(m)}
  const state={checks:0,plans:0,pass:false}
  const llm={prepareCall:async()=>({config:{},async *stream(opts){
    const p=JSON.parse(opts.messages[0].content[0].text)
    let result
    if(p.observations){
      state.probes=(state.probes||0)+1
      result={tool:'ops_grep',probe:'查找测试用例的名称',expected:'匹配行号'}
    }else if(!p.criteria){
      state.plans++
      result={criteria:[{need:'运行检查',tool:true}]}
    }else{
      state.checks++
      result={next:state.next,verdict:state.pass?'pass':'retry',gap:state.pass?'':'缺少证据',
        items:[{id:0,quote:'检查完成',met:true,evidence:[p.tools.at(-1)?.seq??-1]}]}
    }
    yield {type:'text-delta',text:JSON.stringify(result)}
    yield {type:'finish',reason:{kind:'stop'}}
  }})}
  apply({on:(key,fn)=>hooks[key]=fn,llm,goals:{get:()=>undefined}})
  function emit(type,data){
    const e={seq:events.length,type,data}
    events.push(e)
    hooks['session/event'](session,e)
  }
  emit('turn/start',{})
  emit('user/message',{source:{kind:'user'},content:[{type:'text',text:(marked?'【持续模式】':'')+'运行检查'}]})
  async function step(output,failed=false,answer='检查完成'){
    for(const msg of queue.splice(0))emit('user/message',msg)
    if(output){
      const id=String(events.length)
      emit('assistant/message',{message:{content:[{type:'tool-call',name:'check',id,arguments:'{}'}]}})
      emit('tool/result',{message:{toolCallId:id,isError:failed,content:[{type:'text',text:output}]}})
    }
    emit('assistant/message',{message:{content:[{type:'text',text:answer}]}})
    await hooks['agent/turn-stopping']({agent,signal:controller.signal})
  }
  return {step,state,queue,controller}
}
test('普通会话不请求验收',async()=>{
  const f=setup(false)
  await f.step()
  assert.equal(f.state.plans,0)
  assert.equal(f.queue.length,0)
})
test('拒绝无法核实的完成声明，成功输出可以通过',async()=>{
  const f=setup()
  f.state.pass=true
  await f.step()
  assert.equal(f.queue.length,1)
  await f.step('ok')
  assert.equal(f.queue.length,0)
  assert.equal(f.state.plans,1)
})
test('不同错误持续推进，超过 32 次仍可通过', {timeout:4000},async()=>{
  const f=setup()
  for(let i=0;i<44;i++){
    await f.step('error '+i,true)
    assert.equal(f.queue.length,1)
  }
  f.state.pass=true
  await f.step('ok')
  assert.equal(f.queue.length,0)
  assert.equal(f.state.checks,45)
})
test('停止信号禁止继续注入',async()=>{
  const f=setup()
  f.controller.abort()
  await f.step()
  assert.equal(f.queue.length,0)
  assert.equal(f.state.checks,0)
})

test('点名工具，重复状态不再通过整轮复查，取得新证据才放行',async()=>{
  const f=setup()
  f.state.tools=[{name:'ops_status'},{name:'ops_grep'}]
  f.state.next={tool:'ops_status',probe:'查看运行状态',expected:'任务的退出码'}
  await f.step('partial',false,'尚未完成，没有新结果')
  assert.match(f.queue[0].content[0].text,/先调用 ops_status.*查看运行状态.*退出码/)
  f.state.pass=true
  await f.step(null,false,'本轮仍没有新的完成证据')
  assert.equal(f.state.checks,1)
  assert.equal(f.state.probes,1)
  assert.match(f.queue[0].content[0].text,/先调用 ops_grep.*匹配行号/)
  await f.step('test passed')
  assert.equal(f.queue.length,0)
  assert.equal(f.state.checks,2)
})
test('派发回执不能作为执行成功证据',async()=>{
  const f=setup()
  f.state.pass=true
  await f.step('{ dispatched: true, foregroundChanged: false }')
  assert.equal(f.queue.length,1)
  await f.step('test passed')
  assert.equal(f.queue.length,0)
})
