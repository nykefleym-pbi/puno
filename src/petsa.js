// The dates of a schedule. Apart from money.js, because the words need them too, and money.js needs the words.
const DAY = 864e5
const parts = (s) => s.split('-').map(Number)
const utc = (s) => { const [y, m, d] = parts(s); return Date.UTC(y, m - 1, d) }
const iso = (t) => new Date(t).toISOString().slice(0, 10)
const lastDay = (y, m) => new Date(Date.UTC(y, m + 1, 0)).getUTCDate()

export const toISO = (d) => iso(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
export const addDays = (s, n) => iso(utc(s) + n * DAY)

export const COUNT = { daily: 365, weekly: 52, biweekly: 26, semi: 24, monthly: 12 }
const DAYS = { daily: 1, weekly: 7, biweekly: 14 }

// The k-th due date of a schedule, counting from 0. It has no end, so moved dates can run past the last one.
export function dateAt(freq, start, k) {
  if (DAYS[freq]) return addDays(start, DAYS[freq] * k)
  const [y, m, d] = parts(start)
  const half = (d <= 15 ? 0 : 1) + k
  const months = m - 1 + (freq === 'semi' ? Math.floor(half / 2) : k)
  const yy = y + Math.floor(months / 12)
  const mm = months % 12
  const end = lastDay(yy, mm)
  const day = freq === 'semi' ? (half % 2 ? end : 15) : Math.min(d, end)
  return iso(Date.UTC(yy, mm, day))
}

export const dueOf = (c, circle) => (circle.slot === null ? null : dateAt(c.freq, c.start, circle.slot))
