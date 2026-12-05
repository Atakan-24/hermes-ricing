import { useI18n,  COMPOSER_AREAS, host, useValue, Popover, PopoverContent, PopoverTrigger } from '@hermes/plugin-sdk'
import { createElement as rawH, useEffect, useRef, useState } from 'react'

// Explicit local UI translations; no chat transcript or Quran corpus is altered.
let uiLanguage='en';
const UI_EN={"Nur Gold":"Gold only","Gold / Weiß":"Gold / white","Lila · Regenbogen nur bei Pause":"Purple · rainbow on manual pause only","Zweite Wortfarbe":"Second word color","Weiß":"White","Lila":"Purple","Regenbogen":"Rainbow","Wie erstes Wort":"Same as first word","Eigene Farbe":"Custom color","Laufenden Vers hervorheben":"Highlight playing verse","Versfarbe":"Verse color","Versstärke":"Verse emphasis","gelernt":"memorized","Aktuelle Sure als noch zu lernen markieren":"Mark current surah as not yet memorized","Schließen": "Close", "Aus": "Off", "An": "On", "Speichern": "Save", "Gespeichert": "Saved", "Standard": "Default", "Keine": "None", "Alle": "All", "Gemischt": "Shuffled", "Hilfe": "Help", "Lernen": "Learn", "Gelernte": "Memorized", "Gelernt": "Memorized", "Nicht gelernt": "Not memorized", "✓ Gelernt": "✓ Memorized", "○ Nicht gelernt": "○ Not memorized", "Lernstand": "Memorization status", "Wiederholungen": "Repetitions", "Wdh.": "Reps", "Übersetzung": "Translation", "Übersetzung aus": "Hide translation", "Nur Quran": "Quran focus", "Fokus aus": "Exit focus", "Rezitator": "Reciter", "Suren": "Surahs", "⚙ Suren": "⚙ Surahs", "☰ Liste": "☰ List", "◷ Verlauf": "◷ History", "Hörverlauf": "Listening history", "Hörverlauf Details": "Listening history details", "Hörverlauf schließen": "Close listening history", "Übungslisten": "Practice lists", "Übungslisten auswählen": "Choose practice lists", "Übungslisten schließen": "Close practice lists", "Quran · Übungslisten": "Quran · Practice lists", "Aktuelle Sure": "Current surah", "Alle Gelernten": "All memorized", "Nur Gelernte": "Only memorized", "Nur Ungelernte": "Only unmemorized", "Surenfolge": "Surah order", "Übungsreihenfolge": "Practice order", "Eine Sure zum Lernen auswählen": "Choose one surah to memorize", "Nur eine Sure lernen": "Memorize one surah", "Mehrere / keine ausgewählt": "Several / none selected", "Eine Sure oder mehrere wählen, auch bereits gelernte.": "Choose one or more surahs, including memorized ones.", "Wähle, welche deiner gelernten Suren wiederholt werden.": "Choose which memorized surahs to review.", "Haken = gelernt. Ohne Haken = nicht gelernt. Ändert nur den Lernstand, nicht die Lernliste.": "Checked = memorized. This changes status, not the practice list.", "Aktuelle Sure als gelernt markieren": "Mark current surah as memorized", "Aktuelle Sure als noch zu lernen markieren": "Mark current surah as not memorized", "Nur markieren, startet keine Übung und ändert die Lernliste nicht": "Mark status only; does not start playback or change the practice list", "Sure starten": "Start surah", "Sure fortsetzen": "Resume surah", "Sure pausieren": "Pause surah", "Sure stoppen": "Stop surah", "Sure auswendig lernen auswählen": "Select surah to memorize", "Suren öffnen": "Open surah settings", "Suren einklappen": "Close surah settings", "Suren-Einstellungen": "Surah settings", "Suren-Einstellungen schließen": "Close surah settings", "Vorheriger Vers": "Previous verse", "Nächster Vers": "Next verse", "Quran-Fokus": "Quran focus", "Quran online öffnen": "Open Quran online", "Quran-Einstellungen": "Quran settings", "Quran-Text ausklappen": "Expand Quran text", "Quran-Text einklappen": "Collapse Quran text", "Arabischen Text einblenden": "Show Arabic text", "Arabischen Text ausblenden": "Hide Arabic text", "Quran-Text anzeigen": "Show Quran text", "Quran-Text verbergen": "Hide Quran text", "Automatische Quran-Wiedergabe": "Automatic Quran playback", "Geschätzte Quran-Spieldauer": "Estimated Quran playback time", "Geschätzte Spieldauer": "Estimated playback time", "Quran-Spieldauer Details": "Quran playback time details", "Spieldauer schließen": "Close playback time", "Einzelübung": "Single practice", "Einzel": "Single", "Rest / Gesamt": "Remaining / total", "Alafasy · synchronisiert": "Alafasy · synchronized", "Quran-Anzeige auf Standard zurücksetzen": "Reset Quran display to defaults", "↺ Standard": "↺ Defaults", "Vers mittig ausrichten": "Center verse", "Quran bei Antwort stärker zeigen": "Show Quran prominently during replies", "Quran-Farbwechsel": "Quran color cycle", "Leistenbreite": "Panel width", "Verse anzeigen": "Verses displayed", "Wortabstand": "Word spacing", "Versabstand": "Verse spacing", "Lange Verse einzeln anzeigen": "Show long verses individually", "Lang ab Wörtern": "Long from word count", "Arabische Schriftgröße": "Arabic font size", "Wortbedeutung beim Hören": "Word meaning while listening", "Automatisch mitscrollen": "Auto-scroll", "Eine Zeile · horizontal mitscrollen": "One line · horizontal auto-scroll", "Aktuelles Wort in der Mitte (3 Wörter)": "Current word centered (3 words)", "Aktuelles Wort fett markieren": "Bold active word", "Ganzen Vers übersetzen": "Show verse translation", "Deutsche Übersetzung der Sure": "English surah translation", "Übersetzung der Sure": "Surah translation", "Live-Wörter: Alafasy · synchronisiert": "Live words: Alafasy · synchronized", "Quran-Fokus Helligkeit einstellen": "Quran focus brightness settings", "Quran-Fokus Helligkeit": "Quran focus brightness", "Chat abdunkeln": "Dim chat", "Chat-Helligkeit": "Chat brightness", "Schreibbox abdunkeln": "Dim input", "Schreibbox-Helligkeit im Fokus": "Input brightness in focus mode", "Quran-Bedienknöpfe": "Quran controls", "Quran-Knöpfe normal": "Quran controls normally", "Quran-Knöpfe im Fokus": "Quran controls in focus mode", "Statusleisten abdunkeln": "Dim status bars", "Leisten-Helligkeit im Fokus": "Status bar brightness in focus", "Limits-Helligkeit im Fokus": "Quota brightness in focus", "Effort-Helligkeit im Fokus": "Effort brightness in focus", "Kontext-Helligkeit im Fokus": "Context brightness in focus", "Audio & Werkzeuge im Fokus": "Audio & tools in focus", "Seitenleiste abdunkeln": "Dim sidebar", "Sidebar-Helligkeit im Fokus": "Sidebar brightness in focus", "Automatischer Quran-Fokus beim Generieren": "Automatic Quran focus during replies", "Audio-Einstellungen": "Audio settings", "Audio ausklappen": "Open audio settings", "Audio einklappen": "Close audio settings", "Vorlesestimme einstellen": "Reading voice settings", "Tempo": "Speed", "Tiefe": "Pitch", "Lautstärke": "Volume", "Stimmfarbe": "Voice warmth", "Stimme": "Voice", "Antwort automatisch vorlesen": "Read replies aloud automatically", "Quran-Übung hat Vorrang (keine automatische Unterbrechung)": "Quran practice has priority (no automatic interruption)", "Allahs Name": "Name of Allah", "Sure": "Surah", "Einzelne Sure": "Single surah", "Zufällig aus Pool (90–114)": "Random from pool (90–114)", "Gelernt zuerst": "Memorized first", "Neue zuerst": "New first", "Zufall-Reihenfolge": "Random order", "Bismillah überspringen": "Skip Bismillah", "Bismillah / Startpunkt": "Bismillah / start position", "Erster Vers hier": "First verse here", "Beim Senden": "On send", "Nach Antwort / Vorlesen": "After reply / narration", "Lange Aufgaben": "Long tasks", "Lange Aufgabe ab Minuten": "Long task after minutes", "Wie kurze Antworten": "Like short replies", "Zusätzlicher leiser Sendeton": "Additional quiet send sound", "Name anhören": "Listen to name", "Sure anhören": "Listen to surah", "Arabisch-Lernmodus": "Arabic learning mode", "Arabisch lernen (1–3 Wörter in Antworten)": "Learn Arabic (1–3 words in replies)", "Wartet auf Audio": "Waiting for audio", "Pausiert": "Paused", "Gestoppt": "Stopped", "Wird fortgesetzt": "Resuming", "Wiedergabe fehlgeschlagen": "Playback failed", "Quran-Text lädt …": "Loading Quran text …", "Quran-Text": "Quran text", "Anzahl Wiederholungen für die nächste Übung": "Repetitions for the next practice session", "Audio nicht abspielbar": "Cannot play audio", "Audio-Zeitlimit": "Audio timeout", "Audiodatei fehlt": "Missing audio file", "Automatische Suren beim Senden bzw. nach Antworten ein/aus · manuelle Übung bleibt unabhängig": "Toggle automatic surahs on send or reply; manual practice is independent", "Eine Sekunde vor": "Forward one second", "Fertig": "Done", "Feste Versblöcke – nur Wortmarkierung und Seitenwechsel": "Fixed verse blocks: highlight words and turn pages only", "Gesamt": "Total", "Lang ab": "Long task threshold", "Lernen, Gelernte und Lernstand aller Suren einstellen": "Manage learning, review and memorization status", "Lesefehler": "Read error", "Lesekontrolle fehlgeschlagen": "Readback failed", "Nur Anzeige auf Standard zurücksetzen. Lernstand und Audio bleiben.": "Reset display only. Keep practice progress and audio.", "Nur arabischen Text ausblenden · Bedienleiste bleibt": "Hide Arabic text only; keep controls visible", "Nächste zufällige Sure": "Next random surah", "Pausiert für Vorlesen": "Paused for read-aloud", "Pausiert · Rezitator gewechselt": "Paused · reciter changed", "Quran-Fokus · Abdunklung": "Quran focus · dimming", "Reihenfolge": "Order", "Rezitator gewechselt · Wiederholung neu": "Reciter changed · restarting repetition", "Speichern fehlgeschlagen": "Save failed", "Startpunkt gespeichert": "Start point saved", "Stopp": "Stop", "Ungültige Werte": "Invalid values", "Werte nicht gespeichert": "Values not saved", "Wiederholen": "Review", "Zufällige Ansagen nutzen nur diese Suren.": "Random cues use only these surahs.", "Zufällige Sure überspringen": "Skip random surah", "gehört": "heard"};
const readLocale=()=>{const v=useI18n();uiLanguage=v.locale==='de'?'de':'en';return v};
function uiText(v){if(uiLanguage==='de'||typeof v!=='string')return v;if(Object.hasOwn(UI_EN,v))return UI_EN[v]; return v.replace(/^Ab Vers (\d+) abspielen$/,'Play from verse $1').replace(/^(\d+)\/(\d+) gelernt$/,'$1/$2 memorized').replace(/^Nächste Sure: /,'Next surah: ').replace(/^(\d+ \/ \d+) – nächste Wiederholung$/,'$1 – next repetition').replace(/^Je Sure (\d+) Wiederholungen$/,'$1 repetitions per surah').replace(/^Hörverlauf · (\d+)× vollständig$/,'Listening history · $1 completed').replace(/^Suren-Pool \(/,'Surah pool (').replace(/^(\d+) Suren · (?:jede|je) (\d+)× · (\d+) Wiederholungen(?: insgesamt)?$/,'$1 surahs · $2× each · $3 repetitions').replace(/^Sure (\d+ .+) · Deutsch$/,'Surah $1 · German').replace(/^Gespeicherter Rest: /,'Saved remaining time: ').replace(/^Aktive Übung · Rest (.+) \/ Gesamt (.+)$/,'Active practice · remaining $1 / total $2').replace(/^(Gelernte|Lernen)(?= \d)/,x=>x==='Gelernte'?'Memorized':'Learn').replace(/^(Lernen|Gelernte): Wiederholungen je Sure$/,(_,x)=>(x==='Lernen'?'Learn':'Memorized')+': repetitions per surah').replace(/^(Wiederholung) (\d+ \/ \d+)$/,'Repetition $2').replace(/^(Einzel|Lernen|Gelernte) (Rest|≈)/,(_,x,y)=>({Einzel:'Single',Lernen:'Learn',Gelernte:'Memorized'}[x])+' '+(y==='Rest'?'Remaining':y)).replace(/^(⏱ )(Einzel|Lernen|Gelernte)( Rest)?/,(_,p,x,y)=>p+({Einzel:'Single',Lernen:'Learn',Gelernte:'Memorized'}[x])+(y?' Remaining':''));}
const uiChild=v=>typeof v==='string'?uiText(v):Array.isArray(v)?v.map(uiChild):v;
function h(type,props,...children){if(props){props={...props};for(const k of ['aria-label','title','label'])if(typeof props[k]==='string')props[k]=uiText(props[k]);if(typeof type==='string'&&Object.hasOwn(props,'children'))props.children=uiChild(props.children);}return rawH(type,props,...children.map(uiChild));}

const ID = 'audio-regler'
const defaults = {rate:30, pitch:-15, volume:100, warmth:30, voice:'christoph'}
const voices = {christoph:'Christoph (DE)',jonas:'Jonas (AT)',jan:'Jan (CH)',brian:'Brian (DE/EN)'}
const keys = Object.keys(defaults)
const signed = v => v > 0 ? `+${v}` : String(v)
const valid = v => Number.isInteger(v?.rate) && Number.isInteger(v?.pitch) && v.rate >= 0 && v.rate <= 100 && v.pitch >= -60 && v.pitch <= 20 && Number.isInteger(v.volume) && v.volume >= 0 && v.volume <= 200 && Number.isInteger(v.warmth) && v.warmth >= -100 && v.warmth <= 100 && Object.hasOwn(voices,v.voice)
const style = { display:'flex', justifyContent:'flex-start', alignItems:'center', flexWrap:'wrap', gap:4, fontSize:'11px', lineHeight:'14px', color:'var(--ui-text-secondary)', padding:0, margin:0 }
const button = { border:'1px solid var(--ui-stroke-secondary)', borderRadius:4, padding:'2px 6px', color:'var(--ui-text-primary)', cursor:'pointer', background:'transparent', font:'inherit' }
const input = { width:58, height:10, transform:'scaleY(0.72)', accentColor:'var(--ui-accent)', cursor:'pointer', margin:0 }

// Local prerecorded Arabic names followed by German meanings. No model turn,
// TTS API call or message text is needed for an acknowledgement.
const NAME_COUNT = 7
const SURAHS = ['Al-Balad','Ash-Shams','Al-Layl','Ad-Duha','Ash-Sharh','At-Tin','Al-Alaq','Al-Qadr','Al-Bayyinah','Az-Zalzalah','Al-Adiyat','Al-Qari’ah','At-Takathur','Al-Asr','Al-Humazah','Al-Fil','Quraysh','Al-Ma’un','Al-Kawthar','Al-Kafirun','An-Nasr','Al-Masad','Al-Ikhlas','Al-Falaq','An-Nas']
const SURAH_MIN = 90
const SURAH_MAX = 114
const ALL_SURAHS=Array.from({length:SURAHS.length},(_,i)=>i+SURAH_MIN)
const validSurah=n=>Number.isInteger(n)&&n>=SURAH_MIN&&n<=SURAH_MAX
function surahPool(ctx){
  const value=ctx.storage.get('surahPool',ALL_SURAHS)
  return Array.isArray(value)?ALL_SURAHS.filter(n=>value.includes(n)):ALL_SURAHS.slice()
}
const MODES = {name:'Allahs Name',surah:'Sure',off:'Aus'}
const LONG_MODES = {surah:'Sure',normal:'Wie kurze Antworten',off:'Aus'}
function cueMode(ctx,stage) {
  if(stage==='long'){
    const mode=ctx.storage.get('longMode','surah');return Object.hasOwn(LONG_MODES,mode)?mode:'surah'
  }
  const mode=ctx.storage.get(`${stage}Mode`,null)
  if(Object.hasOwn(MODES,mode))return mode
  return ctx.storage.get(stage==='send'?'sendName':'allahNames',true)===true?'name':'off'
}
function restoreNameCues(ctx){
  if(ctx.storage.get('restoreNameCuesRevision',0)!==1)return
  if(cueMode(ctx,'send')==='name')ctx.storage.set('sendMode','surah')
  ctx.storage.set('restoreNameCuesRevision',2)
}
function longMinutes(ctx){const v=ctx.storage.get('longMinutes',5);return Number.isInteger(v)&&v>=1&&v<=60?v:5}
function selectedSurah(ctx,stage){const v=ctx.storage.get(`${stage}Surah`,'random');return Number.isInteger(v)&&v>=SURAH_MIN&&v<=SURAH_MAX?v:'random'}
let audioChain = Promise.resolve()
let replyEpoch=0, replyChain=Promise.resolve(), activeReply=null, replyBus=null, pausedBySpeech=null
function cancelReply(){replyEpoch++;activeReply?.abort()}
function speechState(state){
  if(state==='speaking'){
    if(practice.active)interruptPractice()
    else if(trackState.active&&!trackState.paused&&pauseCurrentCue){pausedBySpeech=currentCueAudio;pauseCurrentCue()}
  }else if(state==='idle'&&pausedBySpeech){const same=pausedBySpeech===currentCueAudio;pausedBySpeech=null;if(same)resumeCurrentCue?.()}
}
let releaseAutoRead = null
let disposed = false
let stopCurrentCue = null
let currentCueAudio = null
let trackState={number:null,folder:null,time:0,active:false,random:false,paused:false}
let pauseCurrentCue=null,resumeCurrentCue=null
let skipRandomCue=null
let automaticSurah=false,autoQuranEpoch=0
const autoQuranEnabled=ctx=>ctx.storage.get('autoQuranCues',true)!==false
const practicePriority=ctx=>practice.active&&ctx.storage.get('quranPracticePriority',false)===true
const trackListeners=new Set()
function updateTrack(patch){trackState={...trackState,...(Object.hasOwn(patch,'paused')?{userPaused:false}:{}),...patch};for(const listener of trackListeners)listener(trackState)}
const reciterFolder=ctx=>{const v=ctx.storage.get('reciter','suren');return ['suren','fatih','alafasy-sync'].includes(v)?v:'suren'}
function learned(ctx){const v=ctx.storage.get('learnedSuras',[]);return Array.isArray(v)?ALL_SURAHS.filter(n=>v.includes(n)):[]}
function priorityMode(ctx){const v=ctx.storage.get('surahPriority','review');return ['review','learning','random'].includes(v)?v:'review'}
function revisionRounds(ctx){const n=ctx.storage.get('surahReviewRounds',2);return Number.isInteger(n)&&n>=1&&n<=10?n:2}
function shuffled(values,last){const a=values.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}if(a.length>1&&a[0]===last)[a[0],a[1]]=[a[1],a[0]];return a}
function nextRandomSurah(ctx,last){
  const pool=surahPool(ctx);if(!pool.length)return null
  const mode=priorityMode(ctx),rounds=revisionRounds(ctx),known=learned(ctx),revision=pool.filter(n=>known.includes(n)),learning=pool.filter(n=>!known.includes(n))
  if(mode==='random'){const choices=pool.length>1?pool.filter(n=>n!==last):pool;return choices[Math.floor(Math.random()*choices.length)]}
  const signature=JSON.stringify([pool,revision,mode,rounds]);const old=ctx.storage.get('surahCycle',null)
  let plan=old?.signature===signature&&Array.isArray(old.plan)&&old.plan.every(n=>pool.includes(n))?old.plan.slice():[]
  if(!plan.length){const add=values=>{if(values.length)plan.push(...shuffled(values,plan.at(-1)??last))};if(mode==='review'){for(let i=0;i<rounds;i++)add(revision);add(learning)}else{add(learning);for(let i=0;i<rounds;i++)add(revision)}}
  const number=plan.shift();ctx.storage.set('surahCycle',{signature,plan});return number??null
}
function counts(ctx){const v=ctx.storage.get('heardSuras',{});return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}
function recordHeard(ctx,n){const c=counts(ctx);c[n]=(Number.isSafeInteger(c[n])&&c[n]>=0?c[n]:0)+1;ctx.storage.set('heardSuras',c);updatePractice({})}
const surahFile=n=>`${String(n).padStart(3,'0')}.mp3`
function offsetKey(ctx,n){return `${reciterFolder(ctx)}:${n}`}
function skipOffset(ctx,n){const values=ctx.storage.get('bismillahOffsets',{});const v=values?.[offsetKey(ctx,n)];return ctx.storage.get('skipBismillah',false)===true&&Number.isFinite(v)&&v>0?v:0}
function rememberOffset(ctx,n){if(!currentCueAudio||!practice.playing||practice.number!==n)return false;const t=currentCueAudio.currentTime;if(!Number.isFinite(t)||t<=0||t>=currentCueAudio.duration)return false;const values=ctx.storage.get('bismillahOffsets',{});ctx.storage.set('bismillahOffsets',{...(values&&typeof values==='object'?values:{}),[offsetKey(ctx,n)]:t});return true}
async function playFile(ctx, file, volume=1,folder='namen',shouldPlay=()=>true,startAt=0) {
  const r = await ctx.files.readDataUrl('data',`${folder}/${file}`)
  if (!r.ok) throw Error('Audiodatei fehlt')
  if(disposed||!shouldPlay())return false
  const mime = file.endsWith('.wav') ? 'audio/wav' : 'audio/mpeg'
  const audio = new Audio(r.url.replace(/^data:[^;]+;/,`data:${mime};`))
  audio.volume = volume
  if(startAt>0)audio.currentTime=startAt
  currentCueAudio=audio
  const number=Number(file.replace('.mp3','')),isSurah=['suren','fatih','alafasy-sync'].includes(folder)&&validSurah(number)
  if(isSurah)updateTrack({number,folder,time:startAt,active:true,paused:false})
  return new Promise((resolve,reject)=>{
    let timeout,clock,paused=false
    const arm=()=>{clearTimeout(timeout);if(!paused)timeout=setTimeout(()=>{audio.pause();done(Error('Audio-Zeitlimit'))},20000)}
    const stop=()=>{audio.pause();done(null,false)}
    const done=(e,ended=true)=>{clearTimeout(timeout);clearInterval(clock);audio.ontimeupdate=null;if(stopCurrentCue===stop){stopCurrentCue=null;currentCueAudio=null;pauseCurrentCue=null;resumeCurrentCue=null;if(isSurah)updateTrack({active:false,paused:false,time:audio.currentTime||0});}e?reject(e):resolve(ended)}
    stopCurrentCue=stop
    if(isSurah){pauseCurrentCue=(userPaused=false)=>{if(paused)return;paused=true;audio.pause();clearTimeout(timeout);updateTrack({paused:true,userPaused:userPaused===true,time:audio.currentTime||0})};resumeCurrentCue=()=>{if(!paused)return;paused=false;updateTrack({paused:false});arm();audio.play().catch(done)};clock=setInterval(()=>{if(!paused&&currentCueAudio===audio)updateTrack({time:audio.currentTime||0})},80)}
    audio.onended=()=>done(); audio.onerror=()=>done(Error('Audio nicht abspielbar'))
    audio.ontimeupdate=()=>{arm();if(isSurah)updateTrack({time:audio.currentTime||0})};arm()
    audio.play().catch(done)
  })
}
function syncAutoRead(ctx) {
  // This menu is authoritative while the plugin is loaded: even when reply
  // reading is OFF, the native auto-reader must not start behind a direct cue.
  const wants = !disposed && typeof host.audio?.claimAutomaticReadAloud==='function'
  if(wants&&!releaseAutoRead)releaseAutoRead=host.audio.claimAutomaticReadAloud()
  else if(!wants&&releaseAutoRead){releaseAutoRead();releaseAutoRead=null}
}
function enqueueAudio(fn) {
  const play=()=>disposed?undefined:fn()
  audioChain=audioChain.catch(()=>{}).then(()=>globalThis.navigator?.locks?.request?navigator.locks.request('hermes-audio-regler-playback',play):play()).catch(e=>console.warn('[audio-regler]',e.message))
}
async function nextName(ctx) {
  const previous=ctx.storage.get('nameIndex',-1)
  const next=Number.isInteger(previous)?((previous+1)%NAME_COUNT+NAME_COUNT)%NAME_COUNT:0
  ctx.storage.set('nameIndex',next)
  await playFile(ctx,`${String(next).padStart(2,'0')}.mp3`)
}
async function playStageCue(ctx,stage) {
  const mode=cueMode(ctx,stage)
  if(mode==='normal')return playStageCue(ctx,'end')
  if(mode==='name')return nextName(ctx)
  if(mode!=='surah'||!autoQuranEnabled(ctx)||practice.active)return
  const epoch=autoQuranEpoch
  const chosen=selectedSurah(ctx,stage)
  do {
    const last=ctx.storage.get('lastSurah',null),pool=surahPool(ctx)
    if(chosen==='random'&&!pool.length)return
    const number=chosen==='random'?nextRandomSurah(ctx,last):chosen
    if(!validSurah(number))return
    ctx.storage.set('lastSurah',number)
    let skipped=false
    if(chosen==='random'&&pool.length>1){skipRandomCue=()=>{skipped=true;stopCurrentCue?.()};updateTrack({random:true})}
    automaticSurah=true
    try{
      if(await playFile(ctx,surahFile(number),0.85,reciterFolder(ctx),()=>!skipped&&autoQuranEnabled(ctx)&&epoch===autoQuranEpoch&&!practice.playing))recordHeard(ctx,number)
    } finally {automaticSurah=false;skipRandomCue=null;updateTrack({random:false})}
    if(!skipped||disposed||practice.active)break
  } while(autoQuranEnabled(ctx)&&epoch===autoQuranEpoch&&cueMode(ctx,stage)==='surah'&&selectedSurah(ctx,stage)==='random')
}
function handleAcknowledgement(ctx,event) {
  if (disposed || event.replayed || !event.session_id) return
  const turn=event.admission_id || (Number.isInteger(event.seq)?`${event.replay_epoch||event.replayEpoch||''}:${event.seq}`:null)
  if(!turn) return
  const complete=event.type==='message.complete'
  if(complete && event.payload?.status!=='complete')return
  const connectionId=event.connectionId||'local'
  const profile=event.profile||(connectionId==='local'?'default':'')
  const text=typeof event.payload?.text==='string'?event.payload.text.trim():typeof event.payload?.rendered==='string'?event.payload.rendered.trim():''
  const stamp=JSON.stringify([event.connectionId||'local',event.profile||'default',event.session_id,turn,event.type])
  const sessionKey=JSON.stringify([connectionId,profile,event.session_id])
  const claim=()=>{
    const recent=ctx.storage.get('cueClaims',[])
    if(Array.isArray(recent)&&recent.includes(stamp))return
    ctx.storage.set('cueClaims',[...(Array.isArray(recent)?recent:[]).slice(-127),stamp])
    // Measure actual wall time from the first live start, not text length.
    const raw=ctx.storage.get('turnStarts',{})
    const starts=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{}
    const now=Date.now()
    const last=starts[sessionKey]
    let long=false
    if(!complete){
      starts[sessionKey]={at:now,admission:event.admission_id||null}
    } else {
      if(last&&Number.isFinite(last.at)&&last.at<=now&&(!last.admission||!event.admission_id||last.admission===event.admission_id))long=now-last.at>=longMinutes(ctx)*60000
      delete starts[sessionKey]
    }
    ctx.storage.set('turnStarts',Object.fromEntries(Object.entries(starts).filter(([,v])=>Number.isFinite(v?.at)&&now-v.at<7*86400000).slice(-128)))
    const protect=practicePriority(ctx)
    const epoch=replyEpoch, wantsRead=ctx.storage.get('autoReadReply',false)===true
    const run=async()=>{
      if(protect||practicePriority(ctx))return
      await host.audio?.waitForIdle?.()
      if(disposed||practicePriority(ctx))return
      if(!complete){
        if(practice.active)return
        if(ctx.storage.get('sendTone',false)===true)await playFile(ctx,'sent.wav')
        await playStageCue(ctx,'send')
        return
      }
      // With automatic reading switched off, the end cue plays directly.
      if(wantsRead&&epoch===replyEpoch&&ctx.storage.get('autoReadReply',false)===true&&text&&profile&&typeof host.audio?.readReply==='function'){
        const controller=new AbortController();activeReply=controller
        let played=false
        try{played=await host.audio.readReply(text,{connectionId,profile,messageId:`audio-regler:${event.session_id}:${turn}`,signal:controller.signal})}finally{if(activeReply===controller)activeReply=null}
        if(controller.signal.aborted)return
        // Never announce the end before playback actually reaches its end.
        if(!played)return
      }
      if(!disposed&&!practice.active){if(parallel)enqueueAudio(()=>playStageCue(ctx,long?'long':'end'));else await playStageCue(ctx,long?'long':'end')}
    }
    const parallel=complete&&wantsRead&&(practice.active||trackState.active||automaticSurah)
    if(parallel)replyChain=replyChain.catch(()=>{}).then(run).catch(e=>console.warn('[audio-regler]',e.message));else enqueueAudio(run)
  }
  if(globalThis.navigator?.locks?.request)void navigator.locks.request('hermes-audio-regler-cue',claim).catch(()=>{})
  else claim()
}

