// Hermes Desktop: two read-only subscription meters, scoped to this computer's default profile.
import { useI18n,  COMPOSER_AREAS, gatewayActivationEpoch, host, Popover, PopoverContent, PopoverTrigger, useQuery, useValue } from '@hermes/plugin-sdk'
import { createElement as rawH, useEffect, useState } from 'react'

// Explicit local UI translations; no chat transcript or Quran corpus is altered.
let uiLanguage='en';
const UI_EN={"◉ Gebete": "◉ Prayers", "Gebetszeiten im Hintergrund hervorheben": "Highlight prayer times in background", "Gebetszeiten im Chat-Hintergrund heller anzeigen · nochmal: zurück": "Highlight prayer times; click again to restore", "Verbleibende Abo-Limits": "Remaining subscription quotas", "Sitzung": "Session", "Woche": "Week", "Keine aktuelle Abo-Auskunft": "No current quota information", "Keine lokale Abo-Auskunft": "No local quota information", "Reset nicht gemeldet": "Reset not reported", "Verbrauch nicht verfügbar": "Usage unavailable", "Ungültiger Datenstand": "Invalid data", "lädt …": "Loading …", "Anbieter meldet keine verifizierbare Anzahl": "Provider did not report a verified count", "nicht gemeldet": "not reported", "Lokaler Verlauf auf diesem Mac · alle gespeicherten Zeiträume. Die Tokens zeigen, wofür du den Anbieter genutzt hast – nicht den Abo-Prozentsatz je Aufgabe.": "Local history on this Mac across all saved periods. Tokens show usage, not each task’s share of your subscription limit.", "Lokale Hermes-Daten nicht verfügbar.": "Local Hermes data unavailable.", "Für diesen Anbieter ist in Hermes noch kein Verbrauch zugeordnet.": "No Hermes usage attributed to this provider yet.", "Keine lokale Datenquelle verfügbar.": "No local data source available.", "Keine lokalen Verbrauchseinträge gefunden.": "No local usage records found.", "Nach Aufgabe": "By task", "Nach Chat": "By chat", "Nach Projektordner": "By project folder", "Quellen können sich überschneiden und werden nicht addiert. Cache-Tokens zählen mit. Nutzung auf anderen Geräten ist hier nicht aufgeschlüsselt.": "Sources may overlap and are not added together. Cached tokens are included. Usage on other devices is not broken down here."};
const readLocale=()=>{const v=useI18n();uiLanguage=v.locale==='de'?'de':'en';return v};
function uiText(v){if(uiLanguage==='de'||typeof v!=='string')return v;if(Object.hasOwn(UI_EN,v))return UI_EN[v];return v.replace(/^(Codex|Claude): Verbrauch anzeigen$/, '$1: view usage').replace(/^Verbrauch von (Codex|Claude) ansehen$/, 'View $1 usage').replace(/^(Codex|Claude) ([–·]) Verbrauch$/, '$1 $2 usage').replace(/\b(Sitzung|Woche)\b/g,x=>x==='Woche'?'Week':'Session').replace(/ des Abo-Limits verbraucht/g,' of subscription limit used').replace(/nicht gemeldet/g,'not reported').replace(/verbleibendes Abo-Limit/g,'remaining subscription limit').replace(/Anbieter-Cache geprüft/g,'Provider cache checked').replace(/(\d+) verfügbare Bonus-Resets/g,'$1 bonus resets available').replace(/verfällt:/g,'expires:').replace(/ % frei/g,'% free').replace(/(\d+) Tag(e)?\b/g,(_,n)=>n+(n==='1'?' day':' days')).replace(/^Alle (\d+) anzeigen$/,'Show all $1').replace(/^ Stand: /,' Updated: ');}
const uiChild=v=>typeof v==='string'?uiText(v):Array.isArray(v)?v.map(uiChild):v;
function h(type,props,...children){if(props){props={...props};for(const k of ['aria-label','title','label','aria-valuetext'])if(typeof props[k]==='string')props[k]=uiText(props[k]);if(typeof type==='string'&&Object.hasOwn(props,'children'))props.children=uiChild(props.children);}return rawH(type,props,...children.map(uiChild));}

