// The money rules. No screens here: every function takes a challenge and returns a new one.
// A circle counts as filled when a "drop" entry points at its number, so entries are the only record of money.
// A drop that was taken out again becomes an "extra" that remembers its number in `was`.
import { MONEY } from './words.js'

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

const sum = (amounts) => Math.round(amounts.reduce((a, b) => a + b * 100, 0)) / 100

// The calendar covers whole months, from the first day up to the day before that same date comes round again.
export const mayPetsa = (kind) => ['same', 'growing', 'dates'].includes(kind) // each hulog has its own date
const daysIn = (start, months) => (utc(dateAt('monthly', start, months)) - utc(start)) / DAY

// order: small first, big first, or mix. A mix deals every step out once, in the order of the luck numbers.
// months: how long a calendar runs. goal: what a bottle is for. A bottle has no circles, so all of its money lies loose.
export function makeChallenge({ name, kind, freq, amount, order = 'small', luck, start, months, goal }, id = Date.now()) {
  if (kind === 'bottle') return { id, name, kind, freq, amount: null, order, start, goal, status: 'active', circles: [], entries: [] }
  const dated = mayPetsa(kind)
  const count = kind === 'dates' ? daysIn(start, months) : dated ? COUNT[freq] : 100
  const steps = Array.from({ length: count }, (_, i) => (order === 'big' ? count - i : i + 1))
  if (order === 'mix') steps.sort((a, b) => luck[a - 1] - luck[b - 1])
  const circles = Array.from({ length: count }, (_, i) => ({
    n: i + 1,
    amount: { same: amount, bill: amount, dates: amount, board: i + 1, growing: sum([amount * steps[i]]) }[kind],
    slot: dated ? i : null,
  }))
  return {
    id, name, kind, freq, amount: kind === 'board' ? null : amount, order, start,
    goal: sum(circles.map((c) => c.amount)), status: 'active', circles, entries: [],
  }
}

export const signed = (e) => (e.type === 'out' ? -e.amount : e.amount)
export const total = (c) => sum(c.entries.map(signed))
export const filled = (c) => new Set(c.entries.filter((e) => e.type === 'drop').map((e) => e.n))
export const everFilled = (c) => new Set(c.entries.map((e) => e.n ?? e.was).filter(Boolean)) // also what was taken out later
// How many times money went in: a bottle has no numbers, so there every handful of coins counts.
export const hulogCount = (c) => (c.kind === 'bottle' ? c.entries.filter((e) => e.type === 'extra').length : everFilled(c).size)
export const nahulog = (c) => (c.kind === 'bottle' ? hulogCount(c) : filled(c).size)
export const dueOf = (c, circle) => (circle.slot === null ? null : dateAt(c.freq, c.start, circle.slot))
const walangPetsa = (c) => (c.circles[0]?.slot ?? null) === null
export const endDate = (c) => (walangPetsa(c) ? null : dateAt(c.freq, c.start, Math.max(...c.circles.map((x) => x.slot))))

// Once the jar has been full it stays full, so spending the money afterwards doesn't undo the win.
export function peak(c) {
  let run = 0, top = 0
  for (const e of c.entries) top = Math.max(top, run = sum([run, signed(e)]))
  return top
}
export const isFull = (c) => peak(c) >= c.goal

const inOrder = (circles) => [...circles].sort((a, b) => a.slot - b.slot || a.n - b.n)
const openCircles = (c) => {
  const done = filled(c)
  return inOrder(c.circles.filter((x) => !done.has(x.n)))
}
export const openCount = (c) => openCircles(c).length
export const missed = (c, today) => openCircles(c).filter((x) => x.slot !== null && dueOf(c, x) < today)

