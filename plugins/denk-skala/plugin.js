import { useI18n,COMPOSER_AREAS, host, useValue } from '@hermes/plugin-sdk'
import {createElement as h,useEffect,useRef,useState} from 'react'

const levels=['minimal','low','medium','high','xhigh','max','ultra']
const deNames=['Minimal','Niedrig','Mittel','Hoch','Extra hoch','Max','Ultra']
const short=['Min','Low','Med','High','XHigh','Max','Ultra']
// Indices into the native Hermes menu, not a separate seven-step slider.
function choicesFor(model){
 const m=String(model||'').toLowerCase().split('/').pop().replace(/(?:-900k|-fast)+$/,'');
 if(/^(?:gpt-6(?:\.2)?-(?:astra|sol)|gpt-6\.1-sol|gpt-5\.6-(?:sol|terra|luna)|gpt-daybreak-blue-latest)$/.test(m))return [1,2,3,4,5];
 const c=m.replace(/\./g,'-').replace(/-\d{8}$/,'');
 if(/^claude-(?:opus|sonnet)-4-6$/.test(c))return [1,2,3,5];
 if(/^claude-(?:opus-4-[78]|(?:opus|sonnet)-5(?:-5)?|haiku-5-5|(?:fable|mythos)-5(?:-[12])?|mythos-preview)$/.test(c))return [1,2,3,4,5];
 if(c==='claude-opus-4-5')return [1,2,3];
 return [] // No verified ladder: leave the native selector available rather than guess.
}
function Scale(){
 const english=useI18n().locale!=='de'; const t=(de,en)=>english?en:de;const names=english?['Minimal','Low','Medium','High','Extra high','Max','Ultra']:deNames;

  const model=useValue(host.state.model), allowed=choicesFor(model)
  const nativeLabel=useRef(null), root=useRef(null), draft=useRef(null), target=useRef(null), lock=useRef(false)
  const [label,setLabel]=useState(''),[disabled,setDisabled]=useState(true),[preview,setPreview]=useState(null),[busy,setBusy]=useState(false)
  const [fast,setFast]=useState(false)
  const sid=useValue(host.state.focusedSessionId), connection=useValue(host.state.connectionId)
  const dock=()=>root.current?.closest('[data-slot="composer-dock"]')
  const generating=useValue(host.state.busy),[typing,setTyping]=useState(false),[completed,setCompleted]=useState(false),[engaged,setEngaged]=useState(false);const previous=useRef({sid,generating});
  useEffect(()=>{const prev=previous.current;if(prev.sid!==sid){setCompleted(false);setTyping(false)}else if(prev.generating&&!generating){setCompleted(true)}else if(generating){setCompleted(false)}previous.current={sid,generating}},[sid,generating]);
  useEffect(()=>{const surface=dock();if(!surface)return;const editor='[data-slot="composer-rich-input"]';const isEditor=e=>e.target instanceof Element&&!!e.target.closest(editor);const entered=e=>{if(isEditor(e)){setTyping(true);setCompleted(false)}};const left=e=>{if(isEditor(e)&&!(e.relatedTarget instanceof Element&&e.relatedTarget.closest(editor)))setTyping(false)};surface.addEventListener('focusin',entered);surface.addEventListener('input',entered);surface.addEventListener('focusout',left);setTyping(!!document.activeElement?.closest(editor)&&surface.contains(document.activeElement));return()=>{surface.removeEventListener('focusin',entered);surface.removeEventListener('input',entered);surface.removeEventListener('focusout',left)}},[sid,connection]);
  const effortOpacity=engaged?1:generating?.18:completed?1:typing?.5:.28;
  useEffect(()=>{const r=dock();if(!r)return;draft.current=null;target.current=null;setPreview(null)
    function sync(){const model=r.querySelector('[data-tour="model-pill"]')?.textContent||'';setFast(/·\s*(?:fast|schnell)$/i.test(model.trim()));const b=r.querySelector('button[data-testid="reasoning-pill"]');const next=b?.textContent?.trim()||'';if(nativeLabel.current!==next){nativeLabel.current=next;setLabel(next);if(draft.current===null)setPreview(null)}setDisabled(!b||b.disabled)}
    sync();const o=new MutationObserver(sync);o.observe(r,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['disabled','aria-label']});return ()=>o.disconnect()
  },[sid,connection,model])
  const raw=short.indexOf(label.split('→').pop().trim()), selected=allowed.includes(raw)?raw:allowed.filter(v=>v<=raw).pop()??allowed[0], shown=preview??Math.max(0,allowed.indexOf(selected))
  const text=preview!==null?names[allowed[preview]]:label==='Off'?t("Aus","Off"):names[selected]||label
  function cancel(){draft.current=null;target.current=null;setPreview(null)}
  function change(e){if(!target.current)target.current={sid,connection,model};draft.current=Number(e.target.value);setPreview(draft.current);if(!holding.current&&!dragging.current)later()}
  async function toggleFast(e){
    const trigger=e.currentTarget,pill=dock()?.querySelector('[data-testid="reasoning-pill"]');if(lock.current||!pill||pill.disabled||!sid||document.querySelectorAll('[data-slot="composer-dock"]').length!==1)return
    const current=()=>root.current?.isConnected&&sid===host.state.focusedSessionId.get()&&connection===host.state.connectionId.get();if(!current())return
    lock.current=true;let menu;const frame=()=>new Promise(r=>requestAnimationFrame(r));try{
      if(pill.getAttribute('aria-expanded')!=='true')pill.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true,cancelable:true}));
      for(let i=0;i<12&&!menu;i++){menu=document.getElementById(pill.getAttribute('aria-controls')||'');if(!menu)await frame()}
      if(!current())return;const sw=Array.from(menu?.querySelectorAll('[role="switch"]')||[]).find(n=>/^(fast|schnell)$/i.test(n.getAttribute('aria-label')||''));if(!sw||sw.disabled||sw.getAttribute('aria-disabled')==='true'){host.notify({kind:'info',message:t("Für dieses Modell ist der Schnellmodus hier nicht verfügbar.","Fast mode is unavailable for this model.")});return}sw.click()
    }finally{if(menu?.isConnected)menu.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));await frame();if(current())trigger.focus({preventScroll:true});lock.current=false}
  }
  const timer=useRef(0), holding=useRef(false), dragging=useRef(false)
  useEffect(()=>()=>{clearTimeout(timer.current);holding.current=false;dragging.current=false;draft.current=null;target.current=null},[sid,connection,model])
  function later(){clearTimeout(timer.current);timer.current=setTimeout(commit,220)}
  function release(e){if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','PageUp','PageDown'].includes(e.key))return;e.stopPropagation();holding.current=false;if(draft.current!==null)later()}
  function press(e){if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','PageUp','PageDown'].includes(e.key))return;e.stopPropagation();clearTimeout(timer.current);holding.current=true} // Native range handles each keydown, including OS key repeat.
  async function commit(){
    const n=draft.current,t=target.current;if(n===null||holding.current)return
    if(lock.current){later();return}
    const current=()=>!!t?.sid&&t.model===host.state.model.get()&&t.sid===host.state.focusedSessionId.get()&&t.connection===host.state.connectionId.get()&&root.current?.isConnected&&document.querySelectorAll('[data-slot="composer-dock"]').length===1
    const pill=dock()?.querySelector('button[data-testid="reasoning-pill"]'),range=root.current?.querySelector('input');if(!current()||!pill||pill.disabled||disabled||!range){cancel();return}
    if(short[allowed[n]]===pill.textContent?.trim().split('→')[0]){cancel();return}
    // Do not replace an explicit choice made in a native menu while the draft was settling.
    if(pill.getAttribute('aria-expanded')==='true'){cancel();return}
    const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));const focusBefore=document.activeElement;let popup,interrupted=false
    const leave=ev=>{if(ev.isTrusted)interrupted=true}
    const restore=()=>{if(!interrupted&&current()&&focusBefore?.isConnected&&focusBefore!==document.body)focusBefore.focus({preventScroll:true})}
    // Only while our own menu temporarily owns focus: keep rapid/held arrows on the range.
    const relay=e=>{if(!e.isTrusted||interrupted||focusBefore!==range||!current()||e.target===range||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
      if(!['ArrowLeft','ArrowDown','ArrowRight','ArrowUp'].includes(e.key)||!(e.target===pill||e.target===document.body||popup?.contains(e.target)))return
      e.preventDefault();e.stopImmediatePropagation();if(e.type==='keyup'){holding.current=false;later();return}holding.current=true;clearTimeout(timer.current);const k=e.key==='ArrowLeft'||e.key==='ArrowDown'?-1:1;draft.current=Math.min(allowed.length-1,Math.max(0,(draft.current??n)+k));setPreview(draft.current)}
    lock.current=true;document.addEventListener('pointerdown',leave,true);window.addEventListener('keydown',relay,true);window.addEventListener('keyup',relay,true)
    try{pill.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true,cancelable:true}));for(let i=0;i<12&&!popup;i++){popup=document.getElementById(pill.getAttribute('aria-controls')||'');if(!popup)await frame()}
      if(!popup||!current())throw Error(t("Chatmenü nicht bereit","Chat menu not ready"));const rows=popup.querySelectorAll('[role="menuitemradio"]');if(rows.length!==levels.length)throw Error(t("Unbekannte Stufenauswahl","Unknown reasoning levels"));rows[allowed[n]].click()
    }catch(e){if(current())host.notify({kind:'error',message:t("Denkstufe nicht übernommen: ","Could not apply reasoning effort:")+String(e.message||e)})}
    finally{try{if(popup?.isConnected){popup.addEventListener('focusScope.autoFocusOnUnmount',event=>{event.preventDefault();restore()},{once:true});popup.style.setProperty('animation','none','important');popup.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}))}await frame();restore()}
      finally{window.removeEventListener('keydown',relay,true);window.removeEventListener('keyup',relay,true);document.removeEventListener('pointerdown',leave,true);lock.current=false;if(target.current===t){if(draft.current===n&&!holding.current)cancel();else if(!holding.current)later()}}}
  }
  return h('span',{ref:root,'data-effort-level':'',style:{opacity:effortOpacity,transition:'opacity .25s ease'},onMouseEnter:()=>setEngaged(true),onMouseLeave:()=>setEngaged(false),onFocusCapture:()=>setEngaged(true),onBlurCapture:e=>{if(!e.currentTarget.contains(e.relatedTarget))setEngaged(false)}},label&&h('span',{style:{display:'inline-grid',gap:1,width:86,fontSize:10,color:'var(--ui-text-secondary)'},title:t("Denkstufe ziehen oder mit den Pfeiltasten ändern","Drag or use the arrow keys to adjust reasoning effort")},h('span',{style:{display:'flex',justifyContent:'flex-end',alignItems:'center',gap:4}},h('button',{type:'button','aria-label':t("Schnellmodus","Fast mode"),'aria-pressed':fast,disabled:disabled||!sid,title:fast?t("Schnellmodus an – ausschalten","Turn fast mode off"):t("Schnellmodus aus – einschalten","Turn fast mode on"),onClick:toggleFast,style:{display:'inline-grid',placeItems:'center',width:24,height:24,border:0,padding:0,cursor:'pointer',background:'transparent',color:fast?'var(--ui-accent)':'var(--ui-text-secondary)'}},h('svg',{viewBox:'0 0 24 24',width:21,height:21,'aria-hidden':true,focusable:'false'},h('path',{d:'M14 2 4 14h7l-1 8 10-13h-7z',fill:fast?'currentColor':'none',stroke:'currentColor',strokeWidth:1.7,strokeLinejoin:'round'}))),allowed.length?h('select',{'aria-label':t("Denkstufe auswählen","Select reasoning effort"),title:t("Denkstufe für diesen Chat auswählen","Choose reasoning effort for this chat"),value:shown,disabled:disabled||!sid,onChange:change,style:{maxWidth:84,fontSize:11,fontWeight:600,color:'inherit',background:'var(--ui-bg-elevated)',border:0}},...allowed.map((v,i)=>h('option',{key:v,value:i},names[v]))):h('strong',null,text)),allowed.length>0&&h('input',{type:'range','aria-label':t("Denkstufe","Reasoning effort"),'aria-valuetext':text,min:0,max:allowed.length-1,step:1,value:shown,disabled:disabled||busy||!sid||document.querySelectorAll('[data-slot="composer-dock"]').length!==1,onChange:change,onPointerDown:e=>{dragging.current=true;clearTimeout(timer.current);e.currentTarget.focus({preventScroll:true});e.currentTarget.setPointerCapture(e.pointerId)},onPointerUp:()=>{dragging.current=false;later()},onKeyDown:press,onKeyUp:release,onBlur:()=>{if(!lock.current){holding.current=false;if(draft.current!==null)later()}},onPointerCancel:()=>{dragging.current=false;clearTimeout(timer.current);cancel()},style:{width:'100%',height:12,margin:0,accentColor:'var(--ui-accent)',cursor:'pointer'}})))
}
export default {id:'denk-skala',name:'Denkstufe',register(ctx){ctx.register({id:'skala',area:COMPOSER_AREAS.underside,order:85,render:()=>h(Scale)})}}
