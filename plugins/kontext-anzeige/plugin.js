import {useI18n,COMPOSER_AREAS,host,useQuery,useValue} from '@hermes/plugin-sdk'
import {createElement as h,useEffect,useState} from 'react'
const categories={system_prompt:['System','#9c85db'],tool_definitions:['Werkzeuge','#679bd7'],rules:['Regeln','#d39769'],skills:['Skills','#bc83bf'],mcp:['MCP','#6facca'],subagent_definitions:['Agenten','#a39bc7'],memory:['Gedächtnis','#91b26f'],conversation:['Chat','#50ae98']}
const deName=r=>categories[r.id]?.[0]||r.label||r.id
const color=r=>categories[r.id]?.[1]||'#999'

const button={background:'transparent',color:'inherit',border:0,padding:0,cursor:'pointer',font:'inherit'}
// One recommendation per chat/context episode. No inference, automatic send,
// archive, or context change. Reset after a measurable reduction in context.
const suggested=new Map()
function advice(key,pct,busy){
 if(!key||!Number.isFinite(pct))return false
 if(pct<55){suggested.delete(key);return false}
 if(busy||pct<65||suggested.has(key))return false
 suggested.set(key,true);return true
}
const handoffPrompt='Erstelle jetzt eine kurze, datierte Übergabe für diesen Chat im bestehenden privaten Projektindex bzw. HANDOFF.md im richtigen Projekt. Sichere Ziel, verifizierten Stand, Entscheidungen, nächste konkrete Schritte, offene Blocker und genaue Pfade/IDs. Erhalte laufende Arbeit und nenne den Link/Pfad für einen neuen Chat. Keine zusätzlichen Builds, keine Veröffentlichung und keinen Chat automatisch archivieren. Nur notwendige Informationen; keine Zugangsdaten.'
function Meter(){
 const english=useI18n().locale!=='de'; const t=(de,en)=>english?en:de;

 const name=r=>english?({tool_definitions:"Tools",rules:"Rules",subagent_definitions:"Agents",memory:"Memory"}[r.id]||deName(r)):deName(r);const num=n=>n.toLocaleString(english?"en-US":"de-DE");
 const sid=useValue(host.state.focusedSessionId),connection=useValue(host.state.connectionId),gateway=useValue(host.state.gateway),[opened,setOpen]=useState(null)
 const busy=useValue(host.state.busy)
 const key=JSON.stringify([connection,sid]),open=opened===key
 const q=useQuery({queryKey:['kontext-anzeige',connection,sid],enabled:!!sid&&gateway==='open',queryFn:()=>host.request('session.context_breakdown',{session_id:sid}),refetchInterval:open?10000:30000,staleTime:10000,retry:false})
 const d=sid&&gateway==='open'&&!q.isError?q.data:null,ok=d?.context_max>0&&Number.isFinite(d.context_used)&&Number.isFinite(d.context_percent),pct=ok?Math.min(100,Math.max(0,d.context_percent)):null
 const rows=(d?.categories||[]).filter(r=>Number.isFinite(r.tokens)&&r.tokens>=0).sort((a,b)=>b.tokens-a.tokens),total=rows.reduce((v,r)=>v+r.tokens,0),share=r=>total?r.tokens/total:0
 const warn=!ok?'':pct>=90?t("Fast voll","Nearly full"):pct>=65?t("Übergabe empfohlen","Handoff recommended"):'',tone=!warn?'var(--ui-text-primary)':pct>=90?'#ef6464':'#dca620'
 useEffect(()=>{if(!sid||gateway!=='open'||!ok||host.state.focusedSessionId.get()!==sid||host.state.connectionId.get()!==connection)return;if(advice(key,pct,busy))host.notify({kind:'info',message:english?`Context at ${pct}%. Prepare a handoff or compact before the next step. Your chat is kept.`:`Kontext bei ${pct} %. Für den nächsten Arbeitsschritt eine kurze Übergabe vorbereiten oder kompaktieren. Dein Chat bleibt erhalten.`})},[key,sid,connection,gateway,ok,pct,busy])
 async function insert(prompt='/compact'){try{if(!sid||host.state.focusedSessionId.get()!==sid||host.state.connectionId.get()!==connection||host.state.busy.get())return;const draft=await host.composer.getDraft(sid);if(draft==null)throw Error(t("Kein Eingabefeld erreichbar.","No input field available."));if(draft.trim()){host.notify({kind:'info',message:t("Dein Entwurf bleibt erhalten. Bitte zuerst das Eingabefeld leeren.","Your draft is safe. Clear the input field first.")});return}if(host.state.focusedSessionId.get()!==sid||host.state.connectionId.get()!==connection||host.state.busy.get())return;const fresh=await host.composer.getDraft(sid);if(fresh==null||fresh.trim()||host.state.focusedSessionId.get()!==sid||host.state.connectionId.get()!==connection||host.state.busy.get())return;if(!await host.composer.insertText(sid,prompt,{mode:'prefix'}))throw Error(t("Befehl nicht eingefügt.","Command was not inserted."));setOpen(null)}catch(e){host.notify({kind:'error',message:String(e.message||e)})}}
 return h('div',{'data-context-meter':'','data-context-urgent':ok&&pct>=90?'true':undefined,'data-context-open':open?'true':undefined,style:{position:'relative',display:'inline-grid',gap:3,minWidth:145,maxWidth:260,fontSize:11,lineHeight:'14px',color:'var(--ui-text-secondary)'}},
 h('div',{style:{display:'flex',justifyContent:'space-between',gap:8,flexWrap:'wrap'}},h('button',{type:'button',style:{...button,color:tone,fontWeight:650},'aria-expanded':open,onClick:()=>setOpen(open?null:key)},`${t('Kontext','Context')} ${ok?(d.context_estimated?'≈':'')+pct+' %':'—'}${warn?' · '+warn:''}`),h('button',{type:'button',disabled:!sid||busy,title:t("/compact einfügen, nicht absenden","Insert /compact without sending"),style:{...button,textDecoration:'underline'},onClick:()=>insert()},t("Kompakt","Compact")),h('button',{type:'button',disabled:!sid||busy,title:t("Übergabe-Auftrag einfügen; du entscheidest über Absenden und neuen Chat","Insert a handoff request without sending or opening a new chat"),style:{...button,textDecoration:'underline'},onClick:()=>insert(handoffPrompt)},t("Übergabe","Handoff"))),
 h('div',{role:ok?'meter':undefined,'aria-label':t("Kontext belegt","Context used"),'aria-valuenow':pct??undefined,'aria-valuemin':0,'aria-valuemax':100,style:{height:5,borderRadius:3,overflow:'hidden',display:'flex',background:'var(--ui-stroke-secondary)'}},ok&&h('span',{style:{display:'flex',width:pct+'%',background:tone}},...rows.filter(r=>r.tokens>0).map(r=>h('i',{key:r.id,title:name(r),style:{width:(share(r)*100)+'%',background:color(r)}})))),
 h('div',{style:{display:'flex',gap:6,flexWrap:'wrap'}},...rows.filter(r=>r.tokens>0).slice(0,2).map(r=>h('span',{key:r.id,title:t("Geschätzter Anteil am belegten Kontext","Estimated share of used context")},h('b',{style:{color:color(r)}},'▪ '),`${name(r)} ${Math.round(share(r)*100)} %`))),
 open&&h('section',{'aria-label':t("Kontextübersicht","Context breakdown"),style:{position:'absolute',bottom:'100%',right:0,zIndex:50,width:245,padding:12,background:'var(--popover, Canvas)',color:'var(--popover-foreground, CanvasText)',border:'1px solid var(--ui-stroke-secondary)',borderRadius:8}},h('strong',null,t("Kontext dieses Chats","Context for this chat")),h('p',null,ok?t(`${num(d.context_used)} von ${num(d.context_max)} Tokens belegt · ${100-pct} % frei`,`${num(d.context_used)} of ${num(d.context_max)} tokens used · ${100-pct}% free`):t("Noch keine verlässlichen Kontextdaten.","No reliable context data yet.")),h('small',null,t("Anteile am belegten Kontext · geschätzt","Estimated shares of used context")),...rows.map(r=>h('div',{key:r.id,style:{display:'flex',justifyContent:'space-between'}},name(r),`${num(r.tokens)} · ${Math.round(share(r)*100)} %`)),h('button',{type:'button',onClick:()=>setOpen(null)},t("Schließen","Close"))))
}
export default {id:'kontext-anzeige',name:'Kontextübersicht',register(ctx){ctx.register({id:'kontext',area:COMPOSER_AREAS.underside,order:87,render:()=>h(Meter)})}}
