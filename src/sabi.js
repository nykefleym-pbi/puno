// What every language says in the same way: when a line comes up. The lines themselves are in the words of each language.
import { peso } from './format.js'

// lists: [from which percent, line], for coins and for paper bills
export const shakeOf = (coins, bills) => (percent, kind) => (kind === 'bill' ? bills : coins).findLast(([from]) => percent >= from)[1]

// Each line comes up once before any comes back: 7 steps at a time, so the old and the new ones take turns. For that, their number must not divide by 7.
export const droppedOf = (lines, streak) => (a, n, row) => peso(a) + (row > 2 && row % 5 === 0 ? `${lines[0]} ${streak(row)}` : lines[(n * 7) % lines.length])

// amounts: [amount, line]; parts: [percent, line]; there and done: the two sentences around them
export const reachedOf = (amounts, parts, there, done) => (was, now, goal) => {
  const last = (list, of) => list.findLast(([x]) => was < x * of && now >= x * of)
  const a = last(amounts, 1), p = last(parts, goal / 100)
  return [a && there(peso(a[0]), a[1]), p && done(p[0], p[1])].filter(Boolean)
}
