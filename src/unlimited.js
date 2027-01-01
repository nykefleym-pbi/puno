// Punô Unlimited: who has it, how it is bought, and how it comes back on a new phone.
//
// The savings record has no part in this. It stays under its own key in store.js, and nothing here reads or changes it. What is kept
// below is only the last answer of the server, so the app still opens with no signal. Changing it by hand changes one phone until the
// next time that phone is online, and gets nobody a recovery code: the purchase itself is in Supabase, where the app can only look.
import { useSyncExternalStore } from 'react'

const KEY = 'puno-unlimited', AUTH = 'puno-auth'
const GRACE = 30 * 24 * 60 * 60 * 1000 // how long the last answer counts with no signal
const env = import.meta.env

// What it costs, once, in Philippine pesos. This is only what is shown: what is charged is in supabase/functions/_shared/product.ts, and a test keeps the two equal.
export const PRICE = 149

// Without a Supabase project the app is exactly what it was before this file.
const server = () => ({ url: env.VITE_SUPABASE_URL, key: env.VITE_SUPABASE_PUBLISHABLE_KEY })
export const configured = () => !!(server().url && server().key)

// The Android app is this same page inside a frame, and says so once, in the address it came from. Google Play wants its own billing for
// anything unlocked in there, so by default the price and the checkout stay out of it. A purchase or a code from elsewhere still opens it.
export function inAndroidApp() {
  const came = /^android-app:\/\/com\.nykefleym\.puno(\/|$)/.test(document.referrer)
  try {
    if (came) sessionStorage.setItem('puno-android', '1')
    return came || sessionStorage.getItem('puno-android') === '1'
  } catch { return came }
}
export const forSale = () => configured() && (!inAndroidApp() || env.VITE_ANDROID_SALE === 'web')

// ---------- the last answer ----------
// owned, checked: what the server said, and when. bill: the open purchase, { id, status }. code: a recovery code was made on this phone.
// refunded: it was theirs and the money went back. lost: it was theirs, but this phone is now a new user and needs the code.
const NONE = { user: null, owned: false, checked: 0, bill: null, code: false, refunded: false, lost: false }
const read = () => {
  try { return { ...NONE, ...JSON.parse(localStorage.getItem(KEY)) } } catch { return NONE }
}
let last = read()
const subs = new Set()
function set(more) {
  last = { ...last, ...more }
  try { localStorage.setItem(KEY, JSON.stringify(last)) } catch { /* storage is blocked, so it is asked again next time */ }
  subs.forEach((f) => f())
}
const listen = (f) => { subs.add(f); return () => subs.delete(f) }
window.addEventListener('storage', (e) => { if (e.key === KEY) { last = read(); subs.forEach((f) => f()) } })

export const useUnlimited = () => {
  const s = useSyncExternalStore(listen, () => last)
  const fresh = Math.abs(Date.now() - s.checked) < GRACE
  return { ...s, owned: configured() && s.owned && fresh, stale: s.owned && !fresh }
}
export const forgetAnswer = () => { client = null; last = read(); subs.forEach((f) => f()) } // for tests

// ---------- the server ----------
let client = null // fetched apart from the app, so the alkansya never waits for it
const supabase = () => (client ??= import('@supabase/supabase-js').then(({ createClient }) =>
  createClient(server().url, server().key, { auth: { storageKey: AUTH, detectSessionInUrl: false } })).catch((e) => { client = null; throw e }))

const stored = () => { try { return localStorage.getItem(AUTH) } catch { return null } }
const alone = (run) => (navigator.locks ? navigator.locks.request(AUTH + '-una', run) : run()) // two tabs, one user

// The anonymous user of this phone: made the first time, the same one from then on. No email, no password.
const session = () => alone(async () => {
  const { auth } = await supabase()
  const { data, error } = await auth.getSession()
  if (data.session) return data.session
  // It is still there but could not be renewed, most likely for lack of signal. Never put a new user over it.
  if (error?.name === 'AuthRetryableFetchError' || stored()) throw error ?? new Error('offline')
  const made = await auth.signInAnonymously()
  if (made.error) throw made.error
  return made.data.session
})

async function call(name, body = {}, again = true) {
  const { access_token: token } = await session()
  const { url, key } = server()
  const response = await fetch(`${url}/functions/v1/${name}`, {
    method: 'POST', signal: AbortSignal.timeout(30000), body: JSON.stringify(body),
    headers: { apikey: key, Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
  })
  if (response.status === 401 && again) { // the user was deleted on the server
    await (await supabase()).auth.signOut({ scope: 'local' })
    return call(name, body, false)
  }
  const answer = await response.json().catch(() => ({}))
  if (!response.ok) throw Object.assign(new Error(answer.error ?? 'server'), { kind: answer.error ?? 'server' })
  return answer
}

const got = () => set({ owned: true, checked: Date.now(), bill: null, refunded: false, lost: false })

// Asks whose it is. Only a clear answer changes what is kept: with no signal, everything stays as it was.
async function look() {
  const { user } = await session()
  const db = await supabase()
  const [mine, bills] = await Promise.all([
    db.from('entitlements').select('status').eq('identifier', 'unlimited_alkansya'),
    db.from('purchases').select('id, status').in('status', ['pending', 'failed']).order('created_at', { ascending: false }).limit(1),
  ])
  if (mine.error || bills.error) throw mine.error ?? bills.error
  if (last.user !== user.id) set({ user: user.id, lost: last.lost || (last.owned && !!last.user), owned: false, bill: null, code: false })
  if (mine.data.some((e) => e.status === 'active')) return got()
  set({ owned: false, checked: Date.now(), refunded: mine.data.length > 0, bill: bills.data[0] ?? null })
  if (!last.bill) return
  const { status, owned } = await call('check-purchase', { purchase: last.bill.id })
  if (owned) got()
  else set({ bill: ['pending', 'failed'].includes(status) ? { ...last.bill, status } : null })
}
let looking = null
export const check = () => (looking ??= look().finally(() => { looking = null }))

// When the app opens, when the signal comes back, and when they return to it with a bill open.
export function watch() {
  if (!configured()) return () => {}
  const quietly = () => { check().catch(() => {}) }
  const back = () => { if (!document.hidden && last.bill) quietly() }
  quietly()
  window.addEventListener('online', quietly)
  document.addEventListener('visibilitychange', back)
  return () => { window.removeEventListener('online', quietly); document.removeEventListener('visibilitychange', back) }
}

// ---------- what they can do ----------
export const leave = { to: (url) => location.assign(url) } // apart, so a test can stand in for it

// To the gateway's own page. True when there is nothing to pay because it is theirs already.
export async function buy() {
  const { state, purchase, url } = await call('create-purchase')
  if (state === 'owned') { got(); return true }
  set({ bill: { id: purchase, status: 'pending' } })
  leave.to(url)
  return false
}

export async function cancel() {
  const { status, owned } = await call('check-purchase', { purchase: last.bill.id, cancel: true })
  if (owned) got()
  else set({ bill: ['pending', 'failed'].includes(status) ? { ...last.bill, status } : null })
}

export async function makeCode() {
  const { code } = await call('recovery', { action: 'issue' })
  set({ code: true })
  return code
}

// 'ok', 'wrong' or 'refunded'
export async function redeem(code) {
  const { result } = await call('recovery', { action: 'redeem', code })
  if (result === 'ok') got()
  return result
}
