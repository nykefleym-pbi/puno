// The loose money: what every dagdag looks like at the bottom of the alkansya, always worth exactly what is there.
import { signed } from './money.js'
import { PERA, peraOf } from './pera.js'

// Coins up to ₱10, bills from ₱20, or from the smallest bill of another currency. Past the biggest one a bill stands for a bundle.
const ALL = [1e9, 5e8, 1e8, 5e7, 1e7, 5e6, 1e6, 5e5, 1e5, 5e4, 2e4, 1e4, 5000, 1000, 500, 100, 50, 20, 10, 5, 1]
const SIZES = new Map(Object.values(PERA).map((p) => [p, ALL.filter((v) => v <= p.most && v >= p.least && !p.none.includes(v) && (v !== 2e4 || p.step === 1000)).map((v) => v * 100)])) // in centavos
const up = (WORTH, paper) => [...WORTH.filter((v) => v >= paper).reverse(), ...WORTH.filter((v) => v < paper && (v > 100 || paper < 2000))] // small ones become a bill if they can, or else a bigger coin
export const BUNTON = 8 // how many lie side by side; with more than that, small ones are changed

// The same id always breaks an amount the same way, so the heap looks the same every time the app opens.
const luck = (seed) => () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647 }

const fewest = (WORTH, left) => {
  const out = []
  for (const v of WORTH) for (; left >= v; left -= v) out.push(v)
  return left ? [...out, left] : out
}
function handful(WORTH, amount, id) {
  const next = luck(id * 7919 + 17)
  const money = fewest(WORTH, amount)
  const want = 4 + Math.floor(next() * 4)
  for (let tries = 0; money.length < want && tries < 12; tries++) {
    const i = Math.floor(next() * money.length)
    const smaller = WORTH.find((v) => v < money[i])
    if (!smaller || money[i] / smaller > 5) continue
    money.splice(i, 1, ...fewest(WORTH, money[i] - smaller), smaller)
  }
  return money.map((v) => [next(), v]).sort((a, b) => a[0] - b[0]).map(([, v]) => v)
}
// As many of the smaller ones as can make exactly `sum` together.
function group(heap, sum) {
  const small = heap.filter((p) => p.cents < sum)
  if (small.reduce((a, p) => a + p.cents, 0) < sum) return
  const best = new Map([[0, []]])
  for (const p of small) for (const [had, some] of [...best]) {
    const now = had + p.cents
    if (now <= sum && !(best.get(now)?.length > some.length)) best.set(now, [...some, p])
  }
  return best.get(sum)
}
const swap = (heap, sizes) => { for (const to of sizes) { const from = group(heap, to); if (from) return { to, from } } }

// Taking out: the pieces that fit, the biggest first, and only then is one broken and its change put back.
const take = (heap, owed) => {
  const out = heap.toSorted((a, b) => b.cents - a.cents).filter((p) => p.cents <= owed && (owed -= p.cents, true))
  if (owed > 0) out.push(...heap.filter((p) => !out.includes(p)).sort((a, b) => a.cents - b.cents).slice(0, 1))
  return out
}

// Each piece: what it is worth, `at`, its place in the heap, and `from`, the small ones it was changed for.
export function barya(c) {
  let heap = []
  const worth = SIZES.get(peraOf(c)), sizes = up(worth, peraOf(c).paper * 100)
  for (const e of c.entries) {
    if (e.type === 'drop') continue
    let owed = -Math.round(signed(e) * 100), k = 0
    const free = () => { let i = 0; while (heap.some((p) => p.at === i)) i++; return i }
    const put = (cents, at, from) => heap.push({ id: `${e.id}.${k++}`, v: cents / 100, cents, at, from })
    if (owed > 0) {
      const out = take(heap, owed)
      heap = heap.filter((p) => !out.includes(p))
      for (const p of out) owed -= p.cents
    }
    if (owed < 0) for (const v of e.type === 'out' ? fewest(worth, -owed) : handful(worth, -owed, e.id)) put(v, free())
    while (heap.length > BUNTON) {
      const found = swap(heap, sizes)
      if (!found) break
      heap = heap.filter((p) => !found.from.includes(p))
      put(found.to, Math.min(...found.from.map((p) => p.at)), found.from)
    }
    for (const p of heap) if (p.at >= heap.length) p.at = free() // nothing hangs in the air over an empty place
  }
  return heap
}

// Where each one lies, in widths of one: a heap that is highest in the middle, each on the ones below it.
const RISE = .56, MIDDLE = 4.1
const SPOTS = []
for (let row = 0; row < 5; row++) for (let i = 0; i < BUNTON - row; i++) SPOTS.push([i + row / 2 + .5, row])
SPOTS.sort((a, b) => (a[1] * 9 + Math.abs(a[0] - MIDDLE)) - (b[1] * 9 + Math.abs(b[0] - MIDDLE)))
export function lugar(at) {
  const [x, row] = SPOTS[Math.min(at, SPOTS.length - 1)]
  const next = luck(at * 104729 + 5)
  next()
  return { x: x - .5 + (next() - .5) * .22, up: row * RISE, turn: Math.round((next() - .5) * 56), face: 1 + Math.floor(next() * 4) }
}
export const taas = (heap) => heap.reduce((high, p) => Math.max(high, 1 + lugar(p.at).up), 0)