// Drops in a row with none left open. A late one counts once it is in, so catching up mends the row.
// Where nothing has a date, nothing can be skipped, and every drop counts.
export function streak(c, today) {
  const done = filled(c)
  const line = inOrder(c.circles)
  if (walangPetsa(c)) return c.kind === 'bottle' ? hulogCount(c) : done.size
  const open = line.findIndex((x) => !done.has(x.n) && dueOf(c, x) >= today)
  const past = open < 0 ? line : line.slice(0, open)
  return past.length - 1 - past.findLastIndex((x) => !done.has(x.n))
}
export function longest(c) {
  const done = everFilled(c)
  if (walangPetsa(c)) return hulogCount(c)
  let run = 0, best = 0
  for (const x of inOrder(c.circles)) best = Math.max(best, run = done.has(x.n) ? run + 1 : 0)
  return best
}

// The circle the main button fills: due today or next, then whatever is still open from before.
export function target(c, today) {
  if (c.kind === 'board') return null
  const open = openCircles(c)
  return open.find((x) => x.slot === null || dueOf(c, x) >= today) ?? open[0] ?? null
}

const nextId = (c) => Math.max(0, ...c.entries.map((e) => e.id)) + 1
const withEntry = (c, e) => ({ ...c, entries: [...c.entries, { id: nextId(c), ...e }] })

// Money taken out comes from the loose coins first. When those run short, the newest drops go too:
// their numbers open again, and whatever is left of the last one lies loose.
export const loose = (c) => sum([total(c), ...c.entries.filter((e) => e.type === 'drop').map((e) => -e.amount)])
export function settle(c) {
  let short = -loose(c)
  if (short <= 0) return c
  const entries = c.entries.toReversed().map((e) => {
    if (short <= 0 || e.type !== 'drop') return e
    short = sum([short, -e.amount])
    return { ...e, type: 'extra', n: null, was: e.n }
  })
  return { ...c, entries: entries.reverse() }
}

// time is the hour and minute on the phone; records from before Dec 28, 2026 have only a date
export function fill(c, n, date, time) {
  const circle = c.circles.find((x) => x.n === n)
  if (!circle || filled(c).has(n)) return c
  return withEntry(c, { date, ...(time && { time }), type: 'drop', amount: circle.amount, n })
}
export function addMoney(c, type, amount, date, note, time) {
  if (type === 'out' && amount > total(c)) throw new Error(MONEY.tooMuch(total(c)))
  return settle(withEntry(c, { date, ...(time && { time }), type, amount, n: null, ...(note && { note }) }))
}

// Puts a record right, or takes it off the list when there is no `more`. Once an amount is different, the whole record runs again
// from the start, so each number is filled or open as if it had been that way all along.
export function amend(c, id, more) {
  const old = c.entries.find((e) => e.id === id)
  const entries = c.entries.flatMap((e) => (e !== old ? [e] : more ? [{ ...e, ...more }] : []))
  if (more && (more.amount ?? old.amount) === old.amount) return { ...c, entries }
  if (total({ entries }) < 0) throw new Error(MONEY.spent)
  return entries.reduce((x, { was, ...e }) => {
    const n = e.n ?? was
    if (n) Object.assign(e, filled(x).has(n) ? { type: 'extra', n: null, was: n } : { type: 'drop', n })
    return settle({ ...x, entries: [...x.entries, e] })
  }, { ...c, entries: [] })
}

// Oldest missed circle goes to the next due date and the rest line up behind it. Nothing moves earlier.
export function moveDates(c, today) {
  const done = filled(c), taken = new Set(c.kind === 'dates' ? c.circles.filter((x) => done.has(x.n)).map((x) => x.slot) : []) // on a calendar two bills cannot lie on one date
  if (!missed(c, today).length) return c
  let next = 0
  while (dateAt(c.freq, c.start, next) < today) next++
  const slots = new Map()
  for (const x of openCircles(c)) {
    let slot = Math.max(x.slot, next)
    while (taken.has(slot)) slot++
    slots.set(x.n, slot)
    next = slot + 1
  }
  return { ...c, circles: c.circles.map((x) => (slots.has(x.n) ? { ...x, slot: slots.get(x.n) } : x)) }
}
