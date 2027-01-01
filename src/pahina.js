import COINS from './bote.js'
import { dueOf } from './money.js'

// 30 dates at a time, or 25 of what has no date: that fills every row of a page.
// The calendar has a page for every month. A bottle has only places, which coins fill from the bottom up, and none of them is a hulog.
export function pagesOf(c) {
  if (c.kind === 'bottle') return [COINS.map((_, i) => ({ n: i + 1 }))]
  if (c.kind === 'dates') {
    const months = {}
    for (const x of [...c.circles].sort((a, b) => a.slot - b.slot)) (months[dueOf(c, x).slice(0, 7)] ??= []).push(x)
    return Object.values(months)
  }
  const size = c.circles[0].slot === null ? 25 : 30
  return Array.from({ length: Math.ceil(c.circles.length / size) }, (_, p) => c.circles.slice(p * size, (p + 1) * size))
}
export const longestOf = (pages) => pages.reduce((a, b) => (b.length > a.length ? b : a)) // the month with the most dates
