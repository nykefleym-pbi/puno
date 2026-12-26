export const peso = (n) => (n < 0 ? '−' : '') + '₱' + Math.abs(n).toLocaleString('en-PH', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })

const at = (s) => new Date(s + 'T00:00:00Z')
const short = { month: 'short', day: 'numeric', timeZone: 'UTC' }
export const day = (s) => at(s).toLocaleDateString('en-US', { weekday: 'short', ...short })
export const fullDay = (s) => at(s).toLocaleDateString('en-US', { weekday: 'short', ...short, year: 'numeric' })

export const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`

export const UNIT = { daily: 'Day', weekly: 'Week', biweekly: 'Payday', semi: 'Payday', monthly: 'Month' }
export const unitOf = (c) => ({ board: 'Number', bill: 'Piece' }[c.kind] ?? UNIT[c.freq])
export const HOW_OFTEN = { daily: 'every day', weekly: 'every week', biweekly: 'every two weeks', semi: 'on the 15th and month-end', monthly: 'every month' }

// "1,250.50" or "₱1,250.50" to 1250.5. Anything else, or an amount outside 1 to 1,000,000, gives null.
export function readAmount(text) {
  const clean = text.replace(/[₱,\s]/g, '')
  if (!/^\d+(\.\d{1,2})?$/.test(clean)) return null
  const n = Number(clean)
  return n >= 1 && n <= 1e6 ? n : null
}
