window.__ModuleLoader__.load({id:"dsh-persistent-repair",factory:require=>{
  const R=require("react"), h=R.createElement
  const prefix="【持续模式】"
  function apply(ctx){
    const armedSessions=new Map()
    function Toggle(p){
      const session=p.useSession?p.useSession(x=>x):p.session
      const input=p.useInput?p.useInput(x=>x):p.input
      const sid=p.sessionId
      const draft=input?.draft??""
      const armed=draft.startsWith(prefix)
      const running=!!session?.running
      const [pending,setPending]=R.useState(false)
      const [error,setError]=R.useState("")
      const [active,setActive]=R.useState(()=>running&&armedSessions.get(sid)==="running")
      const busy=["submitting","adjudicating"].includes(input?.phase)
      R.useEffect(()=>{
        if(!running&&armed)armedSessions.set(sid,"draft")
        if(running&&armedSessions.has(sid)){armedSessions.set(sid,"running");setActive(true)}
        if(!running&&!armed&&!busy){
          setActive(false)
          const wait=setTimeout(()=>armedSessions.delete(sid),1500)
          return ()=>clearTimeout(wait)
        }
      },[armed,running,sid,busy])
      if(session?.removed)return null
      const on=running?active:armed
      const title=running?(active?"停止当前持续任务":"当前任务运行中，请在发送前开启持续验收"):
        armed?"取消持续验收，保留草稿":"同轮验收 · 失败换方法，有新证据立即继续。无新证据逐步延长等待，无固定重试上限，会使用模型额度。"
      async function toggle(){
        if(pending||busy)return
        setError("")
        if(!running){
          const goal=ctx.sessions.binding(sid)?.session?.projections?.faceOf("goal")?.getSnapshot()?.goal
          if(!armed&&goal?.phase==="active"){setError("请先暂停旧目标");return}
          if(!armed&&draft.trimStart().startsWith("/")){setError("请先退出斜杠命令");return}
          if(armed)armedSessions.delete(sid)
          else armedSessions.set(sid,"draft")
          p.inputActions.setDraft(armed?draft.slice(prefix.length):prefix+draft)
          if(typeof p.inputActions.focus==="function")p.inputActions.focus()
          return
        }
        if(!active)return
        setPending(true)
        try{
          const face=ctx.sessions.binding(sid)?.session
          if(!face||!(await face.cancel()).ok)throw Error("请用原生停止按钮")
          armedSessions.delete(sid);setActive(false)
        }catch(e){setError(String(e.message))}finally{setPending(false)}
      }
      return h("button",{type:"button",role:"switch","aria-checked":!!on,"aria-label":"持续验收",
        title:error||title,disabled:pending||busy||(running&&!active),
        onMouseDown:e=>e.preventDefault(),onClick:toggle,
        style:{display:"inline-flex",alignItems:"center",gap:5,border:"1px solid "+(on?"#3984fa70":"#8884"),borderRadius:16,
          padding:"0 8px",height:27,whiteSpace:"nowrap",cursor:"pointer",fontSize:12,fontWeight:500,
          background:on?"#3984fa18":"transparent",color:error?"#dd5348":on?"var(--dsw-alias-label-link,#3984fa)":"inherit"}},
        h("span",{style:{display:"inline-flex",alignItems:"center",width:23,height:14,borderRadius:8,background:on?"#377ff1":"#8889"}},
        h("span",{style:{borderRadius:"50%",height:10,width:10,background:"white",transform:on?"translateX(11px)":"translateX(2px)",transition:"transform .14s"}})),
        error?"请检查":pending?"停止中":running&&active?"持续中":"持续验收")
    }
    ctx.slots.inject("conversation.input.right",()=>ctx.slots.register({name:"conversation.input.right",id:"dsh-continuous-toggle",order:5,label:"持续验收"},props=>h(Toggle,{...props,key:props.sessionId})))
  }
  return {inject:["slots","sessions"],apply}
}})
