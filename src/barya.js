// The loose coins: what every dagdag looks like at the bottom of the alkansya, always worth exactly what is there.
import { signed } from './money.js'

const COINS = [1e6, 5e5, 1e5, 5e4, 1e4, 5000, 1000, 500, 100, 50, 20, 10, 5, 1].map((v) => v * 100) // in centavos
const MOST = 20 // more than this, and they are changed for bigger ones

// The same id always breaks an amount the same way, so the heap looks the same every time the app opens.
const luck = (seed) => () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647 }

const fewest = (left) => {
  const out = []
  for (const v of COINS) for (; left >= v; left -= v) out.push(v)
  return left ? [...out, left] : out
}
function handful(amount, id) {
  const next = luck(id * 7919 + 17)
  const coins = fewest(amount)
  const want = 4 + Math.floor(next() * 4)
  for (let tries = 0; coins.length < want && tries < 12; tries++) {
    const i = Math.floor(next() * coins.length)
    const smaller = COINS.find((v) => v < coins[i])
    if (!smaller || coins[i] / smaller > 5) continue
    coins.splice(i, 1, ...fewest(coins[i] - smaller), smaller)
  }
  return coins.map((v) => [next(), v]).sort((a, b) => a[0] - b[0]).map(([, v]) => v)
}

// Newest on top. What is taken out comes off the top, and change goes back on it.
export function barya(c) {
  let heap = [], owed = 0
  for (const e of c.entries) {
    if (e.type === 'drop') continue
    owed -= Math.round(signed(e) * 100)
    while (owed > 0 && heap.length) owed -= heap.pop()
    if (owed < 0) { heap.push(...handful(-owed, e.id)); owed = 0 }
    if (heap.length > MOST) heap = fewest(heap.reduce((a, b) => a + b, 0)).reverse()
  }
  return heap.map((v) => v / 100)
}

// Where each one lies, in coin widths: a heap that is highest in the middle, each coin on the ones below it.
const RISE = .56, MIDDLE = 4.1
const SPOTS = []
for (let row = 0; row < 5; row++) for (let i = 0; i < 8 - row; i++) SPOTS.push([i + row / 2 + .5, row])
SPOTS.sort((a, b) => (a[1] * 1.9 + Math.abs(a[0] - MIDDLE)) - (b[1] * 1.9 + Math.abs(b[0] - MIDDLE)))
export const HEAP = 8 // coins side by side at the bottom
const rows = (count) => SPOTS.slice(0, count).reduce((a, [, row]) => Math.max(a, row + 1), 0)
export const heapHigh = (count) => (count ? 1 + (rows(count) - 1) * RISE : 0)
export function heapSpot(i, count) {
  const [x, row] = SPOTS[Math.min(i, SPOTS.length - 1)]
  const next = luck(i * 104729 + 5)
  next()
  return { x: x - .5 + (next() - .5) * .22, y: heapHigh(count) - 1 - row * RISE, turn: Math.round((next() - .5) * 56), face: 1 + Math.floor(next() * 4) }
}
