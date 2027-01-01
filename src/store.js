// The record lives in this browser only. Anything read back, from storage or a backup file, is checked first.
import { mayPetsa, settle, total } from './money.js'
import { WARN, isWika } from './wika.js'
import { isPera } from './pera.js'

const KEY = 'puno'
export const EMPTY = { app: 'puno', v: 1, active: null, past: [], settings: { time: '20:00', lastBackup: null, tipsDone: false } }

const isDate = (s) => typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s) && !Number.isNaN(Date.parse(s))
const isTime = (s) => s === undefined || (typeof s === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(s))
const isMoney = (n) => typeof n === 'number' && Number.isFinite(n) && n > 0
const FREQS = { same: ['daily', 'weekly', 'biweekly', 'semi', 'monthly'], growing: ['daily', 'weekly', 'biweekly', 'semi', 'monthly'], board: ['daily', 'weekly'], bill: ['weekly'], dates: ['daily'], bottle: ['weekly'] }

function isChallenge(c) {
  if (!c || typeof c.name !== 'string' || !FREQS[c.kind]?.includes(c.freq) || !isDate(c.start) || !isMoney(c.goal)) return false
  if (!Number.isFinite(c.id) || !['active', 'stopped', 'finished'].includes(c.status)) return false
  if (!Array.isArray(c.circles) || !c.circles.length !== (c.kind === 'bottle') || !Array.isArray(c.entries) || !isTime(c.paalala)) return false
  if (c.pera !== undefined && !isPera(c.pera)) return false
  const dated = mayPetsa(c.kind)
  const slotOk = (s) => (dated ? Number.isInteger(s) && s >= 0 && s < 5000 : s === null)
  const numbers = new Set(c.circles.map((x) => x?.n))
  const drops = c.entries.filter((e) => e?.type === 'drop').map((e) => e.n)
  return (
    c.circles.every((x) => x && Number.isInteger(x.n) && isMoney(x.amount) && slotOk(x.slot)) &&
    numbers.size === c.circles.length &&
    c.entries.every((e) => e && Number.isInteger(e.id) && isDate(e.date) && isTime(e.time) && isMoney(e.amount) && ['drop', 'extra', 'out'].includes(e.type) && ['undefined', 'string'].includes(typeof e.note) && (e.was === undefined || numbers.has(e.was))) &&
    new Set(c.entries.map((e) => e.id)).size === c.entries.length &&
    new Set(drops).size === drops.length && drops.every((n) => numbers.has(n)) &&
    total(c) >= 0
  )
}

// The language (wika) and the currency for new alkansyas (pera) are there once they are picked. Without them it is Tagalog and the peso.
const known = ({ wika, pera, ...rest }) => ({ ...rest, ...(isWika(wika) && { wika }), ...(isPera(pera) && { pera }) })

export function parse(text) {
  let s
  try { s = JSON.parse(text) } catch { s = null }
  const ok = s?.app === 'puno' && s.v === 1 && Array.isArray(s.past) && s.past.every(isChallenge) &&
    (s.active === null || isChallenge(s.active))
  if (!ok) throw new Error(WARN.badFileText)
  // records from before Dec 28, 2026 kept every number filled after money was taken out
  return front({ ...EMPTY, active: s.active && settle(s.active), past: s.past.map(settle), settings: known({ ...EMPTY.settings, ...s.settings }) })
}

export function load() {
  let text = null
  try {
    text = localStorage.getItem(KEY)
    return text ? parse(text) : EMPTY
  } catch {
    // Never throw away a record that can't be read: keep a copy before starting fresh.
    try { if (text) localStorage.setItem(KEY + '-unreadable', text) } catch { /* storage is blocked */ }
    return EMPTY
  }
}

export function save(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); return true } catch { return false }
}

// Up to three alkansyas run at once, or any number with Punô Unlimited (unlimited.js). The one on the screen is `active`; the others wait in `past` with the status "active",
// so an older version of the app can still open a record that has several.
export const MAX = 3
export const everyone = (s) => [s.active, ...s.past].filter(Boolean)
export const running = (s) => everyone(s).filter((c) => c.status === 'active').sort((a, b) => a.id - b.id)
const front = (s) => { // while one is running, one is on the screen
  const [c] = s.active ? [] : running(s)
  return c ? { ...s, active: c, past: s.past.filter((x) => x !== c) } : s
}
export const start = (s, c) => ({ ...s, active: c, past: s.active ? [s.active, ...s.past] : s.past })
export const shelve = (s, status) => front({ ...s, active: null, past: [{ ...s.active, status }, ...s.past] })
// Brings one to the screen: another that is running, or a stopped one if there is room for it.
export const resume = (s, id, max = MAX) => {
  const c = s.past.find((x) => x.id === id)
  return !c || (c.status !== 'active' && running(s).length >= max) ? s : start({ ...s, past: s.past.filter((x) => x !== c) }, { ...c, status: 'active' })
}
export const forget = (s, id) => ({ ...s, past: s.past.filter((x) => x.id !== id) })

// The app moved to its own address on Dec 28, 2026, and a browser keeps a separate record for every address. So the old address
// sends people on with their record behind the #, which stays in the phone. Here it is added to what the new address has.
export const LUMA = 'puno-zeta.vercel.app', BAGO = 'https://puno-iponchallenge.vercel.app'
export const dala = (text) => `${BAGO}/#dala=${encodeURIComponent(text ?? '')}`
export function salubong(hash, mine) {
  try {
    const theirs = parse(decodeURIComponent(hash.replace('#dala=', '')))
    const have = new Set(everyone(mine).map((c) => c.id))
    return have.size ? front({ ...mine, past: [...mine.past, ...everyone(theirs).filter((c) => !have.has(c.id))] }) : theirs
  } catch { return mine }
}

// Saves a file where they choose. Gives true once it is saved, false when they change their mind, and null when the browser cannot tell.
export async function keep(name, type, text) {
  const changedMind = (e) => e.name === 'AbortError'
  if (window.showSaveFilePicker) {
    try {
      const file = await (await showSaveFilePicker({ suggestedName: name, types: [{ accept: { [type]: [name.slice(name.lastIndexOf('.'))] } }] })).createWritable()
      await file.write(text)
      await file.close()
      return true
    } catch (e) { if (changedMind(e)) return false }
  }
  const files = [new File([text], name, { type })]
  if (navigator.canShare?.({ files })) {
    try { await navigator.share({ files }); return true } catch (e) { if (changedMind(e)) return false }
  }
  download(name, type, text)
  return null
}

export function download(name, type, text) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([text], { type }))
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 60000)
}
