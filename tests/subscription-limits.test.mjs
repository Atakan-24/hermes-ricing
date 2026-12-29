import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import { test } from 'node:test'

const atoms = { connectionId: 'arch', focusedSessionOwner: { connectionId: 'arch', profile: 'remote' }, gateway: 'open' }
let locale, queries, payload, reads, data, render
const files = { readText: async (_, name) => {
  reads.push(name)
  return name === 'subscription-limits.json' && payload ? { ok: true, text: JSON.stringify(payload) } : { ok: false }
} }
const create = (type, props, ...children) => ({type, props, children})
const route = { connectionId: 'local', targetProfile: 'default', mode: 'local', profile: 'default' }
let requests
const sdk = { COMPOSER_AREAS: { underside: 'dock' }, gatewayActivationEpoch: () => 1,
  host: { state: Object.fromEntries(Object.keys(atoms).map(k => [k, k])), profileRoutes: async () => [route],
    requestProfile: async (r, method) => {
      requests.push([r.connectionId, method]);
      return { providers:[{slug:'openai-codex',usage:{windows:[windowFor('Weekly',25)]}}] };
    } },
  Popover: 'popover', PopoverContent: 'popover-content', PopoverTrigger: 'popover-trigger',
  useValue: k => atoms[k], useI18n: () => ({ locale }), useQuery: q => {
    const key = q.queryKey[1]
    queries.set(key,q)
    return data.get(key) ?? { isPending: true }
  },
}
globalThis.quotaSdk = sdk
globalThis.quotaReact = { createElement: create, useEffect: () => {}, useState: v => [v, () => {}] }
const hooks = registerHooks({resolve(s,c,next) {
  if (s === '@hermes/plugin-sdk') return {shortCircuit:true,url:`data:text/javascript,export const {${Object.keys(sdk).join(',')}}=globalThis.quotaSdk`}
  if (s === 'react') return {shortCircuit:true,url:'data:text/javascript,export const {createElement,useEffect,useState}=globalThis.quotaReact'}
  return next(s,c)
}})
const {default: plugin} = await import('../plugins/abo-leiste/plugin.js')
hooks.deregister()
plugin.register({files,register: entry => {render=entry.render}})

const nodes = value => Array.isArray(value) ? value.flatMap(nodes) : !value || typeof value !== 'object' ? [] :
  typeof value.type === 'function' ? nodes(value.type(value.props)) : [value,...value.children.flatMap(nodes)]
const text = ns => ns.flatMap(n=>n.children.filter(x=>typeof x==='string')).join(' ')
const now = () => new Date().toISOString()
const windowFor = (label, used_percent, ms=3600000) => ({ label, used_percent, resets_at:new Date(Date.now()+ms).toISOString(), scope:'account' })
const meters = ns => Object.fromEntries(ns.filter(n => n.props?.role === 'meter').map(n => [n.props['aria-label'],n.props['aria-valuenow']]))
const loggedOut = {status:'login_required'}
const snapshot = (windows, date=now()) => ({status:'ok',fetched_at:date,windows})
const file = providers => ({version:1,profile:'default',checked_at:now(),providers})
async function redraw() {
  nodes(render())
  for (const [key,q] of queries) if(q.enabled!==false && !data.has(key)) {
    try {data.set(key,{data:await q.queryFn(),dataUpdatedAt:Date.now()})} catch {data.set(key,{isError:true})}
  }
  return nodes(render())
}
function setup({source='arch',lang='de',quota=null}={}) {
  atoms.connectionId=source;atoms.focusedSessionOwner={connectionId:source,profile:source==='local'?'default':'remote'}
  locale=lang;payload=quota;queries=new Map();data=new Map();reads=[];requests=[]
}

test('remote chat shows validated device quotas and never reads local usage details',async()=>{
  setup({quota:file({'openai-codex':snapshot([windowFor('Session',28),windowFor('Weekly',4),windowFor('Weekly',99)]),
    'claude-subscription-directsdk-experimental':snapshot([windowFor('Current session',66,-1000),windowFor('Current week',19)])})})
  const view=await redraw()
  assert.match(text(view),/Abo-Limits dieses Geräts/)
  assert.deepEqual(meters(view),{'Codex · Sitzung':72,'Codex · Woche':96,'Claude · Woche':81})
  assert.deepEqual(reads,['subscription-limits.json'])
  assert.deepEqual(requests,[])
  assert.ok(!view.some(n=>n.props?.['aria-label']==='Codex: Verbrauch anzeigen'))
})

test('English login state, stale quotas and foreign profile are not percentages',async()=>{
  const stale=new Date(Date.now()-3600000).toISOString()
  setup({lang:'en',quota:file({'openai-codex':snapshot([windowFor('Weekly',4)],stale),
    'claude-subscription-directsdk-experimental':loggedOut})})
  let view=await redraw();assert.match(text(view),/Not signed in/);assert.deepEqual(meters(view),{})
  setup({quota:{...file({'openai-codex':snapshot([windowFor('Weekly',4)])}),profile:'other'}})
  view=await redraw();assert.deepEqual(meters(view),{});assert.deepEqual(requests,[])
})

test('without the optional cache, local default chat keeps its gateway fallback',async()=>{
  setup({source:'local'})
  const view=await redraw()
  assert.deepEqual(meters(view),{'Codex · Woche':75})
  assert.deepEqual(requests,[['local','model.options']])
  assert.ok(view.some(n=>n.props?.['aria-label']==='Codex: Verbrauch anzeigen'))
})