// Practice playback belongs to the plugin, not the chat component. Each repeat
// goes back onto the audio queue, allowing an incoming completion cue to play
// BETWEEN two complete recitations rather than over them or after 100 repeats.
let practiceId=0
let practiceResumeAt=null
let practiceInterruption=false
let practice={active:false,playing:false,paused:false,done:0,total:0,number:112,status:'',mode:'single',queue:[],reader:'alafasy-sync',planKey:null}
const practiceListeners=new Set()
function updatePractice(patch){practice={...practice,...patch};for(const f of practiceListeners)f(practice)}
const selectionListeners=new Set();
function chooseSurah(ctx,n){if(!validSurah(n)||practice.active)return false;ctx.storage.set('practiceSurah',n);ctx.storage.set('lastPracticeMode','single');for(const fn of selectionListeners)fn(n);return true;}
function markLearned(ctx,n){if(!validSurah(n))return;const previous=learned(ctx),next=previous.includes(n)?previous.filter(x=>x!==n):[...previous,n];ctx.storage.set('learnedSuras',next);updatePractice({});return next;}
function savedPractice(ctx,mode){
  const v=ctx.storage.get('practiceProgress',{})?.[mode]
  return v&&validSurah(v.number)&&Number.isInteger(v.total)&&v.total>=1&&v.total<=100&&Number.isInteger(v.done)&&v.done>=0&&v.done<v.total&&Array.isArray(v.queue)&&v.queue.length<=25&&v.queue.every(validSurah)&&['suren','fatih','alafasy-sync'].includes(v.reader)&&Number.isFinite(v.offset)&&v.offset>=0?v:null
}
function savePractice(ctx,offset=0,finished=false){
  if(!ctx||!practice.total)return
  const all=ctx.storage.get('practiceProgress',{})||{}
  const v={number:practice.number,total:practice.total,done:practice.done,queue:practice.queue.slice(),reader:practice.reader,offset:Math.max(0,Number(offset)||0),finished,mode:practice.mode,planKey:practice.planKey,at:Date.now()}
  ctx.storage.set('practiceProgress',{...all,[practice.mode]:v});ctx.storage.set('lastPracticeMode',practice.mode)
}
function stopPractice(ctx){
  const offset=practice.playing&&currentCueAudio?currentCueAudio.currentTime:practiceResumeAt??savedPractice(ctx,practice.mode)?.offset??0
  if(practice.active)savePractice(ctx,offset)
  practiceId+=1
  practiceResumeAt=null
  practiceInterruption=false
  const playing=practice.playing
  updatePractice({active:false,playing:false,paused:false,status:'Gestoppt'})
  if(playing)stopCurrentCue?.()
  if(trackState.paused)updateTrack({paused:false,active:false})
}
function pausePractice(ctx){
  if(!practice.active||practice.paused)return
  const playing=practice.playing
  if(playing&&currentCueAudio)practiceResumeAt=Math.max(0,currentCueAudio.currentTime||0)
  else if(practiceResumeAt===null)practiceResumeAt=savedPractice(ctx,practice.mode)?.offset??0
  practiceId++;practiceInterruption=false;savePractice(ctx,practiceResumeAt??0);updatePractice({paused:true,playing:false,status:'Pausiert'})
  if(playing){stopCurrentCue?.();updateTrack({paused:true,userPaused:true,time:practiceResumeAt??trackState.time})}
}
function resumePractice(ctx){if(!practice.active||!practice.paused)return;const id=++practiceId;updatePractice({paused:false,status:'Wird fortgesetzt'});practiceRepeat(ctx,id)}
function interruptPractice(){
  if(!practice.active||practice.paused||!practice.playing||!currentCueAudio||practiceInterruption)return
  practiceResumeAt=Math.max(0,currentCueAudio.currentTime||0);practiceInterruption=true;stopCurrentCue?.()
}
function practiceRepeat(ctx,id){
  enqueueAudio(async()=>{
    if(disposed||id!==practiceId||!practice.active||practice.paused)return
    try{
      await host.audio?.waitForIdle?.()
      if(disposed||id!==practiceId||!practice.active||practice.paused)return
      const number=practice.number
      updatePractice({playing:true,status:`Wiederholung ${practice.done+1} / ${practice.total}`})
      const offset=practiceResumeAt??skipOffset(ctx,number)
      practiceResumeAt=null
      const ended=await playFile(ctx,surahFile(number),0.85,practice.reader,()=>id===practiceId&&practice.active,offset)
      if(id!==practiceId||disposed)return
      if(!ended){if(practiceInterruption){practiceInterruption=false;updatePractice({playing:false,status:'Pausiert für Vorlesen'});practiceRepeat(ctx,id);return}updatePractice({active:false,playing:false,status:'Gestoppt'});return}
      recordHeard(ctx,number)
      const done=practice.done+1
      if(done===practice.total&&practice.queue.length){
        const [next,...queue]=practice.queue;ctx.storage.set('practiceSurah',next);for(const fn of selectionListeners)fn(next)
        updatePractice({number:next,queue,done:0,playing:false,status:`Nächste Sure: ${next}`});savePractice(ctx);practiceRepeat(ctx,id);return
      }
      updatePractice({done,playing:false,active:done<practice.total,status:done===practice.total?`Fertig: ${done} / ${practice.total}`:`${done} / ${practice.total} – nächste Wiederholung`});savePractice(ctx,0,!practice.active)
      if(practice.active)practiceRepeat(ctx,id)
    }catch(e){if(id===practiceId){updatePractice({active:false,playing:false,status:'Wiedergabe fehlgeschlagen'});host.notify({kind:'error',message:'Suren: '+String(e.message||e)})}}
  })
}
function changeReciter(ctx,next){
  if(!['suren','fatih','alafasy-sync'].includes(next)||next===reciterFolder(ctx))return;
  const previous=reciterFolder(ctx),active=practice.active,paused=practice.paused,playing=practice.playing;
  ctx.storage.set('reciter',next);
  const stored=ctx.storage.get('practiceProgress',{})||{},updated={...stored};for(const mode of ['single','review','learning']){const v=savedPractice(ctx,mode);if(v&&!v.finished&&v.reader!==next)updated[mode]={...v,reader:next,offset:skipOffset(ctx,v.number)};}ctx.storage.set('practiceProgress',updated);
  if(!active){updatePractice({reader:next});return;}
  const id=++practiceId;practiceInterruption=false;practiceResumeAt=skipOffset(ctx,practice.number);
  if(playing&&currentCueAudio&&trackState.active&&trackState.number===practice.number&&trackState.folder===previous)stopCurrentCue?.();
  updatePractice({reader:next,playing:false,paused,status:paused?'Pausiert · Rezitator gewechselt':'Rezitator gewechselt · Wiederholung neu'});savePractice(ctx,practiceResumeAt);
  if(paused)updateTrack({number:practice.number,folder:next,time:practiceResumeAt,active:false,paused:true});else practiceRepeat(ctx,id);
}
function startPractice(ctx,number,total,mode='single',queue=[],resume=null){
  if(practice.active||!validSurah(number)||!Number.isInteger(total)||total<1||total>100)return
  const id=++practiceId
  practiceResumeAt=resume?.offset??null;practiceInterruption=false
  ctx.storage.set('practiceSurah',number);for(const fn of selectionListeners)fn(number);if(mode==='single')ctx.storage.set('practiceCount',total)
  updatePractice({number,total,done:resume?.done??0,mode,queue:queue.slice(),reader:resume?.reader??reciterFolder(ctx),planKey:mode==='single'?null:practicePlanKey(ctx,mode),active:true,playing:false,paused:false,status:'Wartet auf Audio'})
  savePractice(ctx,practiceResumeAt??0);practiceRepeat(ctx,id)
}
function modePool(ctx,mode){const known=learned(ctx);if(mode==='review'){const picked=ctx.storage.get('reviewSuras',null);return ALL_SURAHS.filter(n=>known.includes(n)&&(!Array.isArray(picked)||picked.includes(n)));}const picked=ctx.storage.get('learningSuras',null);if(Array.isArray(picked))return ALL_SURAHS.filter(n=>picked.includes(n));const n=ctx.storage.get('practiceSurah',112);return [validSurah(n)?n:112];}
function practicePlanKey(ctx,mode){return JSON.stringify([modePool(ctx,mode),ctx.storage.get('practiceOrder','ordered')]);}
function startMode(ctx,mode){
  const pool=modePool(ctx,mode);if(practice.active||!pool.length)return
  const prev=savedPractice(ctx,mode),reader=reciterFolder(ctx),total=modeRounds(ctx,mode)
  if(prev&&!prev.finished&&prev.reader===reader&&prev.total===total&&prev.planKey===practicePlanKey(ctx,mode)&&pool.includes(prev.number)&&prev.queue.every(n=>pool.includes(n))){startPractice(ctx,prev.number,total,mode,prev.queue,prev);return}
  const ordered=ctx.storage.get('practiceOrder','ordered')==='random'?shuffled(pool,null):pool.slice();const [number,...queue]=ordered;startPractice(ctx,number,total,mode,queue)
}
function boundedPracticeCount(ctx){const n=ctx.storage.get('practiceCount',50);return Number.isInteger(n)&&n>=1&&n<=100?n:50}
function modeRounds(ctx,mode){if(mode==='review')return revisionRounds(ctx);if(mode==='learning'){const n=ctx.storage.get('surahLearningRounds',boundedPracticeCount(ctx));return Number.isInteger(n)&&n>=1&&n<=100?n:boundedPracticeCount(ctx);}return boundedPracticeCount(ctx)}
function resumeSavedPractice(ctx,number){
  const mode=ctx.storage.get('lastPracticeMode','single');
  if(mode==='review'||mode==='learning'){if(modePool(ctx,mode).length)startMode(ctx,mode);return;}
  const prev=savedPractice(ctx,'single');
  if(prev&&!prev.finished&&prev.reader===reciterFolder(ctx)&&prev.total===boundedPracticeCount(ctx)&&prev.number===number){startPractice(ctx,prev.number,prev.total,'single',prev.queue,prev);return;}
  startPractice(ctx,validSurah(number)?number:112,boundedPracticeCount(ctx));
}