const ID = 'abo-leiste'
const plans = [['Codex', 'openai-codex'], ['Claude', 'claude-subscription-directsdk-experimental']]
const MAX_AGE_MS = 20 * 60_000
const fresh = (stamp, now) => {
  const age = now - Date.parse(stamp)
  return age >= 0 && age < MAX_AGE_MS
}
const fmt = () => new Intl.NumberFormat(uiLanguage==='de'?'de-DE':'en-US', { maximumFractionDigits: 1 })
const time = () => new Intl.DateTimeFormat(uiLanguage==='de'?'de-DE':'en-US', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', timeZoneName: 'short' })
const inline = { display: 'inline-flex', flexWrap: 'nowrap', alignItems: 'center', gap: 5, whiteSpace: 'nowrap' }
const strip = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 7, rowGap: 2, maxWidth: '100%', lineHeight: '13px', fontSize: '11px', fontVariantNumeric: 'tabular-nums', color: 'var(--ui-text-secondary)' }
const pct = n => n > 0 && n < 0.1 ? '<0,1 %' : `${fmt().format(n)} %`

function period(label) {
  const key = String(label || '').trim().toLowerCase()
  if (['weekly', 'current week', 'week', '7d', '7-day', '7 days'].includes(key)) return 'Woche'
  if (['current session', 'session', '5h', '5-hour', '5 hours', 'five hour'].includes(key)) return 'Sitzung'
  return null
}

function windowsFor(row, now) {
  const selected = []
  const usage = row?.usage
  if (row?.authenticated === false || usage?.accounts?.length || !Array.isArray(usage?.windows)) return selected
  for (const w of usage.windows) {
    const name = period(w?.label)
    if (!name || (w.scope && w.scope !== 'account') || !Number.isFinite(w.used_percent) || w.used_percent < 0 || w.used_percent > 100 || selected.some(item => item.name === name)) continue
    const reset = Date.parse(w.resets_at)
    if ((w.resets_at != null && !Number.isFinite(reset)) || reset <= now) continue
    selected.push({ name, free: 100 - w.used_percent, reset })
  }
  return selected.sort((a, b) => (a.name === 'Sitzung' ? 0 : 1) - (b.name === 'Sitzung' ? 0 : 1))
}

async function readPlans(epoch) {
  const routes = await host.profileRoutes()
  const route = routes.find(r => r.connectionId === 'local' && r.mode === 'local' && r.profile === 'default' && r.targetProfile === 'default')
  if (!route || epoch !== gatewayActivationEpoch()) throw Error('Keine lokale Abo-Auskunft')
  const result = await host.requestProfile(route, 'model.options', { refresh: false, include_unconfigured: false })
  if (!Array.isArray(result?.providers) || epoch !== gatewayActivationEpoch()) throw Error('Keine aktuelle Abo-Auskunft')
  const now = Date.now()
  return plans.map(([, id]) => windowsFor(result.providers.find(r => r.slug === id), now))
}

