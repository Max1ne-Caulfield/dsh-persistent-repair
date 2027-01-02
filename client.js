window.__ModuleLoader__.load({id:"dsh-persistent-repair",factory:require=>{
 const R=require("react"),h=R.createElement,prefix="【持续模式】"
 const css=`
 .dp36,.dp36 *{box-sizing:border-box!important;font-family:"Segoe UI Variable","Segoe UI","Microsoft Yahei UI",sans-serif}
 .dp36 button,.dp36 button:hover{appearance:none;border:none;box-shadow:none;outline-offset:2px;background:none;padding:0;margin:0;display:flex;align-items:center;justify-content:center;gap:3px;line-height:1;cursor:pointer;color:inherit;min-width:0}
 .dp36 button:focus-visible,.dp36 [role=slider]:focus-visible{outline:2px solid #9dccff;outline-offset:2px}
 .dp36 button:disabled{opacity:.43;cursor:default}
 .dp36 svg{display:block;flex-shrink:0}
 .dp36 button.dp36-pill{height:27px;border-radius:16px;gap:6px;padding:0 8px;font-size:12px;font-weight:550;white-space:nowrap;box-shadow:inset 0 0 0 1px #8884;transition:color .21s,background .21s,box-shadow .21s}
 .dp36 button.dp36-pill:hover,.dp36 button.dp36-pill[aria-expanded=true]{background:#8882;box-shadow:inset 0 0 0 1px #8887}
 .dp36 button.dp36-pill.active{background:linear-gradient(112deg,#754bb9,#49227e,#7453a2);background-size:180% 100%;color:white;animation:dp36glow 5s ease-in-out infinite alternate;box-shadow:inset 0 0 0 1px #c9a2ff66}
 .dp36-panel{position:fixed;inset:auto;margin:0;padding:0;width:min(318px,calc(100vw - 16px));height:122px;overflow:visible;background:linear-gradient(#2c2a2c,#302e30);color:#bcbabd;border:1px solid #ffffff0d;border-radius:20px;box-shadow:0 7px 28px #0004,0 1px 4px #0002;isolation:isolate;user-select:none;transform-origin:50% 100%;color-scheme:dark}
 .dp36-panel:popover-open{display:block;animation:dp36open .2s cubic-bezier(.19,.84,.32,1.14)}
 .dp36-panel::backdrop{background:transparent}
 .dp36-panel button.dp36-util{position:absolute;top:8px;width:32px;height:32px;border-radius:50%;transition:background .18s,color .18s,transform .25s}
 .dp36-panel button:not(:disabled):hover{background:#ffffff0c;color:white}
 .dp36-panel button.dp36-util:not(:disabled):active{transform:scale(.86)}
 .dp36-panel button.dp36-reset:hover svg{transform:rotate(-44deg)}
 .dp36-panel button.dp36-util svg{transition:transform .28s}
 .dp36-level{position:absolute;top:12px;left:40px;right:40px;text-align:center;color:var(--ink);font-size:18px;font-weight:600;line-height:24px;animation:dp36level .18s ease-out}
 .dp36-panel button.dp36-model{position:absolute;left:39px;top:37px;width:calc(100% - 78px);height:22px;font-size:15px;letter-spacing:-.24px;border-radius:7px;font-weight:450}
 .dp36-model span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .dp36-slider{position:absolute;bottom:12px;left:14px;right:14px;height:38px;cursor:pointer;touch-action:none;border-radius:24px}
 .dp36-track,.dp36-fill,.dp36-starfield{position:absolute;inset:4px 45px 4px 0;border-radius:20px;overflow:hidden;background:#454345;box-shadow:inset 0 0 0 1px #ffffff0a;transition:right .32s cubic-bezier(.2,.85,.19,1)}
 .dp36-fill{inset:4px auto 4px 0;width:var(--x);background:linear-gradient(100deg,#058bff,var(--blue));transition:width .31s cubic-bezier(.2,.85,.19,1),opacity .22s,background .22s}
 .dp36-starfield{opacity:0;background:linear-gradient(115deg,#725b9d,#522482 36%,#654692 62%,#493562,#664293);background-size:155% 100%;transition:opacity .28s,right .32s;box-shadow:inset 0 1px 2px #ffffff24}
 .dp36-cosmos{position:absolute;overflow:hidden;inset:4px 45px 4px 0;border-radius:20px;background:linear-gradient(112deg,#1168ca,#173997 48%,#2b328a 74%,#3474ca);box-shadow:inset 0 1px 2px #b5e5ff45;opacity:0;transition:opacity .28s,right .32s}
 .dp36-cosmos b{position:absolute;inset:-65% -28%;background:radial-gradient(ellipse 26% 35% at 28% 47%,#61ddffc4,transparent),radial-gradient(ellipse 25% 40% at 62% 66%,#7975ffda,transparent),radial-gradient(ellipse 22% 32% at 74% 33%,#159dfccc,transparent);animation:dp36cloud 5.3s ease-in-out infinite alternate;filter:blur(3px)}
 .dp36-cosmos b+b{background:radial-gradient(ellipse 38% 13% at 42% 53%,#a0eaff8c,transparent),radial-gradient(ellipse 26% 25% at 68% 44%,#5a8bffa6,transparent);animation-duration:3.9s;animation-direction:alternate-reverse;filter:blur(4px)}
 .dp36-cosmos i{position:absolute;width:calc(var(--d) * .8);height:calc(var(--d) * .8);border-radius:50%;background:#f0fbff;box-shadow:0 0 3px #84ebff;animation:dp36ice var(--dur) ease-in-out var(--delay) infinite alternate}
 .dp36-cosmos i:nth-child(9n){box-shadow:0 0 4px 1px #87dfff;background:white}
 .dp36-slider.maximal .dp36-cosmos{opacity:1}
 .dp36-slider.infinite .dp36-cosmos{right:0}
 .dp36-slider:not(.maximal) .dp36-cosmos *{animation-play-state:paused}
 .dp36-slider.maximal .dp36-dot{opacity:.45}
 @keyframes dp36ice{from{opacity:.22;transform:translate(-3px,1px) scale(.64)}to{opacity:.95;transform:translate(4px,-1px) scale(1.12)}}
 @keyframes dp36cloud{from{transform:translate(-8%,3%) rotate(-6deg)}to{transform:translate(10%,-3%) rotate(5deg)}}
 .dp36-slider.infinite .dp36-starfield{opacity:1;right:0}
 .dp36-slider.infinite .dp36-track{right:0}
 .dp36-slider.infinite .dp36-fill{opacity:0}
 .dp36-starfield i{position:absolute;width:var(--d);height:var(--d);border-radius:50%;background:#f4e5ff;animation:dp36stars var(--dur) ease-in-out var(--delay) infinite alternate;box-shadow:0 0 3px #d5b5ff60}
 .dp36-slider:not(.infinite) .dp36-starfield i{animation-play-state:paused}
 .dp36-dot{position:absolute;top:50%;width:5px;height:5px;transform:translate(-50%,-50%);border-radius:99px;background:#f1f1f257;transition:opacity .18s}
 .dp36-dot.missing{background:transparent;border:1px solid #acaaad77}
 .dp36-slider.infinite .dp36-dot{opacity:0}
 .dp36-thumb,.dp36-orb{position:absolute;top:50%;display:grid;place-items:center;transform:translate(-50%,-50%);background:white;border-radius:50%;width:35px;height:35px;color:#656367;box-shadow:0 1px 3px #0001}
 .dp36-thumb{left:var(--x);transition:left .32s cubic-bezier(.18,.87,.22,1.09),scale .18s;z-index:2}
 .dp36-orb{right:0;transform:translateY(-50%);transition:color .2s,transform .23s,opacity .19s}
 .dp36-orb:hover{color:#6d35c2;transform:translateY(-50%) scale(1.06)}
 .dp36-thumb svg{opacity:0;transform:scale(.2) rotate(-50deg);transition:opacity .15s,transform .25s}
 .dp36-slider.infinite .dp36-thumb svg{opacity:1;transform:none;transition-delay:.08s;color:#5c2aa6}
 .dp36-slider.infinite .dp36-orb{opacity:0;transform:translateY(-50%) scale(.78)}
 .dp36-slider.drag .dp36-thumb,.dp36-slider.drag .dp36-fill{transition:none}
 .dp36-slider.drag .dp36-thumb{box-shadow:0 0 0 4px #ffffff1f,0 1px 6px #0002}
 .dp36-slider[aria-disabled=true]{opacity:.65;cursor:default}
 .dp36-note{position:absolute;left:0;right:0;bottom:76px;text-align:center;color:#ffbcac;background:#302e30;line-height:19px;font-size:12px;border-radius:9px;padding:3px}
 @keyframes dp36stars{0%{opacity:.14;transform:translate(-4px,2px) scale(.66)}60%{opacity:.78}100%{opacity:.36;transform:translate(6px,-2px) scale(1.16)}}
 @keyframes dp36level{from{opacity:.35;transform:translateY(3px)}}
 @keyframes dp36glow{from{background-position:0 50%}to{background-position:100% 50%}}
 @keyframes dp36open{from{opacity:0;transform:scale(.94) translateY(5px)}}
 [class$="_standardControls"]:has(.dp37-unified) > [class$="_model"]{display:none!important}
 .dp37-unified{min-width:0;max-width:min(270px,56vw)}
 .dp36 button.dp36-pill,.dp36 button.dp36-pill:hover,.dp36 button.dp36-pill.active{max-width:100%;font-size:15px;letter-spacing:-.25px;line-height:20px;height:35px;color:inherit;border-radius:19px;padding:0 12px;gap:5px;box-shadow:none;animation:none;background:none;font-weight:500}
 .dp36 button.dp36-pill:hover,.dp36 button.dp36-pill[aria-expanded=true]{background:#ffffff14;box-shadow:none}
 .dp37-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
 .dp37-effort{opacity:.68;flex-shrink:0}
 .dp36-pill.active .dp37-effort{opacity:1;color:#c999ff;display:flex;align-items:center}
 .dp37-tip{position:fixed;inset:auto;margin:0;white-space:nowrap;padding:6px 7px 6px 15px;font:500 16px/23px "Segoe UI","Microsoft Yahei UI",sans-serif;color:#f3f2f3;background:#2b292b;border:1px solid #ffffff0c;border-radius:20px;box-shadow:0 5px 15px #0002;pointer-events:none}
 .dp37-tip:popover-open{display:flex;gap:12px;animation:dp36level .14s ease-out}
 .dp37-tip kbd{font:inherit;font-size:15px;line-height:23px;color:#fff;padding:0 8px;background:#ffffff38;border-radius:13px}
 .dp36-panel{background:linear-gradient(165deg,#2d2b2d,#302e30);height:148px;overflow:hidden;transition:height .21s cubic-bezier(.2,.82,.26,1)}
 .dp36-panel .dp36-level{font-size:17px;top:12px}
 .dp36-panel .dp36-slider{bottom:36px}
 .dp36-panel .dp36-model{top:36px}
 .dp36-panel button.dp37-review-row{position:absolute;left:12px;right:12px;bottom:6px;height:26px;padding:0 10px;border-top:1px solid #ffffff0d;border-radius:0 0 12px 12px;justify-content:space-between;font-size:12px;color:#b2afb2;font-weight:450;gap:6px;transition:color .15s,background .15s}
 .dp36-panel button.dp37-review-row:hover{color:#f0eef0;background:#ffffff08}
 .dp36-panel button.dp37-review-row.custom{color:#c9a6ff}
 .dp37-efforts{display:flex;gap:4px;padding:4px 8px 6px}
 .dp37-menu button.dp37-epill{flex:1;height:24px;border-radius:12px;font-size:11.5px;color:#b7b4b7;background:#ffffff08;border:1px solid #ffffff0d;transition:background .14s,color .14s,border-color .14s}
 .dp37-menu button.dp37-epill:hover{background:#ffffff14;color:#fff}
 .dp37-menu button.dp37-epill.on{background:#7c4dff33;border-color:#b987fc88;color:#e4d3ff;font-weight:600}
 .dp36-panel button.dp36-history{position:absolute;top:8px;left:6px}
 .dp37-snap-dot{position:absolute;top:6px;right:6px;width:6px;height:6px;border-radius:50%;background:#7ee787;box-shadow:0 0 5px #7ee787aa;pointer-events:none}
 .dp37-snap-bar{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:4px 8px 6px}
 .dp37-snap-meta{font-size:12px;color:#b2afb2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
 .dp37-menu button.dp37-snap-btn{flex-shrink:0;height:25px;padding:0 10px;border-radius:12px;font-size:12px;font-weight:600;color:#e8f5ea;background:#2f6f4488;border:1px solid #7ee78755;transition:background .14s}
 .dp37-menu button.dp37-snap-btn:hover:not(:disabled){background:#3b8a55aa;color:#fff}
 .dp37-menu button.dp37-snap-toggle{width:100%;height:28px;padding:0 9px;justify-content:space-between;border-radius:8px;font-size:12px;color:#b7b4b7;margin-bottom:4px}
 .dp37-snap-switch{width:28px;height:16px;border-radius:99px;background:#ffffff1a;position:relative;flex-shrink:0;transition:background .16s}
 .dp37-snap-switch:before{content:"";position:absolute;top:2px;left:2px;width:12px;height:12px;border-radius:50%;background:#d8d5d8;transition:transform .16s}
 .dp37-snap-switch.on{background:#3b8a55}
 .dp37-snap-switch.on:before{transform:translateX(12px);background:#fff}
 .dp37-snap-item{border-radius:10px;transition:background .13s}
 .dp37-snap-item:hover{background:#ffffff08}
 .dp37-menu button.dp37-snap-row{width:100%;padding:6px 10px;min-height:36px;border-radius:10px;justify-content:space-between;text-align:left;gap:8px}
 .dp37-snap-info{display:flex;flex-direction:column;gap:2px;min-width:0;text-align:left}
 .dp37-snap-label{font-size:13px;color:#f4f2f4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 .dp37-snap-sub{font-size:11px;color:#9d9a9d;font-variant-numeric:tabular-nums}
 .dp37-snap-confirm{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:4px 10px 7px;font-size:11.5px;color:#ffd2a6}
 .dp37-snap-actions{display:flex;gap:4px;flex-shrink:0}
 .dp37-menu button.dp37-snap-act{height:22px;padding:0 8px;border-radius:8px;font-size:11.5px;background:#ffffff12;color:#e6e3e6}
 .dp37-menu button.dp37-snap-act.danger{background:#c2410c88;color:#fff;border:1px solid #fb923c66}
 .dp37-menu button.dp37-snap-act.danger:hover:not(:disabled){background:#ea580caa}
 .dp37-menu .dp37-ok{color:#9bd6a8}
 .dp36-panel.dp37-list{height:min(var(--list-h),var(--room,400px));background:linear-gradient(155deg,#2a282a,#312f31)}
 .dp37-view{position:absolute;inset:0;transition:transform .22s cubic-bezier(.2,.82,.26,1),opacity .16s}
 .dp37-list .dp37-view{transform:translateX(-40%);opacity:0;pointer-events:none;visibility:hidden}
 .dp37-menu{position:absolute;inset:0;outline:none;overflow-y:auto;overscroll-behavior:contain;padding:6px 6px 8px;scrollbar-width:thin;scrollbar-color:#727072 transparent;animation:dp37enter .2s ease-out}
 @keyframes dp37enter{from{opacity:0;transform:translateX(30px)}}
 .dp37-menu::-webkit-scrollbar{width:9px}
 .dp37-menu::-webkit-scrollbar-thumb{background:#727072;border-radius:8px;border:1px solid transparent;background-clip:padding-box}
 .dp37-menu button.dp37-back,.dp37-menu .dp37-group{height:30px;padding:0 9px;justify-content:flex-start;font-size:16px;font-weight:550;line-height:30px;color:#aeacae;border-radius:9px}
 .dp37-menu .dp37-group{height:24px;line-height:22px;font-size:15px;margin:0 0 4px}
 .dp37-menu button.dp37-default{color:#f0eef0;font-size:16px;margin-top:5px;font-weight:550;height:25px;padding:0 9px;border-radius:8px;width:100%;justify-content:flex-start}
 .dp37-menu button.dp37-option{font-size:15px;line-height:20px;letter-spacing:-.18px;padding:0 14px 0 9px;width:100%;height:36px;color:#f4f2f4;border-radius:10px;justify-content:space-between;text-align:left;font-weight:470;transition:background .13s}
 .dp37-menu button.dp37-option svg{color:#d2cfd2}
 .dp37-menu button.dp37-option:hover,.dp37-menu button.dp37-option:focus-visible{background:#ffffff10;outline:none}
 .dp37-menu .dp37-status{padding:6px 9px;font-size:13px;line-height:18px;color:#cecbce}
 .dp37-menu .dp37-error{color:#ffc2b4;position:sticky;bottom:0;background:#352e2e;border-radius:8px}
 .dp37-menu button.dp37-back:hover:before{content:"‹";font-size:18px}
 .dp37-menu button.dp37-back:hover{gap:5px}
 @media(max-width:580px){.dp36 button.dp36-pill{font-size:13px;padding:0 6px}.dp37-unified{max-width:49vw}}
 .dp36-slider{container-type:inline-size;isolation:isolate}
 .dp36-slider .dp36-thumb{left:0;transform:translate3d(calc(var(--drag-x,var(--at)) - 17.5px),-50%,0);transition:transform .27s cubic-bezier(.2,.82,.22,1.04);will-change:transform}
 .dp36-slider .dp36-fill{width:100%;transform:translate3d(calc(var(--drag-x,var(--at)) - 100%),0,0);transition:transform .25s ease-out,opacity .17s}
 .dp38-clip{position:absolute;inset:4px 0;border-radius:20px;overflow:hidden}
 .dp38-clip .dp36-fill{inset:0;border-radius:0}
 .dp36-slider.drag .dp36-thumb,.dp36-slider.drag .dp36-fill{transition:none}
 .dp36-slider .dp36-starfield,.dp36-slider .dp36-cosmos{contain:paint;transition:opacity .21s}
 .dp36-slider .dp36-starfield{right:0}
 .dp36-slider.infinite .dp36-starfield{animation:none}
 .dp36-slider.infinite .dp36-cosmos{right:45px}
 .dp36-slider .dp36-cosmos b,.dp36-slider .dp36-cosmos b+b{filter:none}
 .dp36-slider .dp38-sky{position:absolute;inset:0;animation:dp38twinkle 3.3s ease-in-out infinite alternate;pointer-events:none}
 .dp36-slider .dp38-sky:nth-of-type(2){animation-duration:2.6s;animation-delay:-1.7s}
 .dp36-slider .dp38-sky:nth-of-type(3){animation-duration:4.2s;animation-delay:-3.2s}
 .dp36-slider:not(.infinite) .dp36-starfield *,.dp36-slider:not(.maximal) .dp36-cosmos *,.dp37-list .dp36-slider *{animation-play-state:paused!important}
 .dp36-starfield:before{content:"";position:absolute;inset:-40% -30%;background:radial-gradient(ellipse 36% 50% at 57% 40%,#ad7af599,transparent),radial-gradient(ellipse 24% 54% at 18% 64%,#738fff80,transparent);animation:dp36cloud 5s ease-in-out infinite alternate}
 .dp36-slider:not(.infinite) .dp36-starfield:before{animation-play-state:paused}
 @keyframes dp38twinkle{from{opacity:.36;transform:translate3d(-3px,1px,0)}to{opacity:.96;transform:translate3d(4px,-1px,0)}}
 .dp38-charging .dp36-level{animation:none;color:#999699}
 .dp38-word{position:relative;display:inline-block}
 .dp38-word:after{content:"Persistent";position:absolute;inset:0;background:linear-gradient(105deg,#87adff,#dbb3ff 38%,#b28bff 72%,#f3dfff);background-clip:text;-webkit-background-clip:text;color:transparent;animation:dp38charge .9s linear both}
 @keyframes dp38charge{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
 .dp38-prompt{position:absolute;top:36px;left:0;right:0;color:#bcb8bc;text-align:center;font-size:14px;line-height:21px;font-weight:600}
 .dp38-charging .dp36-slider.infinite .dp36-starfield{background:linear-gradient(104deg,#547bff,#90a1ff 25%,#ab71ff 54%,#6a34ed 82%,#6146ff)}
 .dp38-charging .dp36-slider.infinite .dp36-orb{opacity:1;transform:translateY(-50%) scale(.95);z-index:3}
 .dp38-charging .dp36-slider.infinite .dp36-thumb{transform:translate3d(calc(100cqw - 60px),-50%,0) scale(1.1);animation:dp38merge .9s cubic-bezier(.25,.7,.48,1) both}
 .dp38-charging .dp36-slider.infinite .dp36-thumb svg{opacity:0;transition:none}
 @keyframes dp38merge{from{transform:translate3d(calc(100cqw - 75px),-50%,0)}65%{transform:translate3d(calc(100cqw - 56px),-50%,0) scale(1.08)}to{transform:translate3d(calc(100cqw - 35px),-50%,0)}}
 @media(prefers-reduced-motion:reduce){.dp38-word:after{animation:none;clip-path:none}.dp38-charging .dp36-slider.infinite .dp36-thumb{animation:none}}
 @media(prefers-reduced-motion:reduce){.dp36 *,.dp36-panel:popover-open{animation:none!important;transition:none!important}.dp36-starfield i,.dp36-cosmos i{opacity:.55}}
 `
 const icons={check:"M3.5 12.4 10 19 20.5 5",loop:"M12 12C9.4 9 8 7.7 5.9 7.7a4.3 4.3 0 1 0 0 8.6c4.2 0 8-8.6 12.2-8.6a4.3 4.3 0 1 1 0 8.6C16 16.3 14.6 15 12 12Z",flash:"M13.7 2.5 4 13h7l-.7 8.5L20 10h-7l.7-7.5Z",history:"M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2",reset:"M3.5 4v5h5M4 8.5a9 9 0 1 1-.5 6.5",chev:"m9 5 7 7-7 7"}
 const icon=(name,width=19)=>h("svg",{width,height:width,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.55,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true},h("path",{d:icons[name]}))
 const stars=Array.from({length:3},(_,layer)=>{
   const background=Array.from({length:16},(_,j)=>{
     const i=j*3+layer
     return "radial-gradient(circle at "+(4+i*79%91)+"% "+(8+(i*i*7+i*11)%84)+"%,#fff "+(.36+i*17%11/12)+"px,transparent "+(1.1+i*17%11/12)+"px)"
   }).join(",")
   return h("span",{className:"dp38-sky",key:layer,style:{background}})
 })
 function choices(model,provider){
   const offered=model?.reasoning?.efforts||[]
   const ids=offered.map(e=>e.id)
   const alias=!ids.includes("low")&&provider==="aliyun-bailian"
   const names={off:alias?"Low":"Off",minimal:"Minimal",low:"Low",medium:"Medium",high:"High",xhigh:"Max",max:"Max"}
   const hidden=["deepseek-account","deepseek-official"].includes(provider)
   const levels=offered.filter(e=>e.id!=="off"||!hidden||model.reasoning.defaultEffort==="off")
     .map(e=>({id:e.id,label:e.id==="xhigh"&&ids.includes("max")?"XHigh":names[e.id]||e.name||e.id}))
   if(!levels.length)return [{id:undefined,label:"默认"}]
   return levels
 }
 function modelKey(provider,id){return JSON.stringify([provider,id])}
 function apply(ctx){
  const armedSessions=new Map()
  const listeners=new Set(),switched=new Set()
  const subscribe=fn=>{listeners.add(fn);return ()=>listeners.delete(fn)}
  function update(sid,disabled){
    if(disabled)switched.add(sid)
    else switched.delete(sid)
    for(const fn of listeners)fn()
  }
  async function disable(sid){
    const result=await ctx.remote.commands.execute(sid,"/persist off",[])
    if(!result?.ok||result.value?.result?.kind!=="success")throw Error("请发送 /persist off")
    armedSessions.delete(sid)
    update(sid,true)
  }
  function LiveOff(p){
    const sid=p.sessionId
    const running=p.useSession?p.useSession(s=>!!s?.running):!!p.session?.running
    const off=R.useSyncExternalStore(subscribe,()=>switched.has(sid))
    const [pending,setPending]=R.useState(false),[error,setError]=R.useState("")
    R.useEffect(()=>{if(!running){if(switched.has(sid))update(sid,false);setError("")}},[running,sid])
    if(!running||off)return null
    const known=armedSessions.has(sid)
    return h("button",{type:"button","aria-label":"关闭持续模式",title:error||"关闭持续模式，保留当前普通任务。停止整轮请点原生停止按钮。",disabled:pending,
      style:{display:"inline-flex",alignItems:"center",gap:4,flexShrink:0,padding:"0 8px",height:27,borderRadius:15,border:"1px solid #b987fc66",cursor:"pointer",color:error?"#ff906a":"#be94fc",background:"#a86ffe14",fontSize:12,whiteSpace:"nowrap"},
      onMouseDown:e=>e.preventDefault(),onClick:async()=>{
        if(pending)return
        setPending(true)
        try{await disable(sid)}catch{setError("请发送 /persist off")}finally{setPending(false)}
      }},icon("loop",17),pending?"关闭中":error||(known?"关闭持续":"×"))
  }
  ctx.slots.inject("conversation.input.left",()=>ctx.slots.register({name:"conversation.input.left",id:"dsh-persistent-disable",order:1,label:"关闭持续模式"},props=>h(LiveOff,{...props,key:"off-"+props.sessionId})))
  const isMac=typeof navigator!=="undefined"&&/Mac|iPhone|iPad|iPod/i.test(navigator.platform||navigator.userAgent)
  const modLabel=isMac?"⌘+Return":"Ctrl+Enter"
  function QuickSteer(p){
    const sid=p.sessionId
    const session=p.useSession?p.useSession(x=>x):p.session
    const input=p.useInput?p.useInput(x=>x):p.input
    const running=!!session?.running,removed=!!session?.removed,blank=!!session?.blank
    const draft=input?.draft??"",phase=input?.phase
    const attachments=input?.attachmentIds?.length??input?.imageIds?.length??0
    const canSteer=running&&!removed&&!blank&&draft.trim().length>0&&!/^\s*\//.test(draft)&&attachments===0&&phase==="plain"
    const [pending,setPending]=R.useState(false),[error,setError]=R.useState("")
    const btnRef=R.useRef(null),stateRef=R.useRef(null)
    stateRef.current={sid,draft,canSteer,pending,running,inputActions:p.inputActions}
    const fire=R.useCallback(async()=>{
      const st=stateRef.current
      if(!st?.canSteer||st.pending)return
      setPending(true);setError("")
      try{
        const face=ctx.sessions.binding(st.sid)?.session
        if(!face)throw Error("无会话")
        const cancelled=await face.cancel()
        if(cancelled&&cancelled.ok===false)throw Error(cancelled.error?.code||"取消失败")
        const res=await face.prompt([{type:"text",text:st.draft}],"steer")
        if(res&&res.ok===true)st.inputActions?.setDraft("")
        else throw Error(res?.error?.code||"发送失败")
      }catch(err){setError(String(err?.message||"插话失败").slice(0,18))}
      finally{setPending(false)}
    },[])
    R.useEffect(()=>{
      if(!running){setError("");return}
      const onKey=e=>{
        const st=stateRef.current
        if(!st?.canSteer||st.pending)return
        if(e.key!=="Enter"||!(e.ctrlKey||e.metaKey)||e.shiftKey||e.altKey||e.isComposing||e.keyCode===229||e.repeat)return
        const target=e.target
        if(!(target instanceof HTMLElement))return
        const card=target.closest("[data-composer-card]")
        if(!card||card.querySelector('[role="listbox"]'))return
        const own=btnRef.current?.closest("[data-composer-card]")
        if(own&&card!==own)return
        e.preventDefault();e.stopPropagation()
        fire()
      }
      document.addEventListener("keydown",onKey,true)
      return ()=>document.removeEventListener("keydown",onKey,true)
    },[running,fire])
    if(!canSteer&&!error)return null
    return h("button",{ref:btnRef,type:"button","aria-label":"立即打断并插话",title:error||("立即打断当前请求并插话 ("+modLabel+")，不影响原生队列显示"),disabled:pending||!canSteer,
      style:{display:"inline-flex",alignItems:"center",gap:3,flexShrink:0,padding:"0 8px",height:27,borderRadius:15,border:"1px solid "+(error?"#ff906a99":"#5da9ff66"),cursor:canSteer&&!pending?"pointer":"default",color:error?"#ff906a":"#7bc0ff",background:"#3b82f614",fontSize:12,whiteSpace:"nowrap"},
      onMouseDown:e=>e.preventDefault(),onClick:fire},icon("flash",14),pending?"打断中":error||"插话")
  }
  ctx.slots.inject("conversation.input.left",()=>ctx.slots.register({name:"conversation.input.left",id:"dsh-persistent-steer",order:2,label:"立即打断并插话"},props=>h(QuickSteer,{...props,key:"steer-"+props.sessionId})))
  function Toggle(p){
   const session=p.useSession?p.useSession(x=>x):p.session,input=p.useInput?p.useInput(x=>x):p.input
   const sid=p.sessionId,dir=p.dir,store=dir.store
   const state=R.useSyncExternalStore(fn=>store.subscribe(fn),()=>store.getSnapshot())
   const cur=state.current,model=state.groups.find(g=>g.id===cur?.provider)?.models.find(m=>m.id===cur?.model)
   const name=model?.name||cur?.model||"选择模型"
   const levels=choices(model,cur?.provider)
   if(model?.reasoning&&model.reasoning.defaultEffort==null&&levels[0].id!=null)levels.unshift({id:undefined,label:"默认"})
   const current=cur?.reasoningEffort??model?.reasoning?.defaultEffort
   const currentIndex=Math.max(0,levels.findIndex(l=>l.id===current)),end=levels.length
   const draft=input?.draft??"",armed=draft.startsWith(prefix),hasBody=armed&&draft.slice(prefix.length).trim().length>0,running=!!session?.running
   const [active,setActive]=R.useState(()=>running&&armedSessions.get(sid)==="running")
   const [pending,setPending]=R.useState(false),[error,setError]=R.useState(""),[open,setOpen]=R.useState(false)
   const [intent,setIntent]=R.useState(null)
   const [preview,setPreview]=R.useState(null)
   const hold=R.useRef(null), [charging,setCharging]=R.useState(false)
   const panel=R.useRef(null),trigger=R.useRef(null),track=R.useRef(null),drag=R.useRef(null),latest=R.useRef(null),lock=R.useRef(false)
   const id=R.useId(),busy=pending||state.pending!=null||["submitting","adjudicating"].includes(input?.phase)
   const turnedOff=R.useSyncExternalStore(subscribe,()=>switched.has(sid))
   const on=running?active&&!turnedOff:armed,actual=on?end:currentIndex
   const pos=charging?end:(preview?.idx??intent??actual),inf=pos===end
   const label=i=>i===end?"Persistent":levels[i]?.label??(current?current[0].toUpperCase()+current.slice(1):"默认")
   const disabled=busy||!!ctx.sessions.subagentAddress?.(sid)||!cur||running&&!active
   latest.current={draft,armed,running,sid,cur}
   R.useEffect(()=>{
     if(!running&&armed){armedSessions.set(sid,hasBody?"draft":"empty");if(switched.has(sid))update(sid,false)}
     if(running&&armedSessions.get(sid)==="draft"){armedSessions.set(sid,"running");setActive(true)}
     if(running&&armedSessions.get(sid)==="running")setActive(true)
     if(!running&&!armed&&!busy){
       setActive(false)
       const t=setTimeout(()=>armedSessions.delete(sid),1500)
       return ()=>clearTimeout(t)
     }
   },[armed,hasBody,running,sid,busy])
   const [view,setView]=R.useState("slider"),[focusKey,setFocusKey]=R.useState(null)
   const list=view==="list",isReview=view==="review",isRollback=view==="rollback",inSub=view!=="slider"
   const menuRef=R.useRef(null),reviewRef=R.useRef(null),snapRef=R.useRef(null),pickRef=R.useRef(null),reviewBtnRef=R.useRef(null),snapBtnRef=R.useRef(null)
   const [snapState,setSnapState]=R.useState(null),[snapBusy,setSnapBusy]=R.useState(false),[snapErr,setSnapErr]=R.useState(""),[snapMsg,setSnapMsg]=R.useState(""),[confirmSnap,setConfirmSnap]=R.useState(null)
   function parseSnapJson(res){
     const txt=res?.ok&&res.value?.result?.kind==="success"?res.value.result.text||"":""
     if(!txt.startsWith("SNAP_JSON:"))return null
     try{return JSON.parse(txt.slice(10))}catch{return null}
   }
   async function syncSnap(){
     try{
       const res=await ctx.remote.commands.execute(sid,"/persist snap status --json",[])
       const data=parseSnapJson(res)
       if(data)setSnapState(data)
     }catch{}
   }
   async function runSnapCmd(cmd,clearConfirm=true){
     if(snapBusy)return
     setSnapBusy(true);setSnapErr("");setSnapMsg("")
     try{
       const res=await ctx.remote.commands.execute(sid,cmd+" --json",[])
       const data=parseSnapJson(res)
       if(!data)throw Error("命令未返回结果")
       setSnapState(prev=>({...prev,...data,snapshots:data.snapshots??prev?.snapshots??[]}))
       if(data.ok){if(data.message)setSnapMsg(data.message);if(clearConfirm)setConfirmSnap(null)}
       else setSnapErr(data.message||"操作失败")
     }catch(err){setSnapErr(String(err?.message||"操作失败").slice(0,40))}
     finally{setSnapBusy(false)}
   }
   const rCacheKey="dsh-persistent-review-v1"
   const [reviewCfg,setReviewCfg]=R.useState(()=>{
     try{const raw=localStorage.getItem(rCacheKey);if(raw){const d=JSON.parse(raw);if(d&&d.provider&&d.model)return {provider:d.provider,model:d.model,effort:d.effort||"auto"}}}catch{}
     return null
   })
   const [reviewDraftEff,setReviewDraftEff]=R.useState(()=>reviewCfg?.effort||"auto")
   const [reviewBusy,setReviewBusy]=R.useState(false),[reviewErr,setReviewErr]=R.useState(""),[reviewFocus,setReviewFocus]=R.useState(null)
   const reviewEfforts=[{id:"auto",label:"自动"},{id:"off",label:"off"},{id:"low",label:"low"},{id:"high",label:"high"},{id:"max",label:"max"}]
   const menuRows=state.groups.flatMap(g=>g.models.map(m=>({group:g,model:m,key:modelKey(g.id,m.id)})))
   const selectedKey=modelKey(cur?.provider,cur?.model)
   const reviewSelectedKey=reviewCfg?modelKey(reviewCfg.provider,reviewCfg.model):"__auto__"
   function saveReviewCache(val){
     try{if(val)localStorage.setItem(rCacheKey,JSON.stringify(val));else localStorage.removeItem(rCacheKey)}catch{}
   }
   function parseReviewStatus(txt){
     if(!txt)return undefined
     const mode=txt.match(/验收模式：(自定义|跟随主模型|配置默认)/)?.[1]
     const target=txt.match(/当前验收模型：([^\s/（]+)\/([^\s（]+)/)
     const eff=txt.match(/验收档位：([a-z]+)/i)?.[1]?.toLowerCase()||"auto"
     if(mode==="自定义"&&target)return {provider:target[1],model:target[2],effort:eff}
     if(mode==="跟随主模型"||mode==="配置默认")return null
     return undefined
   }
   async function syncReview(){
     try{
       const res=await ctx.remote.commands.execute(sid,"/persist review",[])
       const txt=res?.ok&&res.value?.result?.kind==="success"?res.value.result.text||"":""
       const parsed=parseReviewStatus(txt)
       if(parsed!==undefined){
         setReviewCfg(parsed)
         setReviewDraftEff(parsed?.effort||"auto")
         saveReviewCache(parsed)
         setReviewErr("")
       }
     }catch{}
   }
   async function setReviewer(next,effOverride){
     if(reviewBusy)return
     setReviewBusy(true);setReviewErr("")
     try{
       const eff=effOverride||"auto"
       const cmd=next===null?"/persist review auto":"/persist review "+next.provider+" "+next.model+(eff!=="auto"?" "+eff:"")
       const res=await ctx.remote.commands.execute(sid,cmd,[])
       if(!res?.ok||res.value?.result?.kind!=="success")throw Error(res?.value?.result?.text||"设置失败")
       const txt=res.value.result.text||""
       if(/用法：|不支持/.test(txt))throw Error(txt.slice(0,40))
       if(next===null){
         setReviewCfg(null);setReviewDraftEff("auto");saveReviewCache(null)
       }else{
         const saved={provider:next.provider,model:next.model,effort:eff}
         setReviewCfg(saved);setReviewDraftEff(eff);saveReviewCache(saved)
       }
     }catch(err){
       setReviewErr("验收切换失败 · "+String(err?.message||"请重试").slice(0,32))
     }finally{setReviewBusy(false)}
   }
   const action=R.useRef(null),frame=R.useRef(0)
   action.current=()=>choose(end)
   function clearDrag(){
     cancelAnimationFrame(frame.current);frame.current=0
     track.current?.style.removeProperty("--drag-x")
   }
   function cancelHold(){
     if(!hold.current)return
     clearTimeout(hold.current.timer);hold.current=null;setCharging(false)
   }
   function beginHold(key){
     if(hold.current||running||on||disabled||lock.current)return
     clearDrag();setPreview(null);setError("")
     const token={key,model:selectedKey}
     hold.current=token
     setCharging(true)
     token.timer=setTimeout(()=>{
       if(hold.current!==token)return
       const now=latest.current
       if(!track.current||now.running||now.armed||modelKey(now.cur?.provider,now.cur?.model)!==token.model||track.current.ownerDocument.hidden){abort();return}
       if(drag.current)drag.current.done=true
       cancelHold();action.current()
     },900)
   }
   R.useEffect(()=>{
     if(!open)return
     const win=panel.current.ownerDocument.defaultView
     const release=e=>{if(hold.current?.key===e.key)cancelHold()}
     const visibility=()=>{if(win.document.hidden)abort()}
     win.addEventListener("blur",abort);win.addEventListener("keyup",release,true)
     win.document.addEventListener("visibilitychange",visibility)
     return ()=>{win.removeEventListener("blur",abort);win.removeEventListener("keyup",release,true);win.document.removeEventListener("visibilitychange",visibility);clearTimeout(hold.current?.timer);hold.current=null;cancelAnimationFrame(frame.current);frame.current=0;drag.current=null}
   },[open])
   R.useLayoutEffect(()=>{if(running||!open||inSub||disabled||hold.current?.model!==selectedKey&&hold.current)abort()},[running,open,inSub,disabled,selectedKey])
   const results=menuRows
   const activeKey=results.some(r=>r.key===focusKey)?focusKey:results.find(r=>r.key===selectedKey)?.key??results[0]?.key
   const selectedIndex=results.findIndex(r=>r.key===activeKey)
   const locked=running||busy||!!ctx.sessions.subagentAddress?.(sid)
   function back(){
     const from=viewRef.current
     setView("slider");setError("");setReviewErr("");setSnapErr("");setSnapMsg("");setConfirmSnap(null);setFocusKey(null);setReviewFocus(null)
     requestAnimationFrame(()=>(from==="review"?reviewBtnRef:from==="rollback"?snapBtnRef:pickRef).current?.focus({preventScroll:true}))
   }
   function modelMenu(){
     if(!open)return
     abort();setError("");setView("list");setFocusKey(selectedKey)
   }
   function openReviewMenu(){
     if(!open)return
     abort();setError("");setReviewErr("");setView("review");setReviewFocus(reviewSelectedKey)
     syncReview()
     if(!state.groups.length)dir.load().catch(()=>{})
   }
   function openRollbackMenu(){
     if(!open)return
     abort();setError("");setSnapErr("");setSnapMsg("");setConfirmSnap(null);setView("rollback")
     syncSnap()
   }
   async function pick(row){
     if(lock.current||locked||!row)return
     if(row.key===selectedKey){back();return}
     const m=row.model,g=row.group,opts=choices(m,g.id)
     const chosen=armed?opts.at(-1):opts.find(x=>x.id===current)??opts.find(x=>x.label===levels[currentIndex]?.label)??opts.find(x=>x.id===m.reasoning?.defaultEffort)??opts[0]
     const selection={provider:g.id,model:m.id,...(chosen?.id==null?{}:{reasoningEffort:chosen.id})}
     lock.current=true;setPending(true);setError("")
     try{
       const res=await dir.select(selection)
       if(!res?.ok)throw Error(res?.error?.code||"请重试")
       if(trigger.current&&latest.current.sid===sid)back()
     }catch(e){setError("切换失败 · "+String(e.message).slice(0,32))}
     finally{lock.current=false;setPending(false)}
   }
   function menuKeys(e){
     if(e.isComposing||e.nativeEvent?.isComposing)return
     if(e.key==="ArrowLeft"){e.preventDefault();back();return}
     if(!results.length)return
     if(e.key==="Enter"&&e.target!==menuRef.current?.querySelector(".dp37-back")&&(e.target===menuRef.current)){e.preventDefault();pick(results[selectedIndex]);return}
     if(!["ArrowUp","ArrowDown","Home","End"].includes(e.key))return
     e.preventDefault()
     const k=e.key==="Home"?0:e.key==="End"?results.length-1:(selectedIndex+(e.key==="ArrowDown"?1:-1)+results.length)%results.length
     setFocusKey(results[k].key)
     menuRef.current?.querySelectorAll(".dp37-option")[k]?.focus({preventScroll:true})
   }
   function reviewMenuKeys(e){
     if(e.isComposing||e.nativeEvent?.isComposing)return
     if(e.key==="ArrowLeft"){e.preventDefault();back();return}
     const opts=reviewRef.current?.querySelectorAll(".dp37-option")||[]
     if(!opts.length)return
     if(!["ArrowUp","ArrowDown","Home","End"].includes(e.key))return
     e.preventDefault()
     const curIdx=Math.max(0,[...opts].indexOf(e.target))
     const k=e.key==="Home"?0:e.key==="End"?opts.length-1:(curIdx+(e.key==="ArrowDown"?1:-1)+opts.length)%opts.length
     opts[k]?.focus({preventScroll:true})
   }
   R.useLayoutEffect(()=>{
     if(!open||!inSub)return
     const target=isReview?reviewRef.current:isRollback?snapRef.current:menuRef.current
     target?.focus({preventScroll:true})
   },[open,inSub,isReview,isRollback])
   R.useLayoutEffect(()=>{
     if(list)menuRef.current?.querySelector(".dp37-focused")?.scrollIntoView({block:"nearest"})
   },[list,activeKey])
   R.useLayoutEffect(()=>{
     if(isReview)reviewRef.current?.querySelector(".dp37-focused")?.scrollIntoView({block:"nearest"})
   },[isReview,reviewFocus])
   const tip=R.useRef(null),timer=R.useRef(null),toggleRef=R.useRef(null),inSubRef=R.useRef(false)
   inSubRef.current=inSub
   const defaultModel=p.defaultModel
   const fallback=menuRows.find(r=>r.group.id===defaultModel?.provider&&r.model.id===defaultModel?.model)
   function hideTip(){
     clearTimeout(timer.current)
     if(tip.current?.matches(":popover-open"))tip.current.hidePopover()
   }
   function showTip(){
     hideTip()
     if(open)return
     timer.current=setTimeout(()=>{
       const t=tip.current,a=trigger.current
       if(!t||!a||a.getAttribute("aria-expanded")==="true"||!a.isConnected)return
       const rect=a.getBoundingClientRect(),win=a.ownerDocument.defaultView
       t.showPopover()
       t.style.left=Math.max(4,Math.min(win.innerWidth-t.offsetWidth-4,rect.left+(rect.width-t.offsetWidth)/2))+"px"
       t.style.top=(rect.top>t.offsetHeight+6?rect.top-t.offsetHeight-3:rect.bottom+3)+"px"
     },380)
   }
   function togglePanel(){
     hideTip()
     if(open){close();return}
     setOpen(true);dir.load().catch(()=>setError("模型列表加载失败"));syncReview();syncSnap()
   }
   toggleRef.current=togglePanel
   R.useEffect(()=>{
     const doc=trigger.current?.ownerDocument
     if(!doc)return
     const handler=e=>{
       if(!e.ctrlKey||!e.shiftKey||e.altKey||e.metaKey||e.code!=="KeyM"||e.repeat||e.isComposing||e.defaultPrevented)return
       const a=trigger.current
       if(!a?.getClientRects().length)return
       if(doc.querySelectorAll(".dp37-unified").length>1&&!a.closest('[class*="_inputBar"],form')?.contains(doc.activeElement)&&!a.parentElement.contains(doc.activeElement))return
       e.preventDefault();e.stopPropagation();toggleRef.current()
       requestAnimationFrame(()=>track.current?.focus({preventScroll:true}))
     }
     doc.addEventListener("keydown",handler,true)
     return ()=>{doc.removeEventListener("keydown",handler,true);hideTip()}
   },[])
   function menu(){
     const groups=state.groups.filter(g=>g.models.length)
     return h("div",{ref:menuRef,className:"dp37-menu",tabIndex:-1,role:"menu","aria-label":"选择模型",onKeyDown:menuKeys},
       h("button",{type:"button",className:"dp37-back",onClick:back,title:"返回推理强度"},"选择模型"),
       fallback?h("button",{type:"button",className:"dp37-default",disabled:locked,onClick:()=>pick(fallback),title:fallback.model.name},"默认"):h("div",{className:"dp37-group"},"默认"),
       !results.length&&h("div",{className:"dp37-status"},state.status==="loading"?"加载中…":"暂无可用模型"),
       groups.map(g=>h(R.Fragment,{key:g.id},
         h("div",{className:"dp37-group"},groups.length===1?"推荐模型集":g.name||g.id),
         results.filter(r=>r.group===g).map(row=>h("button",{type:"button",key:row.key,role:"menuitemradio","aria-checked":row.key===selectedKey,disabled:locked,
          className:"dp37-option"+(row.key===activeKey?" dp37-focused":""),title:(row.model.description||row.model.name||row.model.id)+" · "+(g.name||g.id),
          onFocus:()=>setFocusKey(row.key),onClick:()=>pick(row)},h("span",{className:"dp37-text"},row.model.name||row.model.id),row.key===selectedKey&&icon("check",18))))),
       !!state.failures?.length&&h("button",{type:"button",className:"dp37-back",onClick:()=>dir.load().catch(()=>setError("请检查模型配置"))},"重新加载失败的模型组"),
       (error||running)&&h("div",{className:"dp37-status dp37-error",role:"status"},error||"任务运行中，暂不能切换模型"))
   }
   function reviewMenu(){
     const groups=state.groups.filter(g=>g.models.length)
     const customMissing=reviewCfg&&!results.some(r=>r.group.id===reviewCfg.provider&&r.model.id===reviewCfg.model)
     return h("div",{ref:reviewRef,className:"dp37-menu",tabIndex:-1,role:"menu","aria-label":"验收模型",onKeyDown:reviewMenuKeys},
       h("button",{type:"button",className:"dp37-back",onClick:back,title:"返回推理强度"},"验收模型"),
       h("div",{className:"dp37-efforts",role:"group","aria-label":"验收推理档位"},
         reviewEfforts.map(ef=>h("button",{type:"button",key:ef.id,disabled:reviewBusy,
           className:"dp37-epill"+(reviewDraftEff===ef.id?" on":""),
           title:reviewCfg?"立即将验收档位切换为 "+ef.label:"选择模型后使用 "+ef.label+" 档位",
           onClick:()=>{setReviewDraftEff(ef.id);if(reviewCfg)setReviewer(reviewCfg,ef.id)}},ef.label))),
       h("button",{type:"button",role:"menuitemradio","aria-checked":!reviewCfg,disabled:reviewBusy,
         className:"dp37-option"+(reviewFocus==="__auto__"?" dp37-focused":""),
         title:"跟随当前主模型，并自动优先尝试 off→low 低档位验收",
         onFocus:()=>setReviewFocus("__auto__"),onClick:()=>setReviewer(null)},
         h("span",{className:"dp37-text"},"跟随主模型（自动降档 off→low）"),!reviewCfg&&icon("check",18)),
       customMissing&&h("div",{className:"dp37-status"},"当前自定义："+reviewCfg.provider+"/"+reviewCfg.model),
       !results.length&&h("div",{className:"dp37-status"},state.status==="loading"?"加载中…":"暂无可用模型"),
       groups.map(g=>h(R.Fragment,{key:g.id},
         h("div",{className:"dp37-group"},groups.length===1?"推荐模型集":g.name||g.id),
         results.filter(r=>r.group===g).map(row=>h("button",{type:"button",key:row.key,role:"menuitemradio","aria-checked":row.key===reviewSelectedKey,disabled:reviewBusy,
          className:"dp37-option"+(reviewFocus===row.key?" dp37-focused":""),title:"设为独立验收模型（"+row.group.id+"/"+row.model.id+"），重启保留",
          onFocus:()=>setReviewFocus(row.key),onClick:()=>setReviewer({provider:row.group.id,model:row.model.id},reviewDraftEff)},
          h("span",{className:"dp37-text"},row.model.name||row.model.id),row.key===reviewSelectedKey&&icon("check",18))))),
       reviewErr&&h("div",{className:"dp37-status dp37-error",role:"status"},reviewErr))
   }
   function fmtTime(iso){
     if(!iso)return ""
     const d=new Date(iso)
     if(Number.isNaN(d.getTime()))return String(iso).slice(5,19).replace("T"," ")
     const p=n=>String(n).padStart(2,"0")
     return p(d.getMonth()+1)+"-"+p(d.getDate())+" "+p(d.getHours())+":"+p(d.getMinutes())+":"+p(d.getSeconds())
   }
   function rollbackMenu(){
     const snaps=snapState?.snapshots||[]
     const supported=snapState?.supported!==false
     return h("div",{ref:snapRef,className:"dp37-menu",tabIndex:-1,role:"menu","aria-label":"工作区回滚",onKeyDown:e=>{if(e.key==="ArrowLeft"){e.preventDefault();back()}}},
       h("button",{type:"button",className:"dp37-back",onClick:back,title:"返回推理强度"},"工作区回滚"),
       !snapState&&h("div",{className:"dp37-status"},"正在检查工作区 Git 状态…"),
       snapState&&!supported&&h("div",{className:"dp37-status"},snapState.message||"当前工作区不支持 Git 快照回滚。"),
       snapState&&supported&&h(R.Fragment,null,
         h("div",{className:"dp37-snap-bar"},
           h("span",{className:"dp37-snap-meta",title:snapState.repo},(snapState.repo||"工作区")+" · 改动 "+(snapState.dirty??0)+" 处"),
           h("button",{type:"button",className:"dp37-snap-btn",disabled:snapBusy,onClick:()=>runSnapCmd("/persist snap create")},"保存快照")),
         h("button",{type:"button",className:"dp37-snap-toggle",disabled:snapBusy,role:"switch","aria-checked":!!snapState.autoSnapshot,
           title:"开启后仅在持续模式启动前自动保存快照，不会自动回滚",
           onClick:()=>runSnapCmd("/persist snap auto "+(snapState.autoSnapshot?"off":"on"),false)},
           h("span",null,"启动前自动存档（不自动回滚）"),
           h("span",{className:"dp37-snap-switch"+(snapState.autoSnapshot?" on":""),"aria-hidden":true})),
         !snaps.length&&h("div",{className:"dp37-status"},"暂无快照。点右上「保存快照」创建隔离存档（不污染分支和 stash）。"),
         snaps.map(row=>h("div",{key:row.id,className:"dp37-snap-item"},
           h("button",{type:"button",className:"dp37-snap-row",disabled:snapBusy,onClick:()=>setConfirmSnap(confirmSnap===row.id?null:row.id)},
             h("div",{className:"dp37-snap-info"},
               h("span",{className:"dp37-snap-label"},row.label),
               h("span",{className:"dp37-snap-sub"},row.short+" · "+fmtTime(row.at))),
             h("span",{style:{fontSize:12,color:running?"#777":"#f4b07e",flexShrink:0}},confirmSnap===row.id?"取消":running?"运行中":"回滚")),
           confirmSnap===row.id&&h("div",{className:"dp37-snap-confirm"},
             h("span",null,"会先备份当前状态再恢复"),
             h("div",{className:"dp37-snap-actions"},
               h("button",{type:"button",className:"dp37-snap-act",onClick:()=>setConfirmSnap(null)},"取消"),
               h("button",{type:"button",className:"dp37-snap-act danger",disabled:snapBusy||running,onClick:()=>runSnapCmd("/persist snap restore "+row.id)},"确认回滚")))))),
       running&&snapState&&supported&&h("div",{className:"dp37-status"},"任务运行中：可创建快照，请停止后再回滚。"),
       snapMsg&&h("div",{className:"dp37-status dp37-ok",role:"status"},snapMsg),
       snapErr&&h("div",{className:"dp37-status dp37-error",role:"status"},snapErr))
   }
   function close(){setView("slider");setFocusKey(null);setReviewFocus(null);setConfirmSnap(null);setOpen(false);abort();setError("");setReviewErr("");setSnapErr("");setSnapMsg("")}
   R.useLayoutEffect(()=>{
     const el=panel.current,anchor=trigger.current
     if(!open||!el||!anchor)return
     const doc=el.ownerDocument,win=doc.defaultView
     const place=()=>{
       const a=anchor.getBoundingClientRect(),w=el.offsetWidth
       el.style.left=Math.max(8,Math.min(win.innerWidth-w-8,a.left+(a.width-w)/2))+"px"
       const up=a.top-17,down=win.innerHeight-a.bottom-17
       const above=up>=Math.min(400,parseInt(el.style.getPropertyValue("--list-h"))||148)||up>=down
       el.style.setProperty("--room",Math.max(110,above?up:down)+"px")
       el.style.bottom=above?win.innerHeight-a.top+9+"px":"auto"
       el.style.top=above?"auto":a.bottom+9+"px"
       el.style.transformOrigin=above?"50% 100%":"50% 0%"
     }
     const outside=e=>{if(!el.contains(e.target)&&!anchor.contains(e.target))close()}
     const key=e=>{if(e.key==="Escape"){e.stopPropagation();if(inSubRef.current)back();else{close();anchor.focus()}}}
     el.showPopover();place()
     doc.addEventListener("pointerdown",outside,true);doc.addEventListener("keydown",key,true)
     win.addEventListener("resize",place);win.addEventListener("scroll",place,true)
     const obs=new win.ResizeObserver(place);obs.observe(anchor);obs.observe(el)
     return ()=>{obs.disconnect();doc.removeEventListener("pointerdown",outside,true);doc.removeEventListener("keydown",key,true);win.removeEventListener("resize",place);win.removeEventListener("scroll",place,true);if(el.matches(":popover-open"))el.hidePopover()}
   },[open])
   if(session?.removed)return null
   async function choose(i){
     setPreview(null);setError("")
     if(disabled||lock.current||i<0||i>end||(!running&&i===actual))return
     const face=ctx.sessions.binding(sid)?.session
     if(running){
       if(!active)return
       lock.current=true;setPending(true)
       try{await disable(sid)
         armedSessions.delete(sid);setActive(false);close()
       }catch(e){setError("请发送 /persist off")}finally{lock.current=false;setPending(false);setIntent(null)}
       return
     }
     const enable=i===end
     if(enable&&face?.projections?.faceOf("goal")?.getSnapshot()?.goal?.phase==="active"){setError("请先暂停旧目标");return}
     if(enable&&draft.trimStart().startsWith("/")){setError("请先退出斜杠命令");return}
     const target=levels[enable?end-1:i]?.id
     setIntent(i)
     lock.current=true;setPending(true)
     try{
       if(target!==current){
         const result=await dir.select({provider:cur.provider,model:cur.model,...(target===undefined?{}:{reasoningEffort:target})})
         if(!result?.ok)throw Error(result?.error?.code||"设置失败")
       }
       const now=latest.current
       if(!trigger.current||now.sid!==sid||now.running||now.cur?.model!==cur.model||now.cur?.provider!==cur.provider)return
       if(enable!==now.armed){
         if(enable&&now.draft.trimStart().startsWith("/"))throw Error("请先退出斜杠命令")
         if(enable)armedSessions.set(sid,now.draft.slice(prefix.length).trim()?"draft":"empty")
         else armedSessions.delete(sid)
         p.inputActions.setDraft(enable?prefix+now.draft:now.draft.slice(prefix.length))
       }
     }catch(e){setError("未切换 · "+String(e.message).slice(0,27))}
     finally{lock.current=false;setPending(false);setIntent(null)}
   }
   function center(i,w){
     if(i===end)return w-17.5
     if(end<=1)return 17.5
     return 17.5+Math.max(0,i)*(w-80)/(end-1)
   }
   function point(e){
     const b=drag.current?.box??track.current.getBoundingClientRect(),w=b.width
     const x=Math.max(17.5,Math.min(w-17.5,e.clientX-b.left))
     let idx=0
     for(let j=1;j<=end;j++)if(x>=(center(j-1,w)+center(j,w))/2)idx=j
     const outside=e.clientY<b.top-20||e.clientY>b.bottom+20||e.clientX>b.right+26||e.clientX<b.left-26
     return {idx,x,outside}
   }
   function start(e){
     if(disabled||lock.current||running||e.button!==0||drag.current||hold.current)return
     e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId)
     drag.current={id:e.pointerId,start:e.clientX,box:e.currentTarget.getBoundingClientRect()}
     if(point(e).idx===end&&!on)beginHold(null)
   }
   function move(e){
     const d=drag.current
     if(!d||d.id!==e.pointerId||d.done)return
     const pt=point(e)
     if(pt.outside){abort();return}
     if(pt.idx===end&&!on){d.idx=-1;beginHold(null);return}
     cancelHold()
     if(!d.moved&&Math.abs(e.clientX-d.start)<2)return
     d.moved=true;d.x=pt.x
     if(d.idx!==pt.idx){d.idx=pt.idx;setPreview({idx:pt.idx})}
     if(!frame.current)frame.current=requestAnimationFrame(()=>{
       frame.current=0
       if(d===drag.current&&!hold.current)track.current?.style.setProperty("--drag-x",d.x+"px")
     })
   }
   function finish(e){
     const d=drag.current
     if(!d||d.id!==e.pointerId)return
     const pt=point(e)
     abort()
     if(!d.done&&!pt.outside&&!running&&pt.idx!==end)choose(pt.idx)
   }
   function abort(){cancelHold();clearDrag();drag.current=null;setPreview(null)}
   function keyboard(e){
     if(disabled||running||drag.current)return
     const i={ArrowDown:actual-1,ArrowLeft:actual-1,ArrowUp:actual+1,ArrowRight:actual+1,Home:0,End:end," ":end,Enter:end}[e.key]
     if(i==null)return
     e.preventDefault();e.stopPropagation()
     if(e.repeat)return
     if(i>=end&&!on){beginHold(e.key);return}
     cancelHold();choose(Math.min(end,Math.max(0,i)))
   }

   const xCss=i=>i===end?"calc(100% - 17.5px)":"calc(17.5px + (100% - 80px) * "+(Math.max(0,i)/Math.max(1,end-1))+")"
   const ink=inf?"#c694ff":levels[pos]?.label==="Max"?"#91c7ff":pos<0?"#d4d1d4":pos===0?"#9dd5fe":pos===1?"#85beff":"#a7a6ff"
   const title=running?(active?"关闭持续模式":"当前任务运行中"):inf?"Persistent · "+(levels.at(-1)?.label||"当前推理档位")+" 推理，持续执行并独立验收":label(pos)
   const utility=(side,glyph,desc,fn,off)=>h("button",{type:"button",className:"dp36-util dp36-"+glyph,style:{[side]:6},title:desc,"aria-label":desc,onClick:fn,disabled:off},icon(glyph))
   const reviewModelName=reviewCfg?(menuRows.find(r=>r.group.id===reviewCfg.provider&&r.model.id===reviewCfg.model)?.model.name||reviewCfg.model):""
   const reviewSummary=reviewCfg?"验收 · "+reviewModelName+" ("+(reviewCfg.effort==="auto"?"自动":reviewCfg.effort)+")":"验收 · 跟随主模型 (自动降档)"
   const snapCount=snapState?.snapshots?.length||0
   const listHeight=isReview
     ?Math.min(420,128+state.groups.length*28+menuRows.length*36+(reviewErr?36:0))
     :isRollback
       ?Math.min(420,(!snapState||snapState.supported===false?118:118+Math.max(1,snapCount)*42+(confirmSnap?34:0)+(running?28:0)+(snapMsg||snapErr?34:0)))
       :Math.min(400,73+state.groups.length*28+menuRows.length*36+(error||running?36:0))
   return h("div",{className:"dp36 dp37-unified",style:{display:"inline-flex",alignItems:"center"}},
    h("style",null,css),
    h("div",{ref:tip,popover:"manual",role:"tooltip",className:"dp37-tip"},"选择推理强度",h("kbd",null,"Ctrl+Shift+M")),
    h("button",{type:"button",ref:trigger,className:"dp36-pill"+(on?" active":""),"aria-expanded":open,"aria-controls":id,"aria-label":name+" "+label(actual)+" 选择推理强度","aria-keyshortcuts":"Control+Shift+M",onMouseEnter:showTip,onMouseLeave:hideTip,onMouseDown:e=>e.preventDefault(),onClick:togglePanel},
      h("span",{className:"dp37-text"},name),h("span",{className:"dp37-effort"},on?icon("loop",19):label(actual))),
    h("div",{className:"dp36-panel"+(inSub?" dp37-list":""),popover:"manual",ref:panel,id,role:"dialog","aria-label":inSub?(isReview?"验收模型":isRollback?"工作区回滚":"选择模型"):"选择推理强度",style:{"--list-h":listHeight+"px","--ink":ink,"--blue":pos>=2?"#6166eb":"#147cfc"},onKeyDown:e=>e.stopPropagation()},
      list&&menu(),
      isReview&&reviewMenu(),
      isRollback&&rollbackMenu(),
      h("div",{className:"dp37-view"+(charging?" dp38-charging":""),"aria-hidden":inSub},
      h("button",{type:"button",ref:snapBtnRef,className:"dp36-util dp36-history",style:{left:6},title:snapCount?"工作区回滚（已有 "+snapCount+" 个快照）":"工作区回滚 · 管理 Git 快照","aria-label":"工作区回滚",onClick:openRollbackMenu,disabled:charging},icon("history"),snapCount>0&&h("span",{className:"dp37-snap-dot","aria-hidden":true})),
      utility("right","reset","恢复默认档位并关闭持续模式",()=>choose(Math.max(0,levels.findIndex(l=>l.id===model?.reasoning?.defaultEffort))),disabled||running||!end),
      h("div",{key:label(pos),className:"dp36-level","aria-live":"polite"},charging?h("span",{className:"dp38-word"},"Persistent"):pending&&running?"停止中":label(pos)),
      charging?h("div",{className:"dp38-prompt",role:"status"},"继续按住即可启用"):h("button",{type:"button",className:"dp36-model",ref:pickRef,title:name,onClick:modelMenu},h("span",null,name),icon("chev",12)),
      h("div",{role:"slider",tabIndex:disabled?-1:0,ref:track,"aria-label":"推理强度，最右侧为持续模式","aria-valuemin":0,"aria-valuemax":end,"aria-valuenow":Math.max(0,pos),"aria-valuetext":label(pos),"aria-disabled":disabled||running,
        className:"dp36-slider"+(inf?" infinite":levels[pos]?.label==="Max"?" maximal":"")+(preview?" drag":""),
        style:{"--at":xCss(pos).replaceAll("100%","100cqw")},
        onPointerDown:running?undefined:start,onPointerMove:running?undefined:move,onPointerUp:finish,onPointerCancel:abort,onLostPointerCapture:()=>{if(drag.current!==null)abort()},onBlur:()=>{if(hold.current?.key)cancelHold()},onKeyDown:keyboard},
        h("div",{className:"dp36-track"}),h("div",{className:"dp38-clip"},h("div",{className:"dp36-fill"})),h("div",{className:"dp36-cosmos","aria-hidden":true},h("b"),h("b"),stars),h("div",{className:"dp36-starfield"},stars),
        levels.map((l,i)=>h("span",{key:l.id,className:"dp36-dot",style:{left:xCss(i)}})),
        h("span",{className:"dp36-orb","aria-hidden":true},icon("loop",21)),
        h("span",{className:"dp36-thumb","aria-hidden":true},icon("loop",21))),
      running&&active&&!turnedOff&&h("button",{type:"button",style:{position:"absolute",bottom:37,left:14,right:14,height:40,borderRadius:24,color:"white",background:"#20132a88",zIndex:4,fontSize:14},disabled:busy,onClick:()=>choose(0)},"关闭持续模式"),
      !charging&&h("button",{type:"button",ref:reviewBtnRef,className:"dp37-review-row"+(reviewCfg?" custom":""),title:"选择独立验收模型与推理档位（支持持久化，运行中也可切换）",onClick:openReviewMenu},h("span",{className:"dp37-text"},reviewSummary),icon("chev",12)),
      (error||running&&!active)&&h("div",{className:"dp36-note",role:"status"},error||"运行中，请在下一次发送前设置"))))
  }
  ctx.inject(["modelDirectories"],scope=>scope.slots.inject("conversation.input.right",()=>scope.slots.register({name:"conversation.input.right",id:"dsh-continuous-toggle",order:5,label:"推理强度和持续模式",inject:sid=>({dir:scope.modelDirectories.directoryFor(sid),defaultModel:scope.modelDirectories.catalogState?.getSnapshot()?.value?.default})},props=>h(Toggle,{...props,key:props.sessionId}))))
 }
 return {inject:["slots","sessions","remote","remote:commands"],apply}
}})

