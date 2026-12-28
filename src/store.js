// The record lives in this browser only. Anything read back, from storage or a backup file, is checked first.
import { settle, total } from './money.js'
import { WARN } from './words.js'

const KEY = 'puno'
export const EMPTY = { app: 'puno', v: 1, active: null, past: [], settings: { time: '20:00', lastBackup: null, tipsDone: false } }

const isDate = (s) => typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s) && !Number.isNaN(Date.parse(s))
const isMoney = (n) => typeof n === 'number' && Number.isFinite(n) && n > 0
const FREQS = { same: ['daily', 'weekly', 'biweekly', 'semi', 'monthly'], growing: ['daily', 'weekly', 'biweekly', 'semi', 'monthly'], board: ['daily', 'weekly'], bill: ['weekly'] }

function isChallenge(c) {
  if (!c || typeof c.name !== 'string' || !FREQS[c.kind]?.includes(c.freq) || !isDate(c.start) || !isMoney(c.goal)) return false
  if (!Number.isFinite(c.id) || !['active', 'stopped', 'finished'].includes(c.status)) return false
  if (!Array.isArray(c.circles) || !c.circles.length || !Array.isArray(c.entries)) return false
  const dated = c.kind === 'same' || c.kind === 'growing'
  const slotOk = (s) => (dated ? Number.isInteger(s) && s >= 0 && s < 5000 : s === null)
  const numbers = new Set(c.circles.map((x) => x?.n))
  const drops = c.entries.filter((e) => e?.type === 'drop').map((e) => e.n)
  return (
    c.circles.every((x) => x && Number.isInteger(x.n) && isMoney(x.amount) && slotOk(x.slot)) &&
    numbers.size === c.circles.length &&
    c.entries.every((e) => e && Number.isInteger(e.id) && isDate(e.date) && isMoney(e.amount) && ['drop', 'extra', 'out'].includes(e.type) && ['undefined', 'string'].includes(typeof e.note) && (e.was === undefined || numbers.has(e.was))) &&
    new Set(c.entries.map((e) => e.id)).size === c.entries.length &&
    new Set(drops).size === drops.length && drops.every((n) => numbers.has(n)) &&
    total(c) >= 0
  )
}

export function parse(text) {
  let s
  try { s = JSON.parse(text) } catch { s = null }
  const ok = s?.app === 'puno' && s.v === 1 && Array.isArray(s.past) && s.past.every(isChallenge) &&
    (s.active === null || isChallenge(s.active))
  if (!ok) throw new Error(WARN.badFileText)
  // records from before Dec 28, 2026 kept every number filled after money was taken out
  return { ...EMPTY, active: s.active && settle(s.active), past: s.past.map(settle), settings: { ...EMPTY.settings, ...s.settings } }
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

// Moves between the current challenge and the earlier ones.
export const start = (s, c) => ({ ...s, active: c })
export const shelve = (s, status) => ({ ...s, active: null, past: [{ ...s.active, status }, ...s.past] })
export const resume = (s, id) => {
  const c = s.past.find((x) => x.id === id)
  return s.active || !c ? s : { ...s, active: { ...c, status: 'active' }, past: s.past.filter((x) => x.id !== id) }
}
export const forget = (s, id) => (s.active?.id === id ? { ...s, active: null } : { ...s, past: s.past.filter((x) => x.id !== id) })

export function download(name, type, text) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([text], { type }))
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 60000)
}