const tokenFmt = () => new Intl.NumberFormat(uiLanguage==='de'?'de-DE':'en-US')
const tokenCount = n => `${tokenFmt().format(n)} Tokens`
function Ranking({label,rows}) {
  if(!Array.isArray(rows)||!rows.length)return null
  const line=([title,n],i)=>h('div',{key:i,style:{display:'flex',gap:9,justifyContent:'space-between',padding:'2px 0'}},rawH('span',{style:{overflowWrap:'anywhere'}},title),h('span',{style:{whiteSpace:'nowrap',fontVariantNumeric:'tabular-nums'}},tokenFmt().format(n)))
  return h('section',{style:{marginTop:6}},h('b',null,label),rows.slice(0,4).map(line),rows.length>4&&h('details',null,h('summary',{style:{cursor:'pointer'}},`Alle ${rows.length} anzeigen`),rows.slice(4).map(line)))
}
function Usage({name,windows,usage}) {
  const key=name.toLowerCase(),local=usage?.hermes?.[key],other=usage?.[key],client=name==='Claude'?'Claude Code':'Codex-App / CLI'
  const section={paddingTop:8,marginTop:8,borderTop:'1px solid var(--ui-stroke-secondary)'}
  return h(Popover,null,h(PopoverTrigger,{asChild:true},h('button',{type:'button',title:`Verbrauch von ${name} ansehen`,'aria-label':`${name}: Verbrauch anzeigen`,style:{border:0,background:'transparent',padding:0,textAlign:'left',font:'inherit',fontWeight:600,cursor:'pointer',color:'var(--ui-text-primary)',textDecoration:'underline dotted',textUnderlineOffset:3}},name)),
    h(PopoverContent,{side:'top',align:'start','aria-label':`${name} – Verbrauch`,style:{width:'min(360px, 92vw)',maxHeight:'min(65vh, 520px)',overflowY:'auto',padding:12,fontSize:12,lineHeight:'17px'}},
      h('strong',{style:{fontSize:15}},`${name} · Verbrauch`),h('div',{style:{marginTop:6}},...['Sitzung','Woche'].map(period=>{const w=windows.find(v=>v.name===period);return h('div',{key:period},`${period}: ${w?pct(100-w.free)+' des Abo-Limits verbraucht':'nicht gemeldet'}`)})),
      h('p',{style:section},'Lokaler Verlauf auf diesem Mac · alle gespeicherten Zeiträume. Die Tokens zeigen, wofür du den Anbieter genutzt hast – nicht den Abo-Prozentsatz je Aufgabe.'),
      h('div',{style:section},h('strong',null,'Hermes'),!local?h('p',null,'Lokale Hermes-Daten nicht verfügbar.'):!local.tokens?h('p',null,'Für diesen Anbieter ist in Hermes noch kein Verbrauch zugeordnet.'):h('div',null,h('div',null,tokenCount(local.tokens)),h(Ranking,{label:'Nach Aufgabe',rows:local.tasks}),h(Ranking,{label:'Nach Chat',rows:local.chats}))),
      h('div',{style:section},h('strong',null,client),!other?h('p',null,'Keine lokale Datenquelle verfügbar.'):!other.tokens?h('p',null,'Keine lokalen Verbrauchseinträge gefunden.'):h('div',null,h('div',null,tokenCount(other.tokens)),h(Ranking,{label:'Nach Projektordner',rows:other.projects}))),
      h('p',{style:{...section,color:'var(--ui-text-secondary)'}},'Quellen können sich überschneiden und werden nicht addiert. Cache-Tokens zählen mit. Nutzung auf anderen Geräten ist hier nicht aufgeschlüsselt.', usage?.checked_at?' Stand: '+time().format(new Date(usage.checked_at))+'.':'')))
}

