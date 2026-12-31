import { PERA, peraOf } from './pera.js'

// What the screen is written in now: the money of the alkansya that shows, and the language. App.jsx sets both before it draws anything.
let pera = PERA.PHP, petsa = 'en-US', bilang = 'en-PH', pakaliwa = false
// rtl: a language that is read from right to left. An amount in it is still read from left to right, so it is wrapped to stay in one piece.
export const setLocale = (dates, numbers, rtl = false) => { petsa = dates; bilang = numbers; pakaliwa = rtl }
export const setMoney = (c) => { pera = peraOf(c) }
export const money = () => pera
// For words about another alkansya than the one that shows, like a line in a list: kay(c, () => LIST.of(…))
export const kay = (c, words) => {
  const was = pera
  pera = peraOf(c)
  try { return words() } finally { pera = was }
}

export const digits = (n) => Math.abs(n).toLocaleString(bilang, { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })
const signed = (text, less) => { const a = (less ? '−' : '') + (pera.after ? `${text}\u00a0${pera.sign}` : pera.sign + text); return pakaliwa ? `\u2066${a}\u2069` : a }
export const peso = (n) => signed(digits(n), n < 0)
export const ikli = (n) => (n < 1000 ? n : short(n)) // on a small place, without a sign
const short = (n) => n.toLocaleString('en', { notation: 'compact', maximumFractionDigits: 1 }) // 12.5K, 3M, 1B
// The name of a badge: the whole amount while it is not too long.
export const pangalanNg = (n) => (n < 1e6 ? peso(n) : signed(short(n)))
// On a coin, and under a stack of them, there is only room for a sign of one letter, and for a short amount: ₱12.5K. The full one is in the list below it.
const tiny = () => (pera.sign.length > 1 ? '' : pera.sign)
export const onCoin = (n) => tiny() + (n < 1e4 ? digits(n) : short(n))
export const onLoose = (v) => (v < 1 ? `${Math.round(v * 100)}${pera.sen}` : tiny() + (v < 1000 ? v : short(v)))
export const brief = (n) => onCoin(Math.round(n))
// All the bills of a currency leave the sign out when it does not fit on the longest one.
export const onBill = (n) => (peso(pera.bills.at(-1)).length > (pakaliwa ? 10 : 8) ? digits(n) : peso(n))
export const nameOf = (code) => new Intl.DisplayNames([petsa], { type: 'currency' }).of(code)

const at = (s) => new Date(s + 'T00:00:00Z')
const maikli = { month: 'short', day: 'numeric', timeZone: 'UTC' }
export const day = (s) => at(s).toLocaleDateString(petsa, { weekday: 'short', ...maikli })
export const fullDay = (s) => at(s).toLocaleDateString(petsa, { weekday: 'short', ...maikli, year: 'numeric' })
export const now = () => new Date().toTimeString().slice(0, 5) // the hour and minute on this phone
export const clock = (time) => new Date(`2027-01-02T${time}:00Z`).toLocaleTimeString(petsa, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' })
export const buwan = (s) => at(s + '-01').toLocaleDateString(petsa, { month: 'short', timeZone: 'UTC' })
export const month = (s) => at(s + '-01').toLocaleDateString(petsa, { month: 'long', year: 'numeric', timeZone: 'UTC' })

// "1,250.50" or "₱1,250.50" to 1250.5, however the language on the screen writes it: "1.250,50", "1 250,50" or "١٢٥٠٫٥٠".
// Anything else, or an amount that is too small or too big for the currency, gives null.
const comma = () => pera.comma || (1.5).toLocaleString(bilang).includes(',')
export function readAmount(text) {
  const bare = text.normalize('NFKC').replaceAll(pera.sign.trim(), '')
    .replace(/[٠-٩۰-۹]/g, (d) => d.charCodeAt(0) & 15).replaceAll('٫', '.')
    .replace(/[\s٬'’\u061c\u200e\u200f\u2066-\u2069]/g, '')
  let clean = bare.replaceAll(',', '')
  if (comma()) {
    const [, whole, , rest] = bare.match(/^(\d{1,3}([.,])\d{3}(?:\2\d{3})*)(?:(?!\2)[.,](\d{1,2}))?$/) ?? []
    if (whole) clean = whole.replace(/\D/g, '') + (rest ? `.${rest}` : '')
    else if (/^\d+,\d{1,2}$/.test(bare)) clean = bare.replace(',', '.')
  }
  if (!/^\d+(\.\d{1,2})?$/.test(clean)) return null
  const n = Number(clean)
  return n >= pera.least && n <= pera.most && !(pera.whole && n % 1) ? n : null
}
