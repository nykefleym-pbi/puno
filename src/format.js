import { PERA, peraOf } from './pera.js'

// What the screen is written in now: the money of the alkansya that shows, and the language. App.jsx sets both before it draws anything.
let pera = PERA.PHP, petsa = 'en-US', bilang = 'en-PH'
export const setLocale = (dates, numbers) => { petsa = dates; bilang = numbers }
export const setMoney = (c) => { pera = peraOf(c) }
export const money = () => pera
// For words about another alkansya than the one that shows, like a line in a list: kay(c, () => LIST.of(…))
export const kay = (c, words) => {
  const was = pera
  pera = peraOf(c)
  try { return words() } finally { pera = was }
}

export const peso = (n) => (n < 0 ? '−' : '') + pera.sign + Math.abs(n).toLocaleString(bilang, { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })
// On a coin, and under a stack of them, there is only room for a sign of one letter.
const tiny = () => (pera.sign.length > 1 ? '' : pera.sign)
export const onCoin = (n) => peso(n).replace(pera.sign, tiny)
export const onLoose = (v) => (v < 1 ? `${Math.round(v * 100)}${pera.sen}` : v < 1000 ? `${tiny()}${v}` : v < 1e6 ? `${tiny()}${v / 1000}K` : `${tiny()}1M`)
// Under a stack of coins there is only room for a short amount: ₱12.5K. The full one is in the list below it.
export const brief = (n) => (Math.round(n) < 1e4 ? onCoin(Math.round(n)) : tiny() + n.toLocaleString(bilang, { notation: 'compact', maximumFractionDigits: 1 }))
export const nameOf = (code) => new Intl.DisplayNames([petsa], { type: 'currency' }).of(code)

const at = (s) => new Date(s + 'T00:00:00Z')
const short = { month: 'short', day: 'numeric', timeZone: 'UTC' }
export const day = (s) => at(s).toLocaleDateString(petsa, { weekday: 'short', ...short })
export const fullDay = (s) => at(s).toLocaleDateString(petsa, { weekday: 'short', ...short, year: 'numeric' })
export const now = () => new Date().toTimeString().slice(0, 5) // the hour and minute on this phone
export const clock = (time) => new Date(`2027-01-02T${time}:00Z`).toLocaleTimeString(petsa, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' })
export const month = (s) => at(s + '-01').toLocaleDateString(petsa, { month: 'long', year: 'numeric', timeZone: 'UTC' })

// "1,250.50" or "₱1,250.50" to 1250.5. Anything else, or an amount outside 1 to 1,000,000 (from one cent in some currencies), gives null.
export const MOST = 1e6
export function readAmount(text) {
  const bare = text.replaceAll(pera.sign.trim(), '').replace(/\s/g, '')
  const clean = (pera.comma && /^\d+,\d{1,2}$/.test(bare) ? bare.replace(',', '.') : bare).replaceAll(',', '')
  if (!/^\d+(\.\d{1,2})?$/.test(clean)) return null
  const n = Number(clean)
  return n >= pera.least && n <= MOST ? n : null
}