function Plan({ name, windows, checked, fallback, credits, usage, showUsage, loginRequired }) {
  const details = windows.length ? [name + ': verbleibendes Abo-Limit', ...windows.map(w => `${w.name}: ${pct(w.free)} frei · Reset ${Number.isFinite(w.reset) ? time().format(w.reset) : 'nicht gemeldet'}`), `Anbieter-Cache geprüft: ${time().format(checked)}`].join('\n') : `${name}: ${fallback}`
  const resetIn = reset => {
    if (!Number.isFinite(reset)) return '—'
    const minutes = Math.max(0, Math.ceil((reset - Date.now()) / 60000))
    const days = Math.floor(minutes / 1440), hours = Math.floor(minutes % 1440 / 60), mins = minutes % 60
    return days ? `${days} ${days===1?"Tag":"Tage"} ${hours}h` : hours ? `${hours}h ${mins}m` : `${mins}m`
  }
  const row = periodName => {
    const w = windows.find(x => x.name === periodName)
    const tone = name === 'Claude' ? '#60a5fa' : w?.free <= 10 ? 'var(--destructive, var(--ui-text-primary))' : 'color-mix(in srgb, var(--ui-accent) 45%, var(--ui-text-primary))'
    return h('span', { key:periodName, style:inline },
      h('span', { role:w?'meter':undefined, 'aria-label':`${name} · ${periodName}`, 'aria-valuemin':w?0:undefined, 'aria-valuemax':w?100:undefined, 'aria-valuenow':w?.free, 'aria-valuetext':w?`${pct(w.free)} frei`:undefined, style:{ display:'inline-flex', flex:'0 0 30px', width:30, height:4, borderRadius:3, overflow:'hidden', background:'var(--ui-stroke-secondary)' } },
        w && h('span', { style:{ width:`${w.free}%`, background:tone, borderRadius:3 } })),
      h('span', {style:{minWidth:65}}, `${w ? pct(w.free) : '—'} ${periodName}`),
      h('span', {style:{color:'var(--ui-text-primary)',fontSize:'11px',minWidth:62,fontWeight:550},title:w&&Number.isFinite(w.reset)?`Reset: ${time().format(w.reset)}`:'Reset nicht gemeldet'}, `↻ ${resetIn(w?.reset)}`))
  }

  return h('span', { style:{...inline,gap:7}, title:details, 'data-abo':name },
    h('span', {style:{display:'inline-flex',flexDirection:'column',gap:1}}, showUsage?h(Usage,{name,windows,usage}):h('strong',null,name),credits&&h(Bonus,{credits})),
    loginRequired?h('small',null,uiLanguage==='de'?'Nicht angemeldet':'Not signed in'):
      h('span', { style:{display:'inline-flex',flexDirection:'column',gap:1} }, row('Sitzung'),row('Woche')))
}

function Bonus({credits}) {
  const validCredits = Number.isInteger(credits?.count) && credits.count >= 0
  const expires = validCredits && Array.isArray(credits.expires) ? credits.expires.map(v=>Date.parse(v)).filter(v=>Number.isFinite(v)&&v>Date.now()).sort((a,b)=>a-b) : []
  const shortDate = new Intl.DateTimeFormat(uiLanguage==='de'?'de-DE':'en-US',{day:'2-digit',month:'2-digit'})
  const creditText = `${validCredits?credits.count:'—'} ↻${expires.length?' · '+shortDate.format(expires[0]):''}`
  const creditTitle = validCredits ? [`${credits.count} verfügbare Bonus-Resets`, ...expires.map((v,i)=>`${i+1}. verfällt: ${time().format(v)}`)].join('\n') : 'Anbieter meldet keine verifizierbare Anzahl'
  return h('span',{style:{fontSize:'12px',fontWeight:550,color:'var(--ui-text-primary)',whiteSpace:'nowrap'},title:creditTitle,'aria-label':creditTitle},creditText)
}

