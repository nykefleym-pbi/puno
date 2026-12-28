export const peso = (n) => (n < 0 ? '−' : '') + '₱' + Math.abs(n).toLocaleString('en-PH', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })
// Under a stack of coins there is only room for a short amount: ₱12.5K. The full one is in the list below it.
export const brief = (n) => (Math.round(n) < 1e4 ? peso(Math.round(n)) : '₱' + n.toLocaleString('en-PH', { notation: 'compact', maximumFractionDigits: 1 }))

const at = (s) => new Date(s + 'T00:00:00Z')
const short = { month: 'short', day: 'numeric', timeZone: 'UTC' }
export const day = (s) => at(s).toLocaleDateString('en-US', { weekday: 'short', ...short })
export const fullDay = (s) => at(s).toLocaleDateString('en-US', { weekday: 'short', ...short, year: 'numeric' })
export const now = () => new Date().toTimeString().slice(0, 5) // the hour and minute on this phone
export const clock = (time) => new Date(`2027-01-02T${time}:00Z`).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' })
export const month = (s) => at(s + '-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })

// "1,250.50" or "₱1,250.50" to 1250.5. Anything else, or an amount outside 1 to 1,000,000, gives null.
export function readAmount(text) {
  const clean = text.replace(/[₱,\s]/g, '')
  if (!/^\d+(\.\d{1,2})?$/.test(clean)) return null
  const n = Number(clean)
  return n >= 1 && n <= 1e6 ? n : null
}
