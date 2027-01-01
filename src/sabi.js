// What every language says in the same way: when a line comes up. The lines themselves are in the words of each language.
import { day, digits, money, pangalanNg, peso } from './format.js'
import { dueOf } from './petsa.js'
import { numero } from './pera.js'

// lists: [from which percent, line], for coins, for paper bills, and for the pages of the calendar
export const shakeOf = (coins, bills, dates) => (percent, kind) => ({ bill: bills, dates }[kind] ?? coins).findLast(([from]) => percent >= from)[1]

// Each line comes up once before any comes back: 7 steps at a time, so the old and the new ones take turns. For that, their number must not divide by 7.
export const droppedOf = (lines, streak) => (a, n, row) => peso(a) + (row > 2 && row % 5 === 0 ? `${lines[0]} ${streak(row)}` : lines[(n * 7) % lines.length])

// amounts: [amount, line, the line for money with bigger numbers, if it needs another]; parts: [percent, line]; there and done: the two sentences around them
export const reachedOf = (amounts, parts, there, done) => (was, now, goal) => {
  const { step } = money(), last = (list, of) => list.findLast(([x]) => was < x * of && now >= x * of)
  const a = last(amounts, step), p = last(parts, goal / 100)
  return [a && there(peso(a[0] * step), (step > 1 && a[2]) || a[1]), p && done(p[0], p[1])].filter(Boolean)
}

// One numbered drop, like "Day 5", from how a language says it. On the Kahon the number is the amount, also when one number is worth ten or a thousand.
// On the calendar it goes by its date.
export const isaOf = (say) => (c, n) => (c.kind === 'dates' ? day(dueOf(c, c.circles.find((x) => x.n === n))) : say(c, digits(numero(c, n))))
// How much n is on the Kahon and for a tansan, in money with bigger numbers too.
export const laki = (n) => peso(n * money().step)
// "One thousand" is a badge for a thousand pesos. In yen it takes ten thousand, so there it goes by its amount.
export const ilan = (n, name) => (money().step > 1 ? pangalanNg(n * money().step) : name)
// Many languages shorten a date with a full stop of its own ("Sa., 2. Jan."), so a sentence that ends in one must not get another.
export const tapos = (text, dot = '.') => (text.endsWith('.') ? text : text + dot)