function AboLeiste({ctx}) {const appLocale=readLocale();
  const [preview,setPreview]=useState(false);useEffect(()=>{const changed=e=>setPreview(e.detail===true);window.addEventListener('desert-matrix:prayer-preview-state',changed);window.dispatchEvent(new CustomEvent('desert-matrix:prayer-preview-query'));return()=>window.removeEventListener('desert-matrix:prayer-preview-state',changed)},[]);
  const gateway = useValue(host.state.gateway)
  const owner = useValue(host.state.focusedSessionOwner)
  const source = useValue(host.state.connectionId)
  const profile = owner?.profile
  const epoch = gatewayActivationEpoch()
  const local = source === 'local' && owner?.connectionId === 'local' && profile === 'default'
  const ready = local && gateway === 'open'
  const quotaQuery = useQuery({queryKey:[ID,'machine-subscriptions'],refetchInterval:60_000,staleTime:30_000,retry:false,queryFn:async()=>{
    const file=await ctx.files.readText('data','subscription-limits.json')
    if (!file.ok) return null
    const data=JSON.parse(file.text)
    return data?.version === 1 && data.profile === 'default' ? data : null
  }})
  const now = Date.now()
  const quota = fresh(quotaQuery.data?.checked_at,now) ? quotaQuery.data : null
  const query = useQuery({ queryKey:[ID,'v1',source,profile,epoch], queryFn:() => readPlans(epoch), enabled:ready && !quota,
    staleTime:45000, refetchInterval:60000, refetchIntervalInBackground:false, retry:false })
  const creditQuery = useQuery({queryKey:[ID,'bonus-resets',epoch],enabled:ready,refetchInterval:60000,retry:false,queryFn:async()=>{const r=await ctx.files.readText('data','reset-status.json');if(!r.ok)throw Error(r.message||r.error);return JSON.parse(r.text)}})
  const usageQuery=useQuery({queryKey:[ID,'lokaler-verbrauch',source,profile,epoch],enabled:ready,refetchInterval:60000,staleTime:30000,retry:false,queryFn:async()=>{const r=await ctx.files.readText('data','verbrauch.json');if(!r.ok)throw Error('Verbrauch nicht verfügbar');const d=JSON.parse(r.text);if(!Number.isFinite(Date.parse(d.checked_at)))throw Error('Ungültiger Datenstand');return d}})
  const creditData = ready && !creditQuery.isError && fresh(creditQuery.data?.checked_at,now) ? creditQuery.data : null
  const data = ready && !quota && !query.isError ? query.data : null
  const sourceLabel = uiLanguage==='de'?'Abo-Limits dieses Geräts':'Subscription limits on this device'
  const waiting = quotaQuery.isPending || (ready && !quota && query.isPending)
  return h('div', { 'data-abo-leiste':'', role:'group', 'aria-label':local?'Verbleibende Abo-Limits':sourceLabel, style:strip },
    !local&&h('small',null,sourceLabel),
    h('button',{type:'button','aria-label':'Gebetszeiten im Hintergrund hervorheben','aria-pressed':preview,title:'Gebetszeiten im Chat-Hintergrund heller anzeigen · nochmal: zurück',style:{border:'1px solid var(--ui-stroke-secondary)',borderRadius:5,background:'transparent',color:preview?'var(--ui-accent)':'var(--ui-text-primary)',padding:'2px 5px',fontSize:11,cursor:'pointer'},onClick:()=>window.dispatchEvent(new CustomEvent('desert-matrix:prayer-preview-toggle')),onContextMenu:e=>{e.preventDefault();window.dispatchEvent(new CustomEvent('desert-matrix:background-settings'))}},'◉ Gebete'),
    h('span',{'data-abo-provider-pair':'',style:{display:'inline-flex',maxWidth:'100%',flexWrap:'wrap',alignItems:'center',gap:9,whiteSpace:'nowrap'}},...plans.map(([name, id], i) => {
      const snapshot = quota?.providers?.[id]
      const timed = fresh(snapshot?.fetched_at, now)
      const legacyWindows = name==='Claude' && fresh(creditData?.claude_checked_at,now) ? creditData?.claude_windows : []
      const windows = quota ? (timed ? windowsFor({usage:snapshot},now) : []) :
        (data?.[i]?.length ? data[i] : windowsFor({usage:{windows:legacyWindows}},now))
      const loginRequired = snapshot?.status === 'login_required'
      const checked = timed ? Date.parse(snapshot.fetched_at) : data?.[i]?.length ? query.dataUpdatedAt : Date.parse(creditData?.claude_checked_at)
      const fallback = loginRequired ? (uiLanguage==='de'?'Nicht angemeldet':'Not signed in') : waiting ? 'lädt …' : 'Keine aktuelle Abo-Auskunft'
      return h(Plan,{key:name,name,windows,checked,fallback,loginRequired,showUsage:ready,usage:ready&&!usageQuery.isError?usageQuery.data:null,credits:creditData?.[name.toLowerCase()]})
    })))
}

export default { id:ID, name:'Abo-Leiste', register(ctx) {
  ctx.register({ id:'restbudget', area:COMPOSER_AREAS.underside, order:80, render:() => h(AboLeiste,{ctx}) })
} }