const QURAN_DISPLAY_DEFAULTS=Object.freeze({"quranFontSize":44,"quranWidth":100,"quranCenter":true,"quranFocus":false,"quranAutoFocus":false,"quranSecondWord":"onlyGold","quranVerseCount":1,"quranAutoWord":true,"quranLineMode":true,"quranAutoScroll":true,"quranWholeTranslation":true,"quranBoldWord":true,"quranCenterWords":false,"quranWordGap":4,"quranVerseGap":5,"quranLongVerseWords":12,"quranLongSingle":true,"quranNormalHeaderDim":100,"quranFocusHeaderDim":50})
// English verses: M. M. Pickthall, The Meaning of the Glorious Koran (1930), chapters 90–114.
let verseLaunch=0;
function QuranWords({ctx,number,reader,collapsed,onToggleText,learningControls}){
  const english=readLocale().locale!=='de';const gloss=w=>english?w.en:w.de;const translated=(v,i)=>english?(v.en??'–'):v.de;
  const [data,setData]=useState(null),[timing,setTiming]=useState(null)
  const [track,setTrack]=useState(trackState)
  const [verse,setVerse]=useState(0),[selected,setSelected]=useState(null),[settingsOpen,setSettingsOpen]=useState(false)
  const bounded=(key,fallback,min,max)=>{const n=ctx.storage.get(key,fallback);return Number.isInteger(n)&&n>=min&&n<=max?n:fallback}
  const [fontSize,setFontSize]=useState(()=>bounded('quranFontSize',QURAN_DISPLAY_DEFAULTS.quranFontSize,28,72))
  const [width,setWidth]=useState(()=>bounded('quranWidth',QURAN_DISPLAY_DEFAULTS.quranWidth,40,100))
  const [center,setCenter]=useState(()=>ctx.storage.get('quranCenter',QURAN_DISPLAY_DEFAULTS.quranCenter)!==false)
  const [focus,setFocus]=useState(()=>ctx.storage.get('quranFocus',QURAN_DISPLAY_DEFAULTS.quranFocus)===true)
  const [autoFocus,setAutoFocus]=useState(()=>ctx.storage.get('quranAutoFocus',QURAN_DISPLAY_DEFAULTS.quranAutoFocus)===true)
  const [dim,setDim]=useState(()=>bounded('quranDim',30,10,100))
  const [focusMenu,setFocusMenu]=useState(false)
  const [focusChat,setFocusChat]=useState(()=>ctx.storage.get('quranFocusChat',true)!==false),[focusComposer,setFocusComposer]=useState(()=>ctx.storage.get('quranFocusComposer',true)!==false),[focusMeters,setFocusMeters]=useState(()=>ctx.storage.get('quranFocusMeters',true)!==false),[focusSidebar,setFocusSidebar]=useState(()=>ctx.storage.get('quranFocusSidebar',true)!==false)
  const [chatDim,setChatDim]=useState(()=>bounded('quranChatDim',45,10,100)),[composerDim,setComposerDim]=useState(()=>bounded('quranComposerDim',50,10,100)),[meterDim,setMeterDim]=useState(()=>bounded('quranMeterDim',20,3,100)),[sidebarDim,setSidebarDim]=useState(()=>bounded('quranSidebarDim',35,10,100))
  const [normalHeaderDim,setNormalHeaderDim]=useState(()=>bounded('quranNormalHeaderDim',QURAN_DISPLAY_DEFAULTS.quranNormalHeaderDim,5,100)),[focusHeaderDim,setFocusHeaderDim]=useState(()=>bounded('quranFocusHeaderDim',QURAN_DISPLAY_DEFAULTS.quranFocusHeaderDim,5,100))
  const [limitsDim,setLimitsDim]=useState(()=>bounded('quranFocusLimitsDim',meterDim,3,100)),[effortDim,setEffortDim]=useState(()=>bounded('quranFocusEffortDim',meterDim,3,100)),[contextDim,setContextDim]=useState(()=>bounded('quranFocusContextDim',meterDim,3,100)),[toolsDim,setToolsDim]=useState(()=>bounded('quranFocusToolsDim',meterDim,3,100))
  const setAllMeterDims=n=>{setMeterDim(n);for(const [key,set] of [['quranFocusLimitsDim',setLimitsDim],['quranFocusEffortDim',setEffortDim],['quranFocusContextDim',setContextDim],['quranFocusToolsDim',setToolsDim]]){ctx.storage.set(key,n);set(n)}}
  const [second,setSecond]=useState(()=>{const v=ctx.storage.get('quranSecondWord',QURAN_DISPLAY_DEFAULTS.quranSecondWord);return ['white','purple','rainbow','same','custom','onlyGold','goldWhite','pausePurple'].includes(v)?v:'white'})
  const [custom,setCustom]=useState(()=>{const v=ctx.storage.get('quranSecondCustom','#b999ef');return /^#[a-f0-9]{6}$/i.test(v)?v:'#b999ef'})
  const generating=useValue(host.state.busy)
  const [verseCount,setVerseCount]=useState(()=>bounded('quranVerseCount',QURAN_DISPLAY_DEFAULTS.quranVerseCount,1,10))
  const [autoWords,setAutoWords]=useState(()=>ctx.storage.get('quranAutoWord',QURAN_DISPLAY_DEFAULTS.quranAutoWord)===true)
  const [lineMode,setLineMode]=useState(()=>ctx.storage.get('quranLineMode',QURAN_DISPLAY_DEFAULTS.quranLineMode)!==false)
  const [autoScroll,setAutoScroll]=useState(()=>ctx.storage.get('quranAutoScroll',QURAN_DISPLAY_DEFAULTS.quranAutoScroll)===true)
  const focusedMode=!collapsed&&(focus||(autoFocus&&generating))
  const toggleFocus=()=>{const next=!focus;ctx.storage.set('quranFocus',next);setFocus(next)}
  const toggleCollapsed=()=>{onToggleText();if(!collapsed){setSettingsOpen(false);setFocusMenu(false)}}
  const lineRef=useRef(null)
  const [wholeTranslation,setWholeTranslation]=useState(()=>ctx.storage.get('quranWholeTranslation',QURAN_DISPLAY_DEFAULTS.quranWholeTranslation)!==false)
  const [surahTranslation,setSurahTranslation]=useState(false)
  const [boldWord,setBoldWord]=useState(()=>ctx.storage.get('quranBoldWord',QURAN_DISPLAY_DEFAULTS.quranBoldWord)!==false)
  const [centerWords,setCenterWords]=useState(()=>ctx.storage.get('quranCenterWords',QURAN_DISPLAY_DEFAULTS.quranCenterWords)===true)
  const [wordGap,setWordGap]=useState(()=>bounded('quranWordGap',QURAN_DISPLAY_DEFAULTS.quranWordGap,0,16))
  const [verseMark,setVerseMark]=useState(()=>ctx.storage.get('quranMarkVerse',true)!==false)
  const [ink,setInk]=useState(()=>{const x=ctx.storage.get('quranVerseInk','#edc66a');return /^#[a-f0-9]{6}$/i.test(x)?x:'#edc66a'})
  const [strength,setStrength]=useState(()=>bounded('quranVerseStrength',85,0,100))
  const [verseGap,setVerseGap]=useState(()=>bounded('quranVerseGap',QURAN_DISPLAY_DEFAULTS.quranVerseGap,0,20))
  const [longLimit,setLongLimit]=useState(()=>bounded('quranLongVerseWords',QURAN_DISPLAY_DEFAULTS.quranLongVerseWords,5,30))
  const [longSingle,setLongSingle]=useState(()=>ctx.storage.get('quranLongSingle',QURAN_DISPLAY_DEFAULTS.quranLongSingle)!==false)
  const resetDisplay=()=>{const setters={quranFontSize:setFontSize,quranWidth:setWidth,quranCenter:setCenter,quranFocus:setFocus,quranAutoFocus:setAutoFocus,quranSecondWord:setSecond,quranVerseCount:setVerseCount,quranAutoWord:setAutoWords,quranLineMode:setLineMode,quranAutoScroll:setAutoScroll,quranWholeTranslation:setWholeTranslation,quranBoldWord:setBoldWord,quranCenterWords:setCenterWords,quranWordGap:setWordGap,quranVerseGap:setVerseGap,quranLongVerseWords:setLongLimit,quranLongSingle:setLongSingle,quranNormalHeaderDim:setNormalHeaderDim,quranFocusHeaderDim:setFocusHeaderDim};for(const [key,value] of Object.entries(QURAN_DISPLAY_DEFAULTS)){ctx.storage.set(key,value);setters[key](value)}setSurahTranslation(false);if(collapsed)onToggleText();}
  useEffect(()=>{let alive=true;const read=async path=>{try{const r=await ctx.files.readText('data',path);return r.ok?JSON.parse(r.text):null}catch{return null}};const readers=['alafasy-sync','suren','fatih'];Promise.all([read('quran-words.json'),...readers.map(r=>read(r+'/timing.json'))]).then(([q,...tables])=>{if(!alive)return;if(q)setData(q);setTiming(Object.fromEntries(readers.map((r,i)=>[r,tables[i]])))});return()=>{alive=false}},[ctx])
  useEffect(()=>{trackListeners.add(setTrack);setTrack(trackState);return()=>trackListeners.delete(setTrack)},[])
  const following=track.active||track.paused
  const showing=following&&validSurah(track.number)?track.number:number
  const playingReader=following?track.folder:reader
  const verses=data?.[showing]||[]
  const ms=track.time*1000
  const timingRows=timing?.[playingReader]?.[showing]?.verses;const validTiming=Array.isArray(timingRows)&&verses.length>0&&timingRows.length===verses.length&&timingRows.every((v,i)=>v.verse===i&&Number.isFinite(v.from)&&Number.isFinite(v.to)&&v.from>=0&&v.to>v.from&&(!i||v.from>=timingRows[i-1].from)&&Array.isArray(v.words));const timed=following&&validTiming?timingRows:null
  const spoken=timed?.find?.(v=>v.words.some(w=>ms>=w[1]&&ms<w[2]))
  const at=timed?.find?.(v=>ms>=v.from&&ms<v.to)
  const previous=timed&&[...timed].reverse().find(v=>ms>=v.from)
  const current=spoken||at||previous
  const wordAt=spoken?.words.find(w=>ms>=w[1]&&ms<w[2])
  const index=Math.min(current?.verse??(timed?0:verse),Math.max(0,verses.length-1))
  useEffect(()=>{setVerse(0);setSelected(null)},[showing])
  useEffect(()=>{setSelected(null)},[index])
  const pageStart=autoScroll?index:Math.floor(index/verseCount)*verseCount
  const isLong=longSingle&&autoScroll&&(verses[index]?.words?.length||0)>=longLimit;const rows=verses.slice(pageStart,pageStart+(isLong?1:verseCount))
  const centeredVerses=center&&autoScroll&&!centerWords&&!isLong&&verseCount>=3;const verseRadius=Math.floor((verseCount-1)/2);const verseSlots=Array.from({length:verseRadius*2+1},(_,i)=>index-verseRadius+i)
  const singleLine=lineMode
  const activeWord=wordAt?.[0]??(timed&&current?.verse===index?[...(current.words||[])].reverse().find(w=>ms>=w[1])?.[0]:undefined)
  useEffect(()=>{if(!autoScroll&&lineRef.current){lineRef.current.scrollLeft=0;lineRef.current.scrollTop=0}},[autoScroll,pageStart,showing])
  useEffect(()=>{if(!autoScroll||collapsed||centerWords||!lineRef.current)return;const box=lineRef.current;const frame=requestAnimationFrame(()=>{if(!box.isConnected)return;const b=box.getBoundingClientRect(),active=box.querySelector('[data-active-verse="true"]'),word=box.querySelector('[data-follow-word="true"]')||box.querySelector('[data-selected-word="true"]');const group=active?.getBoundingClientRect();const target=singleLine&&group&&group.width>b.width?(word||active.querySelector('button')||active):singleLine&&word&&(!group||(!timed&&selected))?word:active||word;if(!target)return;const w=target.getBoundingClientRect();const left=singleLine?(w.left+w.right-b.left-b.right)/2:(w.left<b.left||w.right>b.right?(w.left+w.right-b.left-b.right)/2:0);const top=singleLine?0:(w.top<b.top||w.bottom>b.bottom?(w.top+w.bottom-b.top-b.bottom)/2:0);if(Math.abs(left)>1||Math.abs(top)>1)box.scrollBy({left,top,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});return()=>cancelAnimationFrame(frame)},[autoScroll,lineMode,index,activeWord,selected?.verse,selected?.word,collapsed,centerWords,showing,fontSize,width,verseCount,wordGap,verseGap]);
  const anchor=timed?activeWord??0:selected?.verse===index?selected.word:0
  const neighbors=()=>{const count=verses[index]?.words?.length||0;if(!count)return [null,null,null];const w=Math.max(0,Math.min(count-1,anchor));const before=w>0?{verse:index,word:w-1}:index>0?{verse:index-1,word:(verses[index-1]?.words?.length||1)-1}:null;const after=w+1<count?{verse:index,word:w+1}:index+1<verses.length?{verse:index+1,word:0}:null;return [before,{verse:index,word:w},after]};
  const focused=selected?verses[selected.verse]?.words[selected.word]:autoWords&&wordAt?verses[index]?.words[wordAt[0]]:null
  const marks=n=>verseMark&&strength>0&&track.active&&!track.paused&&Boolean(at||spoken)&&(spoken||at).verse===n
  const shade=(n,base)=>marks(n)?`color-mix(in srgb, ${ink} ${strength}%, ${base})`:base
  const pauseMark=n=>second==='pausePurple'&&verseMark&&strength>0&&track.paused&&track.userPaused&&Boolean(spoken||at)&&(spoken||at).verse===n
  const wordStyle=(n,j,base)=>{if(!marks(n)&&!pauseMark(n))return {color:base};const first=['onlyGold','goldWhite'].includes(second)?'#edc66a':ink;const tone=j%2?({onlyGold:first,goldWhite:'#ffffff',pausePurple:'#c5a1f5',white:'#ffffff',purple:'#c5a1f5',custom,rainbow:'#f1c1db',same:ink}[second]):first;if(second==='onlyGold')base='var(--ui-text-primary)';return {color:`color-mix(in srgb, ${tone} ${strength}%, ${base})`,'--q-strength':strength+'%','--q-base':base}}
  const rainbowWord=(n,j)=>j%2===1&&((marks(n)&&second==='rainbow')||pauseMark(n))?'':undefined
  const launchVerse=n=>{
    const v=validTiming&&timingRows[n];if(!v||v.verse!==n)return;const offset=v.from/1000;
    if(practice.active&&practice.paused&&practice.number===showing&&practice.reader===playingReader){practiceResumeAt=offset;resumePractice(ctx);return}
    if(trackState.active&&currentCueAudio&&trackState.number===showing&&trackState.folder===playingReader){currentCueAudio.currentTime=offset;updateTrack({time:offset});if(trackState.paused)resumeCurrentCue?.();return}
    if(practice.active||trackState.active)return;
    const token=++verseLaunch;const valid=()=>!disposed&&verseLaunch===token&&!practice.active;
    enqueueAudio(async()=>{await host.audio?.waitForIdle?.();if(valid())await playFile(ctx,surahFile(showing),.85,playingReader,valid,offset)})
  }
  const verseWords=(row,absolute)=>[...row.words.map((w,j)=>{const live=absolute===index&&wordAt?.[0]===j;const marked=selected?.verse===absolute&&selected.word===j;return h('button',{key:`${absolute}:${j}`,'data-second-rainbow':rainbowWord(absolute,j),'data-playing-ayah':marks(absolute)?absolute+1:undefined,type:'button',title:gloss(w),style:{padding:'0 1px',border:0,borderRadius:3,lineHeight:1.18,borderBottom:live||marked?'2px solid var(--ui-accent)':'2px solid transparent',background:live?'color-mix(in srgb, var(--ui-accent) 37%, transparent)':'transparent',font:'inherit',fontWeight:boldWord&&(live||marked)?800:400,...wordStyle(absolute,j,j%2?'var(--ui-accent)':'var(--ui-text-primary)'),cursor:'pointer',whiteSpace:'nowrap',flex:'0 0 auto'},onClick:()=>setSelected(old=>old?.verse===absolute&&old.word===j?null:{verse:absolute,word:j}),'aria-label':`${w.ar} – ${gloss(w)}`,'data-current-word':live?'true':undefined,'data-follow-word':absolute===index&&activeWord===j?'true':undefined,'data-selected-word':marked?'true':undefined},w.ar)}),h('button',{key:`end:${absolute}`,type:'button','data-play-ayah':absolute+1,'aria-label':`Ab Vers ${absolute+1} abspielen`,title:`Ab Vers ${absolute+1} abspielen`,disabled:!validTiming,onClick:()=>launchVerse(absolute),style:{...button,fontSize:'0.55em',color:shade(absolute,'var(--ui-text-secondary)'),whiteSpace:'nowrap'}},`﴿${absolute+1}﴾`)]
  const horizontalView=()=>{const indices=centeredVerses?verseSlots:rows.map((_,i)=>pageStart+i);return h('div',{ref:lineRef,dir:'rtl',lang:'ar','data-quran-horizontal':'','data-quran-verse-window':centeredVerses?'':undefined,style:{display:'flex',flexDirection:'row',flexWrap:'nowrap',alignItems:'baseline',justifyContent:center?'safe center':'flex-start',gap:`${verseGap}px`,width:'100%',minWidth:0,overflowX:'auto',overflowY:'hidden',whiteSpace:'nowrap',scrollbarWidth:'none',fontSize,lineHeight:1.35,fontFamily:'Geeza Pro, Arial, sans-serif'}},...indices.map((absolute,i)=>h('div',{key:absolute,'data-active-verse':absolute===index?'true':undefined,style:{display:'inline-flex',flex:'0 0 auto',flexWrap:'nowrap',width:'max-content',whiteSpace:'nowrap',alignItems:'baseline',gap:`0 ${wordGap}px`,opacity:absolute===index?1:.72,transition:'opacity .24s ease',paddingBlock:3}},...(verses[absolute]?verseWords(verses[absolute],absolute):[]))));};
  const control=(label,key,min,max,value,set,unit='')=>h('label',{style:{display:'flex',gap:5,alignItems:'center',justifyContent:'space-between'}},h('span',null,label),h('input',{type:'range',min,max,step:1,value,style:{width:85},'aria-label':label,onChange:e=>{const n=Number(e.target.value);ctx.storage.set(key,n);set(n)}}),h('span',{style:{minWidth:30,textAlign:'right'}},`${value}${unit}`))
  const check=(label,key,value,set)=>h('label',{style:{display:'flex',alignItems:'center',gap:4}},h('input',{type:'checkbox',checked:value,onChange:e=>{ctx.storage.set(key,e.target.checked);set(e.target.checked)}}),label)
  const navigate=n=>{if(n<0||n>=verses.length)return;if(timed){const target=timed.find(v=>v.verse===n);if(!target||!currentCueAudio||track.folder!==playingReader||!Number.isFinite(target.from))return;currentCueAudio.currentTime=target.from/1000;updateTrack({time:target.from/1000});}else setVerse(n);setSelected(null)}
  useEffect(()=>{const s=document.createElement('style');s.id='quran-focus-dimming';const surface='[data-chat-surface]:has([data-quran-focus="true"])';s.textContent=`[data-quran-bar] > [data-quran-header]{opacity:var(--quran-header-opacity,1);transition:opacity .22s ease;} [data-quran-bar] > [data-quran-header]:is(:hover,:focus-within){opacity:1;} @media(prefers-reduced-motion:reduce){[data-quran-bar] > [data-quran-header]{transition:none;}} ${focusedMode?`${surface}{${focusComposer?`--dm-focus-composer:${composerDim/100};`:''}${focusMeters?`--dm-focus-meter:${meterDim/100};--dm-focus-limits:${limitsDim/100};--dm-focus-effort:${effortDim/100};--dm-focus-context:${contextDim/100};--dm-focus-tools:${toolsDim/100};`:''}} ${focusChat?`${surface} [data-slot="aui_thread-viewport"]{opacity:${chatDim/100};transition:opacity .28s ease;} ${surface} [data-slot="aui_thread-viewport"]:is(:hover,:focus-within){opacity:1;}`:''} ${focusSidebar?`body:has([data-quran-focus="true"]) [data-slot="sidebar-content"]{opacity:${sidebarDim/100};transition:opacity .28s ease;} body:has([data-quran-focus="true"]) [data-slot="sidebar-content"]:is(:hover,:focus-within){opacity:1;}`:''}`:''}`;document.head.append(s);return()=>s.remove()},[focusedMode,focusChat,focusComposer,focusMeters,focusSidebar,chatDim,composerDim,meterDim,sidebarDim,limitsDim,effortDim,contextDim,toolsDim])
  return h('div',{'data-quran-bar':'','data-quran-focus':focusedMode?'true':undefined,style:{width:`${width}%`,maxWidth:'100%',position:'relative',boxSizing:'border-box',alignSelf:center?'center':'flex-start',borderTop:'1px solid var(--ui-stroke-secondary)',padding:0,margin:0,display:'flex',flexDirection:'column',gap:0}},h('div',{'data-quran-header':'',style:{'--quran-header-opacity':(focusedMode?focusHeaderDim:normalHeaderDim)/100,display:'flex',justifyContent:'flex-start',alignItems:'center',flexWrap:'wrap',gap:3,fontSize:'11px',lineHeight:'14px'}},learningControls,h('span',{'data-quran-verse-nav':'',style:{display:'flex',flex:'1 1 100%',flexWrap:'wrap',gap:3,alignItems:'center',minWidth:0}},h('button',{type:'button',style:{...button,minHeight:24,minWidth:28},disabled:index<=0||(Boolean(timed)&&!currentCueAudio),'aria-label':'Vorheriger Vers',title:'Vorheriger Vers',onClick:()=>navigate(index-1)},'‹'),h('button',{type:'button',style:{...button,minHeight:24,minWidth:28},disabled:index>=verses.length-1||(Boolean(timed)&&!currentCueAudio),'aria-label':'Nächster Vers',title:'Nächster Vers',onClick:()=>navigate(index+1)},'›'),h('button',{'data-quran-current-verse':'',type:'button','aria-label':collapsed?'Quran-Text ausklappen':'Quran-Text einklappen','aria-expanded':!collapsed,onClick:toggleCollapsed,style:{...button,border:0,padding:'0 3px',whiteSpace:'nowrap',color:'var(--ui-text-secondary)'}},`${collapsed?'▸':'▾'} ${showing} ${SURAHS[showing-SURAH_MIN]} · ${index+1}/${verses.length||'…'}`,following?(validTiming?(playingReader==='alafasy-sync'?'':' · Verse synchron'):' · manuelle Verse'):''),h(DurationChip,{ctx,number,reader}),h('button',{type:'button',style:{...button,color:focusedMode?'var(--ui-accent)':'var(--ui-text-secondary)'},'aria-label':'Quran-Fokus','aria-pressed':focus,onClick:toggleFocus},focus?'Fokus aus':'Nur Quran'),h('button',{type:'button',style:button,'aria-label':'Quran online öffnen',title:'Quran online öffnen',onClick:()=>ctx.os.openExternal('https://quran.com/'+showing)},'↗'),h('button',{type:'button',style:button,'aria-label':'Übersetzung der Sure','aria-expanded':surahTranslation,onClick:()=>setSurahTranslation(v=>!v)},surahTranslation?'Übersetzung aus':'Übersetzung'),h('button',{type:'button',style:button,'aria-label':'Quran-Fokus Helligkeit einstellen',title:'Quran-Fokus · Abdunklung',onClick:()=>{setFocusMenu(x=>!x);setSettingsOpen(false)},'aria-expanded':focusMenu},'◐'),h('button',{type:'button',style:button,'aria-label':'Quran-Einstellungen','aria-expanded':settingsOpen,onClick:()=>{setSettingsOpen(x=>!x);setFocusMenu(false)}},'⚙'),h('button',{type:'button',style:button,'aria-label':collapsed?'Arabischen Text einblenden':'Arabischen Text ausblenden',title:collapsed?'Arabischen Text einblenden':'Nur arabischen Text ausblenden · Bedienleiste bleibt',onClick:toggleCollapsed},collapsed?'▾':'×'))),focusMenu&&h('div',{'aria-label':'Quran-Fokus Helligkeit',style:{position:'absolute',right:0,bottom:'100%',zIndex:65,width:300,maxHeight:'min(65vh,500px)',overflowY:'auto',display:'grid',gap:6,padding:9,background:'var(--ui-bg-elevated)',border:'1px solid var(--ui-stroke-secondary)',borderRadius:7}},h('strong',null,'Quran-Fokus'),check('Laufenden Vers hervorheben','quranMarkVerse',verseMark,setVerseMark),h('label',null,'Versfarbe',h('input',{type:'color','aria-label':'Versfarbe',value:ink,onChange:e=>{const v=e.target.value;ctx.storage.set('quranVerseInk',v);setInk(v)}})),h('label',null,'Zweite Wortfarbe',h('select',{'aria-label':'Zweite Wortfarbe',value:second,onChange:e=>{ctx.storage.set('quranSecondWord',e.target.value);setSecond(e.target.value)}},...[['onlyGold','Nur Gold'],['goldWhite','Gold / Weiß'],['pausePurple','Lila · Regenbogen nur bei Pause'],['white','Weiß'],['purple','Lila'],['rainbow','Regenbogen'],['same','Wie erstes Wort'],['custom','Eigene Farbe']].map(([v,l])=>h('option',{value:v,key:v},l)))),second==='custom'&&h('input',{type:'color','aria-label':'Eigene Farbe',value:custom,onChange:e=>{ctx.storage.set('quranSecondCustom',e.target.value);setCustom(e.target.value)}}),control('Versstärke','quranVerseStrength',0,100,strength,setStrength,'%'),check('Chat abdunkeln','quranFocusChat',focusChat,setFocusChat),control('Chat-Helligkeit','quranChatDim',10,100,chatDim,setChatDim,'%'),check('Schreibbox abdunkeln','quranFocusComposer',focusComposer,setFocusComposer),control('Schreibbox-Helligkeit im Fokus','quranComposerDim',10,100,composerDim,setComposerDim,'%'),h('strong',{style:{fontSize:11}},'Quran-Bedienknöpfe'),control('Quran-Knöpfe normal','quranNormalHeaderDim',5,100,normalHeaderDim,setNormalHeaderDim,'%'),control('Quran-Knöpfe im Fokus','quranFocusHeaderDim',5,100,focusHeaderDim,setFocusHeaderDim,'%'),h('small',null,'100 % = hell, 50 % = halb so hell. Beim Darüberfahren/Bedienen werden Knöpfe hell.'),check('Statusleisten abdunkeln','quranFocusMeters',focusMeters,setFocusMeters),control('Leisten-Helligkeit im Fokus','quranMeterDim',3,100,meterDim,setAllMeterDims,'%'),control('Limits-Helligkeit im Fokus','quranFocusLimitsDim',3,100,limitsDim,setLimitsDim,'%'),control('Effort-Helligkeit im Fokus','quranFocusEffortDim',3,100,effortDim,setEffortDim,'%'),control('Kontext-Helligkeit im Fokus','quranFocusContextDim',3,100,contextDim,setContextDim,'%'),control('Audio & Werkzeuge im Fokus','quranFocusToolsDim',3,100,toolsDim,setToolsDim,'%'),check('Seitenleiste abdunkeln','quranFocusSidebar',focusSidebar,setFocusSidebar),control('Sidebar-Helligkeit im Fokus','quranSidebarDim',10,100,sidebarDim,setSidebarDim,'%'),check('Automatischer Quran-Fokus beim Generieren','quranAutoFocus',autoFocus,setAutoFocus),h('button',{type:'button',style:button,onClick:()=>setFocusMenu(false)},'Schließen')),settingsOpen&&h('div',{style:{position:'absolute',right:0,bottom:'100%',zIndex:30,display:'flex',gap:5,flexDirection:'column',border:'1px solid var(--ui-stroke-secondary)',borderRadius:5,padding:6,background:'var(--ui-bg-elevated)',boxShadow:'0 4px 16px var(--ui-stroke-secondary)'}},check('Vers mittig ausrichten','quranCenter',center,setCenter),check('Quran bei Antwort stärker zeigen','quranAutoFocus',autoFocus,setAutoFocus),control('Leistenbreite','quranWidth',40,100,width,setWidth,'%'),control('Verse anzeigen','quranVerseCount',1,10,verseCount,setVerseCount),control('Wortabstand','quranWordGap',0,16,wordGap,setWordGap,' px'),control('Versabstand','quranVerseGap',0,20,verseGap,setVerseGap,' px'),check('Lange Verse einzeln anzeigen','quranLongSingle',longSingle,setLongSingle),control('Lang ab Wörtern','quranLongVerseWords',5,30,longLimit,setLongLimit),control('Arabische Schriftgröße','quranFontSize',28,72,fontSize,setFontSize,' px'),check('Wortbedeutung beim Hören','quranAutoWord',autoWords,setAutoWords),check('Automatisch mitscrollen','quranAutoScroll',autoScroll,setAutoScroll),check('Eine Zeile · horizontal mitscrollen','quranLineMode',lineMode,setLineMode),!autoScroll&&h('span',{style:{fontSize:11}},'Feste Versblöcke – nur Wortmarkierung und Seitenwechsel'),check('Aktuelles Wort in der Mitte (3 Wörter)','quranCenterWords',centerWords,setCenterWords),check('Aktuelles Wort fett markieren','quranBoldWord',boldWord,setBoldWord),check('Ganzen Vers übersetzen','quranWholeTranslation',wholeTranslation,setWholeTranslation),h('div',{style:{display:'flex',justifyContent:'space-between',alignItems:'center',gap:4}},h('span',{style:{fontSize:10,color:'var(--ui-text-quaternary)'}},'Verswechsel: alle Rezitatoren · Live-Wörter: Alafasy synchronisiert'),h('button',{type:'button',style:{...button,fontSize:10,padding:'1px 4px'},'aria-label':'Quran-Anzeige auf Standard zurücksetzen',title:'Nur Anzeige auf Standard zurücksetzen. Lernstand und Audio bleiben.',onClick:resetDisplay},'↺ Standard'))),h('style',null,'@media(prefers-reduced-motion:no-preference){[data-quran-bar] button[data-second-rainbow]{animation:quran-second-word 8s linear infinite!important}} @keyframes quran-second-word{0%,100%{color:color-mix(in srgb,#ff9696 var(--q-strength),var(--q-base))}25%{color:color-mix(in srgb,#f3d27f var(--q-strength),var(--q-base))}50%{color:color-mix(in srgb,#9fe7c4 var(--q-strength),var(--q-base))}75%{color:color-mix(in srgb,#acb7ff var(--q-strength),var(--q-base))}} @keyframes quran-verse-in{from{opacity:.55;transform:translateY(3px)}to{opacity:1;transform:translateY(0)}} @media(prefers-reduced-motion:reduce){[data-quran-bar] *{animation:none!important;transition:none!important}} [data-quran-bar] button{transition:background-color .22s,color .22s,opacity .26s} @keyframes quran-word-in{from{opacity:.5;transform:translateX(-5px)}to{opacity:1;transform:translateX(0)}}'),!collapsed&&(rows.length?(centerWords?h('div',{dir:'rtl',lang:'ar','data-quran-word-window':'',style:{display:'flex',justifyContent:'center',alignItems:'center',width:'100%',minHeight:fontSize*1.22,fontFamily:'Geeza Pro, Arial, sans-serif',textAlign:'center',gap:8}},...neighbors().map((pos,i)=>{const w=pos&&verses[pos.verse]?.words?.[pos.word];const middle=i===1;return h('div',{key:i,style:{flex:middle?'0 1 42%':'0 1 29%',minWidth:0,display:'grid',placeItems:'center',overflow:'hidden'}},w?h('button',{key:`${pos.verse}:${pos.word}`,'data-second-rainbow':rainbowWord(pos.verse,pos.word),type:'button',title:gloss(w),'aria-label':`${w.ar} – ${gloss(w)}`,'data-current-word':middle?'true':undefined,onClick:()=>{if(!timed)setVerse(pos.verse);setSelected(pos)},style:{fontFamily:'inherit',fontSize:middle?fontSize:fontSize*.73,fontWeight:middle&&boldWord?800:400,lineHeight:1.15,...wordStyle(pos.verse,pos.word,middle?'var(--ui-text-primary)':'var(--ui-text-secondary)'),opacity:middle?1:.63,background:'transparent',border:0,padding:0,maxWidth:'100%',overflowWrap:'anywhere',animation:middle?'quran-word-in .24s ease-out':undefined,cursor:'pointer'}},w.ar):null)})):singleLine?horizontalView():centeredVerses?h('div',{dir:'rtl',lang:'ar','data-quran-verse-window':'',style:{display:'grid',gridTemplateColumns:`repeat(${verseSlots.length},minmax(0,1fr))`,width:'100%',alignItems:'center',gap:verseGap,fontSize,lineHeight:1.18,fontFamily:'Geeza Pro, Arial, sans-serif',textAlign:'center'}},...verseSlots.map((absolute,i)=>h('div',{key:i,'data-active-verse':absolute===index?'true':undefined,style:{minWidth:0,display:'flex',flexWrap:'wrap',justifyContent:'center',alignItems:'baseline',gap:`0 ${wordGap}px`,opacity:absolute===index?1:.72,transition:'opacity .24s ease',animation:absolute===index?'quran-verse-in .3s ease-out':undefined}},...(verses[absolute]?verseWords(verses[absolute],absolute):[])))):h('div',{key:pageStart,ref:lineRef,dir:'rtl',lang:'ar',style:{display:'flex',flexDirection:'row',flexWrap:singleLine?'nowrap':'wrap',alignItems:'baseline',alignContent:'start',justifyContent:center?'safe center':'flex-start',gap:`0 ${wordGap}px`,fontSize,lineHeight:1.18,textAlign:center?'center':'right',animation:'quran-verse-in .24s ease-out',fontFamily:'Geeza Pro, Arial, sans-serif',maxHeight:!autoScroll||singleLine?undefined:'min(26vh, 185px)',width:'100%',overflowX:singleLine?'auto':'hidden',overflowY:singleLine?'hidden':autoScroll?'auto':'visible',scrollbarWidth:'none'}},...rows.flatMap((row,i)=>verseWords(row,pageStart+i)))):h('span',null,'Quran-Text lädt …')),!collapsed&&wholeTranslation&&verses[index]&&h('div',{style:{textAlign:'center',fontSize:13,color:'var(--ui-text-primary)',lineHeight:1.4,minHeight:18}},translated(verses[index],index)),surahTranslation&&h('div',{'aria-label':'Deutsche Übersetzung der Sure',style:{maxHeight:'min(26vh,210px)',overflowY:'auto',fontSize:12,lineHeight:1.45,padding:8,background:'var(--ui-bg-elevated)',borderRadius:6}},h('strong',null,`Sure ${showing} ${SURAHS[showing-SURAH_MIN]} · Deutsch`),...verses.map((v,i)=>h('div',{key:i,style:{padding:'3px 0',fontWeight:i===index?700:400,color:i===index?'var(--ui-text-primary)':'var(--ui-text-secondary)'}},`${i+1}. ${translated(v,i)||'–'}`))),!collapsed&&(focused||autoWords&&timed)&&h('div',{'aria-live':'off',style:{textAlign:'center',fontSize:'13px',fontWeight:focused?700:400,lineHeight:'16px',minHeight:16,color:focused?'var(--ui-text-primary)':'var(--ui-text-secondary)'}},focused?`${gloss(focused)}${focused.pron?` · ${focused.pron}`:''}`:' '))
}

function ArabicLearning({ctx}){
 const [enabled,setEnabled]=useState(false),[ready,setReady]=useState(false)
 useEffect(()=>{let live=true;ctx.files.readText('data','arabisch-lernen.json').then(r=>{if(live&&r.ok){try{setEnabled(JSON.parse(r.text).enabled===true);setReady(true)}catch{}}});return()=>{live=false}},[ctx])
 return h('label',{style:{display:'flex',alignItems:'center',gap:4}},h('input',{type:'checkbox',checked:enabled,disabled:!ready,'aria-label':'Arabisch-Lernmodus',onChange:async e=>{const v=e.target.checked;setReady(false);try{const r=await ctx.files.writeText('data','arabisch-lernen.json',JSON.stringify({enabled:v}));if(!r.ok)throw Error('Speichern fehlgeschlagen');const check=await ctx.files.readText('data','arabisch-lernen.json');if(!check.ok||JSON.parse(check.text).enabled!==v)throw Error('Lesekontrolle fehlgeschlagen');setEnabled(v)}catch(err){host.notify({kind:'error',message:String(err.message||err)})}finally{setReady(true)}}}),'Arabisch lernen (1–3 Wörter in Antworten)')
}

function QuickAudioControls({ctx,number,part}){
  const [state,setState]=useState(practice),[track,setTrack]=useState(trackState)
  useEffect(()=>{practiceListeners.add(setState);trackListeners.add(setTrack);setState(practice);setTrack(trackState);return()=>{practiceListeners.delete(setState);trackListeners.delete(setTrack)}},[])
  const active=state.active||track.active,paused=state.paused||track.paused;const lastMode=ctx.storage.get('lastPracticeMode','single'),emptyPlan=!active&&(lastMode==='review'||lastMode==='learning')&&!modePool(ctx,lastMode).length
  const start=()=>{if(state.active&&state.paused){resumePractice(ctx);return}if(track.active&&track.paused){resumeCurrentCue?.();return}if(!active)resumeSavedPractice(ctx,number)}
  const pause=()=>{if(state.active)pausePractice(ctx);else pauseCurrentCue?.(true)}
  const stop=()=>{if(state.active)stopPractice(ctx);else if(track.active)stopCurrentCue?.()}
  const transport={...button,minWidth:23,minHeight:22,padding:'1px 4px',fontSize:12,borderRadius:5};
  const modeControl=(mode,label)=>{const pool=modePool(ctx,mode),count=modeRounds(ctx,mode),max=mode==='review'?10:100;return h('span',{style:{display:'inline-flex',alignItems:'center',gap:2},'data-quran-mode':mode},h('button',{type:'button',style:transport,title:`${pool.length} Suren · jede ${count}× · ${pool.length*count} Wiederholungen insgesamt`,disabled:active||!pool.length,onClick:()=>startMode(ctx,mode)},`${label} ${pool.length}`),h('select',{'aria-label':`${label}: Wiederholungen je Sure`,title:`Je Sure ${count} Wiederholungen`,value:count,disabled:active,style:{...button,width:46,fontSize:11,padding:'1px 2px',background:'var(--ui-bg-elevated)'},onChange:e=>{const n=Number(e.target.value);if(Number.isInteger(n)&&n>=1&&n<=max){ctx.storage.set(mode==='review'?'surahReviewRounds':'surahLearningRounds',n);ctx.storage.set('lastPracticeMode',mode);ctx.storage.remove?.('surahCycle');updatePractice({})}}},...Array.from({length:max},(_,i)=>h('option',{key:i+1,value:i+1},`${i+1}×`))));};
  if(part==='mark')return h('span',{'data-quran-learned-status':'',style:{display:'inline-flex',whiteSpace:'nowrap'}},h('button',{type:'button',style:{...button,fontSize:10,padding:'1px 3px',color:learned(ctx).includes(state.active?state.number:number)?'var(--ui-accent)':'var(--ui-text-secondary)'},'aria-label':learned(ctx).includes(state.active?state.number:number)?'Aktuelle Sure als noch zu lernen markieren':'Aktuelle Sure als gelernt markieren','aria-pressed':learned(ctx).includes(state.active?state.number:number),title:'Nur markieren, startet keine Übung und ändert die Lernliste nicht',onClick:()=>markLearned(ctx,state.active?state.number:number)},learned(ctx).includes(state.active?state.number:number)?'✓ Gelernt':'○ Nicht gelernt'))
  if(part==='modes')return h('span',{'data-quran-mode-controls':'',style:{display:'inline-flex',alignItems:'center',gap:4,flexWrap:'wrap'}},modeControl('review','Gelernte'),modeControl('learning','Lernen'))
  return h('span',{'data-quran-transport':'',style:{display:'inline-flex',alignItems:'center',gap:4,flexWrap:'wrap'}},h('button',{type:'button',style:transport,title:paused?'Fortsetzen':'Sure starten','aria-label':paused?'Sure fortsetzen':'Sure starten',disabled:(active&&!paused)||emptyPlan,onClick:start},'▶'),h('button',{type:'button',style:transport,title:'Sure pausieren','aria-label':'Sure pausieren',disabled:!active||paused,onClick:pause},'Ⅱ'),h('button',{type:'button',style:transport,title:'Sure stoppen','aria-label':'Sure stoppen',disabled:!active,onClick:stop},'■'))
}
function QuickSurahSelect({ctx,number,onDisplay}){
  const [state,setState]=useState(practice);useEffect(()=>{practiceListeners.add(setState);return()=>practiceListeners.delete(setState)},[]);const known=learned(ctx);const selected=state.active?state.number:number;
  return h('select',{'aria-label':'Sure auswendig lernen auswählen',title:'Sure auswählen, ▶ für diese einzelne Sure; Liste für mehrere' ,value:validSurah(selected)?selected:112,disabled:state.active,style:{...button,maxWidth:125,padding:'1px 2px',fontSize:10,background:'var(--ui-bg-elevated)'},onChange:e=>{const n=Number(e.target.value);if(chooseSurah(ctx,n)){ctx.storage.set('quranBar',true);onDisplay(old=>({...old,show:true,number:n}));}}},...ALL_SURAHS.map(n=>h('option',{key:n,value:n},`${n} ${SURAHS[n-SURAH_MIN]}${known.includes(n)?' ✓':' · Lernen'}`)));
}
function LearningMini({ctx,number}){const [state,setState]=useState(practice);useEffect(()=>{practiceListeners.add(setState);return()=>practiceListeners.delete(setState)},[]);const chosen=state.active?state.number:number;const known=learned(ctx),heard=counts(ctx);return h('span',{'data-quran-progress':'',style:{display:'inline-flex',alignItems:'baseline',gap:4,whiteSpace:'nowrap',color:'var(--ui-text-primary)'},title:'Vollständig gehörte Wiederholungen der Sure / markierte gelernte Suren'},h('strong',{style:{fontSize:14,fontVariantNumeric:'tabular-nums',color:'var(--ui-accent)'},children:`${heard[chosen]||0}×`}),h('span',{style:{fontSize:10},children:'gehört'}),h('strong',{style:{fontSize:12,fontVariantNumeric:'tabular-nums'},children:`${known.length}/${ALL_SURAHS.length}`}),h('span',{style:{fontSize:10},children:'gelernt'}),state.total>0&&(state.active||state.number===chosen)&&h('strong',{style:{fontSize:13,color:'var(--ui-accent)',fontVariantNumeric:'tabular-nums'},title:`${state.mode==='review'?'Gelernte':state.mode==='learning'?'Lernen':'Einzelübung'} · ${state.active?'aktuell':'gespeichert'} · Wiederholungen dieser Sure`,children:`${state.done}/${state.total}${state.done===state.total?' ✓':''}`}))}
function RepeatPicker({ctx}){const [state,setState]=useState(practice);useEffect(()=>{practiceListeners.add(setState);return()=>practiceListeners.delete(setState)},[]);const count=boundedPracticeCount(ctx);return h('label',{style:{display:'inline-flex',alignItems:'center',gap:2,fontSize:10,whiteSpace:'nowrap'},title:'Anzahl Wiederholungen für die nächste Übung'},'Wdh.',h('select',{'aria-label':'Wiederholungen',value:count,disabled:state.active,style:{...button,width:48,padding:'1px 2px',fontSize:11,background:'var(--ui-bg-elevated)'},onChange:e=>{const n=Number(e.target.value);if(Number.isInteger(n)&&n>=1&&n<=100){ctx.storage.set('practiceCount',n);ctx.storage.set('lastPracticeMode','single');updatePractice({})}}},...Array.from({length:100},(_,i)=>h('option',{key:i+1,value:i+1},`${i+1}×`))))}
function AutoQuranToggle({ctx}){const [state,setState]=useState(practice);useEffect(()=>{practiceListeners.add(setState);return()=>practiceListeners.delete(setState)},[]);const enabled=autoQuranEnabled(ctx);return h('button',{type:'button',style:{...button,fontSize:10,padding:'2px 4px',color:enabled?'var(--ui-accent)':'var(--ui-text-secondary)'},'aria-label':'Automatische Quran-Wiedergabe','aria-pressed':enabled,title:'Automatische Suren beim Senden bzw. nach Antworten ein/aus · manuelle Übung bleibt unabhängig',onClick:()=>{const next=!autoQuranEnabled(ctx);ctx.storage.set('autoQuranCues',next);if(!next){autoQuranEpoch++;if(automaticSurah)stopCurrentCue?.()}updatePractice({})}},enabled?'Auto Quran ✓':'Auto Quran –')}
function PracticeLists({ctx}){
  const [open,setOpen]=useState(false),[mode,setMode]=useState('learning'),[state,setState]=useState(practice);
  useEffect(()=>{practiceListeners.add(setState);return()=>practiceListeners.delete(setState)},[]);
  const known=learned(ctx),isStatus=mode==='status',selected=isStatus?known:modePool(ctx,mode),candidates=mode==='review'?ALL_SURAHS.filter(n=>known.includes(n)):ALL_SURAHS;
  const save=values=>{ctx.storage.set(mode==='review'?'reviewSuras':'learningSuras',values);if(!state.active)ctx.storage.set('lastPracticeMode',mode);updatePractice({})};
  const tiny={...button,padding:'2px 5px',fontSize:11};const row={display:'flex',alignItems:'center',gap:5,flexWrap:'wrap'};
  const selectOne=n=>{if(!validSurah(n)||state.active)return;chooseSurah(ctx,n);save([n])};
  const tab=(key,label)=>h('button',{type:'button',style:{...tiny,color:mode===key?'var(--ui-accent)':'var(--ui-text-secondary)'},'aria-pressed':mode===key,onClick:()=>setMode(key)},label);
  const action=(label,fn)=>h('button',{type:'button',style:tiny,disabled:state.active,onClick:fn},label);
  return h(Popover,{open,onOpenChange:setOpen},h(PopoverTrigger,{asChild:true},h('button',{type:'button',style:tiny,'aria-label':'Übungslisten auswählen',title:'Lernen, Gelernte und Lernstand aller Suren einstellen'},'☰ Liste')),h(PopoverContent,{side:'top',align:'start','aria-label':'Übungslisten',style:{zIndex:1000,width:'min(345px,90vw)',maxHeight:'min(65vh,var(--radix-popover-content-available-height,470px))',overflowY:'auto',padding:10,background:'var(--ui-bg-elevated)',fontSize:12,display:'grid',gap:7}},
    h('div',{style:{display:'flex',justifyContent:'space-between'}},h('strong',null,'Quran · Übungslisten'),h('button',{style:tiny,type:'button','aria-label':'Übungslisten schließen',onClick:()=>setOpen(false)},'×')),
    h('div',{style:row},tab('learning','Lernen'),tab('review','Gelernte'),tab('status','Lernstand')),
    h('small',null,isStatus?'Haken = gelernt. Ohne Haken = nicht gelernt. Ändert nur den Lernstand, nicht die Lernliste.':mode==='learning'?'Eine Sure oder mehrere wählen, auch bereits gelernte.':'Wähle, welche deiner gelernten Suren wiederholt werden.'),
    isStatus?h('strong',null,`${known.length}/${ALL_SURAHS.length} gelernt`):h('strong',null,`${selected.length} Suren · je ${modeRounds(ctx,mode)}× · ${selected.length*modeRounds(ctx,mode)} Wiederholungen`),
    mode==='learning'&&h('label',{style:{display:'grid',gap:3}},'Nur eine Sure lernen',h('select',{'aria-label':'Eine Sure zum Lernen auswählen',style:{...tiny,background:'var(--ui-bg-elevated)',width:'100%'},value:selected.length===1?selected[0]:'',disabled:state.active,onChange:e=>selectOne(Number(e.target.value))},h('option',{value:''},'Mehrere / keine ausgewählt'),...ALL_SURAHS.map(n=>h('option',{key:n,value:n},`${n} ${SURAHS[n-SURAH_MIN]}${known.includes(n)?' ✓':''}`)))),
    !isStatus&&h('div',{style:row},action(mode==='review'?'Alle Gelernten':'Alle',()=>save(mode==='review'?null:candidates)),action('Keine',()=>save([])),mode==='learning'&&action('Nur Ungelernte',()=>save(ALL_SURAHS.filter(n=>!known.includes(n)))),mode==='learning'&&action('Nur Gelernte',()=>save(ALL_SURAHS.filter(n=>known.includes(n)))),mode==='learning'&&action('Aktuelle Sure',()=>selectOne(ctx.storage.get('practiceSurah',112)))),
    h('div',{style:{display:'grid',gap:4,maxHeight:220,overflowY:'auto'}},...candidates.map(n=>h('label',{key:n,style:{display:'flex',alignItems:'center',gap:6}},h('input',{type:'checkbox','aria-label':isStatus?`${n} ${SURAHS[n-SURAH_MIN]} als gelernt markieren`:`${mode==='review'?'Wiederholen':'Lernen'} ${n} ${SURAHS[n-SURAH_MIN]}`,checked:selected.includes(n),disabled:!isStatus&&state.active,onChange:e=>{if(isStatus){if(e.target.checked!==learned(ctx).includes(n))markLearned(ctx,n)}else save(ALL_SURAHS.filter(x=>x===n?e.target.checked:selected.includes(x)))} }),`${n} ${SURAHS[n-SURAH_MIN]}${known.includes(n)?' ✓':''}`))),
    !isStatus&&h('label',{style:{display:'flex',justifyContent:'space-between'}},'Reihenfolge',h('select',{'aria-label':'Übungsreihenfolge',value:ctx.storage.get('practiceOrder','ordered'),disabled:state.active,style:tiny,onChange:e=>{ctx.storage.set('practiceOrder',e.target.value);updatePractice({})}},h('option',{value:'ordered'},'Surenfolge'),h('option',{value:'random'},'Gemischt'))),
    !isStatus&&h('small',null,'Pause/Stop speichern Wiederholungen und Position. Eine neue Runde startet nach Abschluss bei 0; der Hörverlauf bleibt erhalten.')))
}
// Durations are measured from the installed MP3s (ffprobe), never guessed from verses.
const durationLabels={single:'Einzelübung',review:'Gelernte',learning:'Lernen'};
function recordingSeconds(data,reader,n){const x=data?.format===1?data.reciters?.[reader]?.[n]:null;return typeof x==='number'&&Number.isFinite(x)&&x>0?x:null;}
function plannedOffset(ctx,reader,n){const v=ctx.storage.get('bismillahOffsets',{})?.[`${reader}:${n}`];return ctx.storage.get('skipBismillah',false)===true&&Number.isFinite(v)&&v>0?v:0;}
function clipSeconds(ctx,data,reader,n,offset=plannedOffset(ctx,reader,n)){const len=recordingSeconds(data,reader,n);return len===null?null:Math.max(0,len-Math.max(0,Number.isFinite(offset)?offset:0));}
function poolSeconds(ctx,data,reader,pool,repeat){if(!pool.length)return 0;let sum=0;for(const n of pool){const sec=clipSeconds(ctx,data,reader,n);if(sec===null)return null;sum+=sec*repeat;}return sum;}
function checkpointSeconds(ctx,data,reader,v,offset){const first=clipSeconds(ctx,data,reader,v.number,offset),other=clipSeconds(ctx,data,reader,v.number),tail=poolSeconds(ctx,data,reader,v.queue,v.total);if(first===null||other===null||tail===null)return null;return Math.max(0,first+Math.max(0,v.total-v.done-1)*other+tail);}
function practiceSeconds(ctx,data,number,mode,reader){const pool=mode==='single'?[validSurah(number)?number:112]:modePool(ctx,mode),total=modeRounds(ctx,mode),seconds=poolSeconds(ctx,data,reader,pool,total),prev=savedPractice(ctx,mode);const compatible=prev&&!prev.finished&&prev.reader===reader&&prev.total===total&&(mode==='single'?prev.number===pool[0]:prev.planKey===practicePlanKey(ctx,mode)&&pool.includes(prev.number)&&prev.queue.every(n=>pool.includes(n)));return {total:seconds,remaining:compatible?checkpointSeconds(ctx,data,reader,prev,prev.offset):null,hasResume:!!compatible,pool};}
function formatPlayTime(v){if(v===null||!Number.isFinite(v))return '—';const secs=Math.ceil(Math.max(0,v)),h=Math.floor(secs/3600),m=Math.floor(secs%3600/60),s=secs%60;return h?`${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`:`${m}:${String(s).padStart(2,'0')}`;}
function DurationChip({ctx,number,reader}){
  const [data,setData]=useState(null),[open,setOpen]=useState(false),[state,setState]=useState(practice),[track,setTrack]=useState(trackState);
  useEffect(()=>{let alive=true;ctx.files.readText('data','durations.json').then(r=>{if(r.ok&&alive){try{const v=JSON.parse(r.text);if(v?.format===1)setData(v)}catch{}}}).catch(()=>{});return()=>{alive=false}},[ctx]);
  useEffect(()=>{const update=t=>setTrack(old=>old.active===t.active&&old.paused===t.paused&&old.number===t.number&&old.folder===t.folder&&Math.floor(old.time||0)===Math.floor(t.time||0)?old:t);practiceListeners.add(setState);trackListeners.add(update);return()=>{practiceListeners.delete(setState);trackListeners.delete(update)}},[]);
  const selectedReader=reciterFolder(ctx),plans=Object.fromEntries(Object.keys(durationLabels).map(mode=>[mode,practiceSeconds(ctx,data,number,mode,selectedReader)]));const last=ctx.storage.get('lastPracticeMode','single');let mode=Object.hasOwn(durationLabels,last)?last:'single',plan=plans[mode],suffix=durationLabels[mode];
  if(state.active){mode=state.mode;suffix=durationLabels[mode];let pool=[state.number,...state.queue];if(mode!=='single'){try{const stored=JSON.parse(state.planKey)?.[0];if(Array.isArray(stored)&&stored.length&&stored.every(validSurah))pool=stored}catch{}}const offset=state.playing&&track.active&&track.number===state.number&&track.folder===state.reader?track.time:practiceResumeAt??savedPractice(ctx,mode)?.offset??plannedOffset(ctx,state.reader,state.number);plan={total:poolSeconds(ctx,data,state.reader,pool,state.total),remaining:checkpointSeconds(ctx,data,state.reader,state,offset),hasResume:true,pool};}
  else if(track.active&&validSurah(track.number)&&track.folder){suffix='Auto';plan={total:recordingSeconds(data,track.folder,track.number),remaining:clipSeconds(ctx,data,track.folder,track.number,track.time),hasResume:true,pool:[track.number]};}
  const short=suffix==='Einzelübung'?'Einzel':suffix,fmt=formatPlayTime,estimate=plan.hasResume?`Rest ${fmt(plan.remaining)} / ${fmt(plan.total)}`:`≈ ${fmt(plan.total)}`;const numberAttr=v=>v===null||!Number.isFinite(v)?undefined:Math.ceil(v);
  return h(Popover,{open,onOpenChange:setOpen},h(PopoverTrigger,{asChild:true},h('button',{type:'button','data-quran-duration':'','data-duration-total':numberAttr(plan.total),'data-duration-remaining':numberAttr(plan.remaining),'aria-label':'Geschätzte Quran-Spieldauer',title:`${suffix} · reine Audiolaufzeit, geschätzt · ${plan.hasResume?'Rest / Gesamt':'Gesamt'}: ${estimate}. Klicken für alle Übungsmodi.`,style:{...button,fontVariantNumeric:'tabular-nums',fontSize:10,whiteSpace:'nowrap',padding:'2px 4px'}},`⏱ ${short} ${estimate}`)),h(PopoverContent,{side:'top',align:'end','aria-label':'Quran-Spieldauer Details',style:{zIndex:1000,width:'min(295px,90vw)',padding:9,display:'grid',gap:7,background:'var(--ui-bg-elevated)',fontSize:12}},h('div',{style:{display:'flex',justifyContent:'space-between'}},h('strong',null,'Geschätzte Spieldauer'),h('button',{type:'button',style:button,'aria-label':'Spieldauer schließen',onClick:()=>setOpen(false)},'×')),h('small',null,'Reine Audiolaufzeit der gewählten Aufnahme; Stimme, Pausen und Unterbrechungen können die tatsächliche Dauer verändern.'),...Object.entries(plans).map(([key,v])=>h('div',{key,style:{display:'grid',gap:2}},h('div',{style:{display:'flex',justifyContent:'space-between',gap:5}},h('span',null,`${durationLabels[key]} · ${v.pool.length}×${modeRounds(ctx,key)}`),h('strong',{style:{fontVariantNumeric:'tabular-nums'}},`≈ ${fmt(v.total)}`)),v.hasResume&&h('small',null,`Gespeicherter Rest: ${fmt(v.remaining)}`))),state.active&&h('strong',null,`Aktive Übung · Rest ${fmt(plan.remaining)} / Gesamt ${fmt(plan.total)}`),h('small',null,'Anzeige Min:Sek bzw. Std:Min:Sek. Dauer aus den vorhandenen MP3-Dateien; markierte Bismillah-Startpunkte werden berücksichtigt.')))
}
function LearningControls({ctx,display,onDisplay}){return h('span',{'data-quran-learning-controls':'',style:{display:'flex',flex:'1 1 100%',alignItems:'center',gap:3,flexWrap:'wrap',fontSize:10,minWidth:0,maxWidth:'100%'}},h(QuickAudioControls,{ctx,number:display.number,part:'mark'}),h(QuickAudioControls,{ctx,number:display.number,part:'transport'}),h(QuickSurahSelect,{ctx,number:display.number,onDisplay}),h(LearningMini,{ctx,number:display.number}),h(RepeatPicker,{ctx}),h(AutoQuranToggle,{ctx}),h(QuickAudioControls,{ctx,number:display.number,part:'modes'}),h(PracticeLists,{ctx}),h(SurahPractice,{ctx,onDisplay,showText:display.show}),h(RandomSkipButton),h(HearingHistory,{ctx}));}
function HearingHistory({ctx}){
  const [open,setOpen]=useState(false),[state,setState]=useState(practice);
  useEffect(()=>{practiceListeners.add(setState);return()=>practiceListeners.delete(setState)},[]);
  const heard=counts(ctx),known=learned(ctx),total=ALL_SURAHS.reduce((sum,n)=>sum+(Number.isSafeInteger(heard[n])&&heard[n]>=0?heard[n]:0),0);
  const modeNames={single:'Einzelne Sure',review:'Gelernte',learning:'Lernen'},progress=ctx.storage.get('practiceProgress',{})||{};
  return h(Popover,{open,onOpenChange:setOpen},h(PopoverTrigger,{asChild:true},h('button',{type:'button',style:button,'aria-label':'Hörverlauf','aria-expanded':open,title:'Hörverlauf'},'◷ Verlauf')),h(PopoverContent,{side:'top',align:'end','aria-label':'Hörverlauf Details',style:{width:'min(310px,90vw)',maxHeight:'min(60vh,var(--radix-popover-content-available-height,440px))',overflowY:'auto',padding:9,background:'var(--ui-bg-elevated)',fontSize:12,lineHeight:1.45,zIndex:1000}},h('div',{style:{display:'flex',justifyContent:'space-between',gap:6}},h('strong',null,`Hörverlauf · ${total}× vollständig`),h('button',{type:'button',style:button,onClick:()=>setOpen(false),'aria-label':'Hörverlauf schließen'},'×')),h('small',null,'Gesamtzahl seit Beginn: alle vollständig gehörten Suren (Übung und automatische Quran-Wiedergabe). Abbrüche zählen nicht. Der Hörverlauf wird bei einem neuen Wiederholungsziel nicht zurückgesetzt.'),h('small',null,'Übungsstand: aktuelle Runde (fertig/gespeichert). Erst beim nächsten Start nach Abschluss beginnt die Runde bei 0.'),...Object.keys(modeNames).map(mode=>{const v=progress[mode];return v&&validSurah(v.number)&&h('div',{key:mode,style:{padding:'3px 0',color:'var(--ui-text-secondary)'}},`${modeNames[mode]}: ${v.number} ${SURAHS[v.number-SURAH_MIN]} · ${v.done}/${v.total}${v.finished?' ✓':' · gespeichert'}`)}),h('hr',{style:{border:0,borderTop:'1px solid var(--ui-stroke-secondary)'}}),...ALL_SURAHS.map(n=>h('div',{key:n,style:{display:'flex',justifyContent:'space-between',gap:8}},h('span',null,`${n} ${SURAHS[n-SURAH_MIN]} ${known.includes(n)?'✓':''}`),h('strong',null,`${Number.isSafeInteger(heard[n])&&heard[n]>=0?heard[n]:0}×`)))));
}
function RandomSkipButton(){
  const [track,setTrack]=useState(trackState)
  useEffect(()=>{trackListeners.add(setTrack);setTrack(trackState);return()=>trackListeners.delete(setTrack)},[])
  return track.random&&h('button',{type:'button',style:button,title:'Nächste zufällige Sure','aria-label':'Zufällige Sure überspringen',onClick:()=>skipRandomCue?.()},'⏭')
}
function SurahPractice({ctx,onDisplay,showText}) {
  const [open,setOpen]=useState(false),[state,setState]=useState(practice),[pool,setPool]=useState(()=>surahPool(ctx));
  const [reader,setReader]=useState(()=>reciterFolder(ctx)),[skip,setSkip]=useState(()=>ctx.storage.get('skipBismillah',false)===true),[priority,setPriority]=useState(()=>priorityMode(ctx)),[rounds,setRounds]=useState(()=>revisionRounds(ctx));
  const [number,setNumber]=useState(()=>ctx.storage.get('practiceSurah',112));
  useEffect(()=>{practiceListeners.add(setState);selectionListeners.add(setNumber);return()=>{practiceListeners.delete(setState);selectionListeners.delete(setNumber)}},[]);
  const activeNumber=state.active?state.number:validSurah(number)?number:112;
  useEffect(()=>{onDisplay?.(old=>({...old,number:activeNumber,reader}))},[activeNumber,reader,onDisplay]);
  const savePool=values=>{ctx.storage.set('surahPool',values);setPool(values);updatePractice({})};
  const field={...button,background:'var(--ui-bg-elevated)',maxWidth:175};
  const label=(name,child)=>h('label',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',gap:8}},name,child);
  const small={...button,padding:'2px 5px',fontSize:11};
  return h(Popover,{open,onOpenChange:value=>{if(value)setPool(surahPool(ctx));setOpen(value)}},h(PopoverTrigger,{asChild:true},h('button',{type:'button',style:small,'aria-label':open?'Suren einklappen':'Suren öffnen','aria-expanded':open,title:'Suren-Einstellungen'},'⚙ Suren')),h(PopoverContent,{side:'top',align:'start','aria-label':'Suren-Einstellungen',style:{width:'min(295px,90vw)',maxHeight:'min(60vh,var(--radix-popover-content-available-height,440px))',overflowY:'auto',display:'grid',gap:7,padding:10,background:'var(--ui-bg-elevated)',fontSize:12,lineHeight:1.4,zIndex:1000}},h('div',{style:{display:'flex',justifyContent:'space-between'}},h('strong',null,'Suren-Einstellungen'),h('button',{type:'button',style:small,onClick:()=>setOpen(false),'aria-label':'Suren-Einstellungen schließen'},'×')),
    label('Rezitator',h('select',{style:field,'aria-label':'Rezitator',value:reader,title:'Wechsel jederzeit; fertige Wiederholungen bleiben. Automatische Verse für alle drei Aufnahmen mit eigenen Zeitmarken; Wortmarkierung nur Alafasy synchronisiert.',onChange:e=>{changeReciter(ctx,e.target.value);setReader(reciterFolder(ctx))}},h('option',{value:'alafasy-sync'},'Alafasy · synchronisiert'),h('option',{value:'suren'},'Mishary Alafasy'),h('option',{value:'fatih'},'Fatih Seferagic'))),
    h('small',{style:{color:'var(--ui-text-secondary)'}},'Automatische Quran-Ansagen: Gelernt zuerst wiederholt bekannte Suren vor neuen; Neue zuerst umgekehrt; Gemischt wählt zufällig. Das ändert nicht deine Übungslisten.'),label('Zufall-Reihenfolge',h('select',{style:field,'aria-label':'Zufall-Reihenfolge',value:priority,onChange:e=>{ctx.storage.set('surahPriority',e.target.value);ctx.storage.remove?.('surahCycle');setPriority(e.target.value)}},h('option',{value:'review'},'Gelernt zuerst'),h('option',{value:'learning'},'Neue zuerst'),h('option',{value:'random'},'Gemischt'))),
    h('details',null,h('summary',{style:{cursor:'pointer'}},'Bismillah / Startpunkt'),h('small',null,'Optional: Während der Sure mit ±1 s zur ersten tatsächlich gesprochenen Versstelle gehen und dort „Erster Vers hier“ drücken. Nur dieser gespeicherte Startpunkt wird bei späteren Wiederholungen verwendet.'),h('div',{style:{display:'flex',gap:4,margin:'5px 0'}},h('button',{type:'button',style:small,title:'Eine Sekunde zurück',disabled:!state.playing,onClick:()=>{if(currentCueAudio)currentCueAudio.currentTime=Math.max(0,currentCueAudio.currentTime-1)}},'−1 s'),h('button',{type:'button',style:small,title:'Eine Sekunde vor',disabled:!state.playing,onClick:()=>{if(currentCueAudio)currentCueAudio.currentTime=Math.min(currentCueAudio.duration||Infinity,currentCueAudio.currentTime+1)}},'+1 s'),h('button',{type:'button',style:small,disabled:!state.playing,onClick:()=>{if(rememberOffset(ctx,activeNumber))updatePractice({status:'Startpunkt gespeichert'})}},'Erster Vers hier')),h('label',{style:{display:'flex',gap:4}},h('input',{type:'checkbox',checked:skip,onChange:e=>{ctx.storage.set('skipBismillah',e.target.checked);setSkip(e.target.checked);updatePractice({})}}),'Bismillah überspringen')),
    h('details',null,h('summary',{style:{cursor:'pointer'}},`Suren-Pool (${pool.length}/${SURAHS.length})`),h('small',null,'Zufällige Ansagen nutzen nur diese Suren.'),h('div',{style:{display:'flex',gap:4,margin:'4px 0'}},h('button',{type:'button',style:small,onClick:()=>savePool(ALL_SURAHS.slice())},'Alle'),h('button',{type:'button',style:small,onClick:()=>savePool([])},'Keine')),h('div',{style:{display:'grid',gap:3,maxHeight:180,overflowY:'auto'}},...SURAHS.map((name,i)=>{const n=i+SURAH_MIN;return h('label',{key:n,style:{display:'flex',alignItems:'center',gap:4}},h('input',{type:'checkbox',checked:pool.includes(n),'aria-label':`Pool ${n} ${name}`,onChange:e=>{const current=surahPool(ctx);savePool(ALL_SURAHS.filter(x=>x===n?e.target.checked:current.includes(x)))}}),`${n} ${name} · ${counts(ctx)[n]||0}×${learned(ctx).includes(n)?' ✓':''}`)}))),h('span',{role:'status',style:{fontSize:11,color:'var(--ui-text-secondary)'}},state.status)));
}
function CueOptions({ctx}) {
  const [read,setRead]=useState(()=>ctx.storage.get('autoReadReply',false)===true)
  const [quranPriority,setQuranPriority]=useState(()=>ctx.storage.get('quranPracticePriority',false)===true)
  const [tone,setTone]=useState(()=>ctx.storage.get('sendTone',false)===true)
  const [prefs,setPrefs]=useState(()=>({send:cueMode(ctx,'send'),end:cueMode(ctx,'end'),long:cueMode(ctx,'long'),sendSurah:selectedSurah(ctx,'send'),endSurah:selectedSurah(ctx,'end'),longSurah:selectedSurah(ctx,'long'),minutes:longMinutes(ctx)}))
  const update=(key,value,storageKey=key)=>{ctx.storage.set(storageKey,value);setPrefs(old=>({...old,[key]:value}))}
  const checkbox=(key,label,value,set,disabled=false)=>h('label',{style:{display:'flex',alignItems:'center',gap:4}},h('input',{type:'checkbox',checked:value,disabled,onChange:e=>{const v=e.target.checked;ctx.storage.set(key,v);if(key==='autoReadReply'&&!v){cancelReply();replyBus?.postMessage('off')}set(v);syncAutoRead(ctx)},'aria-label':label}),label)
  const selectStyle={...button,maxWidth:180,padding:'0 3px',background:'var(--ui-bg-elevated)'}
  const modeField=(stage,label,choices)=>h('span',{style:{display:'flex',flexDirection:'column',gap:2}},h('label',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',gap:5}},label,h('select',{'aria-label':label,style:selectStyle,value:prefs[stage],onChange:e=>update(stage,e.target.value,`${stage}Mode`)},...Object.entries(choices).map(([v,l])=>h('option',{key:v,value:v},l)))),prefs[stage]==='surah'&&h('select',{'aria-label':`${label} – Sure`,style:selectStyle,value:prefs[`${stage}Surah`],onChange:e=>update(`${stage}Surah`,e.target.value==='random'?'random':Number(e.target.value))},h('option',{value:'random'},'Zufällig aus Pool (90–114)'),...SURAHS.map((name,i)=>h('option',{key:i,value:i+SURAH_MIN},`${i+SURAH_MIN} ${name}`))))
  const supported=typeof host.audio?.readReply==='function'
  return h('span',{style:{display:'flex',flexDirection:'column',gap:4}},modeField('send','Beim Senden',MODES),checkbox('autoReadReply','Antwort automatisch vorlesen',read,setRead),checkbox('quranPracticePriority','Quran-Übung hat Vorrang (keine automatische Unterbrechung)',quranPriority,setQuranPriority),h(ArabicLearning,{ctx}),modeField('end','Nach Antwort / Vorlesen',MODES),modeField('long','Lange Aufgaben',LONG_MODES),h('label',{style:{display:'flex',alignItems:'center',gap:4}},'Lang ab',h('input',{type:'number',min:1,max:60,value:prefs.minutes,style:{...selectStyle,width:43},'aria-label':'Lange Aufgabe ab Minuten',onChange:e=>{const n=Number(e.target.value);if(Number.isInteger(n)&&n>=1&&n<=60)update('minutes',n,'longMinutes')}}),'Min.'),checkbox('sendTone','Zusätzlicher leiser Sendeton',tone,setTone),!supported&&read&&h('span',{style:{color:'var(--ui-text-quaternary)'}},'Bis App-Neustart: Abschluss direkt'),h('span',{style:{display:'flex',gap:4}},h('button',{type:'button',style:button,onClick:()=>enqueueAudio(()=>playFile(ctx,'00.mp3'))},'Name anhören'),h('button',{type:'button',style:button,onClick:()=>enqueueAudio(()=>playFile(ctx,'099.mp3',0.85,'suren'))},'Sure anhören'),h('button',{type:'button',style:button,onClick:()=>stopCurrentCue?.()},'Stopp')))
}
function Control({ctx}) {const appLocale=readLocale();
  const owner = useValue(host.state.focusedSessionOwner)
  const connection = useValue(host.state.connectionId)
  const local = connection === 'local' && owner?.connectionId === 'local' && owner?.profile === 'default'
  const [expanded,setExpanded] = useState(false)
  const [textCollapsed,setTextCollapsed]=useState(()=>ctx.storage.get('quranCollapsed',false)===true)
  const toggleText=()=>{const next=!textCollapsed;ctx.storage.set('quranCollapsed',next);setTextCollapsed(next)}
  const [display,setDisplay]=useState(()=>({show:true,number:ctx.storage.get('practiceSurah',112),reader:reciterFolder(ctx)}))
  const [current,setCurrent] = useState(defaults)
  const [saved,setSaved] = useState(defaults)
  const [status,setStatus] = useState('')
  const [ready,setReady] = useState(false)
  const [busy,setBusy] = useState(false)
  useEffect(()=>{let alive=true; if(!local){setReady(false);return}; (async()=>{try{const r=await ctx.files.readText('data','settings.json'); if(!alive)return; if(!r.ok)throw new Error(r.message||r.error); const v={...defaults,...JSON.parse(r.text)}; if(!valid(v))throw new Error('Ungültige Werte'); setCurrent(v);setSaved(v);setReady(true);setStatus('')}catch(e){if(alive){setStatus('Audio: '+String(e.message||e));setReady(false)}}})(); return ()=>{alive=false}},[local])
  if(!local)return null
  const dirty=keys.some(key=>current[key]!==saved[key])
  async function save(){if(!ready||busy||!valid(current))return;setBusy(true);setStatus(''); const v={...current};try{const r=await ctx.files.writeText('data','settings.json',JSON.stringify(v));if(!r.ok)throw new Error(r.message||r.error);const check=await ctx.files.readText('data','settings.json');if(!check.ok)throw new Error('Lesefehler');const confirmed=JSON.parse(check.text);if(keys.some(key=>confirmed[key]!==v[key]))throw new Error('Werte nicht gespeichert');setSaved(v);setStatus('Gespeichert')}catch(e){setStatus('Speichern fehlgeschlagen');host.notify({kind:'error',message:'Audio-Regler: '+String(e.message||e)})}finally{setBusy(false)}}
  const slider=(key,label,min,max,unit,tip=label)=>h('label',{style:{display:'inline-flex',alignItems:'center',gap:4,whiteSpace:'nowrap'},title:tip},h('span',{style:{minWidth:60}},label),h('input',{type:'range',min,max,step:1,value:current[key],disabled:!ready||busy,'aria-label':label,style:input,onChange:e=>{setCurrent(old=>({...old,[key]:Number(e.target.value)}));setStatus('')}}),h('span',{style:{minWidth:32,textAlign:'right',fontVariantNumeric:'tabular-nums'}},(key==='volume'?String(current[key]):signed(current[key]))+unit))
  return h('div',{'data-quran-controls-wrap':'',style:{display:'flex',flexDirection:'column',alignItems:'flex-start',width:'100%',minWidth:0,gap:0,padding:0,margin:0}},h('div',{'data-audio-regler':'',role:'group','aria-label':'Vorlesestimme einstellen',style:{...style,width:'100%',position:'relative'}},h('button',{type:'button',style:{...button,padding:'2px 4px'},title:textCollapsed?'Arabischen Text einblenden':'Arabischen Text ausblenden','aria-label':textCollapsed?'Quran-Text anzeigen':'Quran-Text verbergen','aria-pressed':!textCollapsed,onClick:toggleText},'📖'),h(Popover,{open:expanded,onOpenChange:setExpanded},h(PopoverTrigger,{asChild:true},h('button',{type:'button',style:button,title:expanded?'Audio einklappen':'Audio ausklappen','aria-label':expanded?'Audio einklappen':'Audio ausklappen','aria-expanded':expanded},'🔊')),h(PopoverContent,{side:'top',align:'end','aria-label':'Audio-Einstellungen',style:{zIndex:1000,width:260,maxHeight:'min(65vh,var(--radix-popover-content-available-height,500px))',overflowY:'auto',display:'flex',flexDirection:'column',gap:5,background:'var(--ui-bg-elevated)',padding:10}},h('span',{style:{display:'inline-flex',flexDirection:'column',gap:1}},slider('rate','Tempo',0,100,'%'),slider('pitch','Tiefe',-60,20,' Hz'),slider('volume','Lautstärke',0,200,'%'),slider('warmth','Stimmfarbe',-100,100,'%','Minus = heller und schlanker; Plus = wärmer und voller'),h('label',{style:{display:'flex',alignItems:'center',gap:4}},h('span',{style:{minWidth:60}},'Stimme'),h('select',{'aria-label':'Stimme',value:current.voice,disabled:!ready||busy,style:{...button,maxWidth:135,padding:'0 3px',background:'var(--ui-bg-elevated)'},onChange:e=>{setCurrent(old=>({...old,voice:e.target.value}));setStatus('')}},...Object.entries(voices).map(([value,label])=>h('option',{key:value,value},label))))),h(CueOptions,{ctx}),h('button',{type:'button',style:{...button,opacity:dirty&&ready&&!busy?1:0.5},onClick:save,disabled:!dirty||!ready||busy},busy?'…':'Speichern'),status&&h('span',{role:'status'},status),h('button',{type:'button',style:button,onClick:()=>setExpanded(false)},'Schließen')))),h(QuranWords,{ctx,collapsed:textCollapsed,onToggleText:toggleText,learningControls:h(LearningControls,{ctx,display,onDisplay:setDisplay}),number:validSurah(display.number)?display.number:112,reader:display.reader}))
}
export default {id:ID,name:'Audio-Regler',register(ctx){disposed=false;restoreNameCues(ctx);if(ctx.storage.get('quranFocusBrightnessRevision',0)!==1){ctx.storage.set('quranComposerDim',50);ctx.storage.set('quranFocusComposer',true);ctx.storage.set('quranFocusBrightnessRevision',1);}if(ctx.storage.get('alwaysQuranHeaderRevision',0)!==1){if(ctx.storage.get('quranBar',false)!==true)ctx.storage.set('quranCollapsed',true);ctx.storage.set('quranBar',true);ctx.storage.set('quranAutoFocus',false);ctx.storage.set('quranFocus',false);ctx.storage.set('alwaysQuranHeaderRevision',1);}if(ctx.storage.get('learningSuras',null)===null){const n=ctx.storage.get('practiceSurah',112);ctx.storage.set('learningSuras',[validSurah(n)?n:112]);}if(ctx.storage.get('quranVerseLayoutRevision',0)!==1){ctx.storage.set('quranCenterWords',false);ctx.storage.set('quranCenter',true);ctx.storage.set('quranVerseLayoutRevision',1);}if(ctx.storage.get('quranHorizontalRevision',0)!==1){ctx.storage.set('quranLineMode',true);ctx.storage.set('quranCenterWords',false);ctx.storage.set('quranHorizontalRevision',1);}if(ctx.storage.get('surahLearningRounds',null)===null)ctx.storage.set('surahLearningRounds',boundedPracticeCount(ctx));const mode=ctx.storage.get('lastPracticeMode','single'),prev=['single','review','learning'].includes(mode)?ctx.storage.get('practiceProgress',{})?.[mode]:null;if(prev&&validSurah(prev.number)&&Number.isInteger(prev.total)&&Number.isInteger(prev.done)){updatePractice({number:prev.number,total:prev.total,done:prev.done,mode,status:prev.finished?'Fertig':'Gespeichert'})};if(ctx.storage.get('quranLayoutRevision',0)!==2){ctx.storage.set('sendMode','surah');ctx.storage.set('endMode','name');ctx.storage.set('longMode','normal');ctx.storage.set('quranLineMode',true);ctx.storage.set('quranLayoutRevision',2)}if(ctx.storage.get('readSwitchFix1',false)!==true){ctx.storage.set('autoReadReply',false);ctx.storage.set('readSwitchFix1',true)}if(ctx.storage.get('reviewPriorityRevision',0)!==1){ctx.storage.set('surahPriority','review');ctx.storage.set('surahReviewRounds',2);ctx.storage.set('reviewPriorityRevision',1)}if(ctx.storage.get('quranSyncRevision',0)!==1){ctx.storage.set('reciter','alafasy-sync');ctx.storage.set('quranSyncRevision',1)}syncAutoRead(ctx);void ctx.files.writeText('data','read-switch-status.json',JSON.stringify({version:1,automatic:ctx.storage.get('autoReadReply',false)}));replyBus=typeof BroadcastChannel==='function'?new BroadcastChannel('hermes-audio-regler-read'):null;if(replyBus)replyBus.onmessage=e=>{if(e.data==='off')cancelReply()};const offPlayback=host.audio?.onPlaybackState?.(speechState);ctx.onDispose?.(()=>offPlayback?.());ctx.onDispose?.(()=>{disposed=true;cancelReply();replyBus?.close();if(practice.active)stopPractice(ctx);stopCurrentCue?.();syncAutoRead(ctx)});host.onEvent('message.start',event=>handleAcknowledgement(ctx,event));host.onEvent('message.complete',event=>handleAcknowledgement(ctx,event));ctx.register({id:'voice-sliders',area:COMPOSER_AREAS.underside,order:-90,render:()=>h(Control,{ctx})})}}
