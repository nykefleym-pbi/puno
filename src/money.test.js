import { expect, test } from 'vitest'
import {
  addMoney, dateAt, dueOf, editEntry, endDate, fill, heaviest, isFull, makeChallenge, missed, moveDates,
  openCount, removeEntry, target, total,
} from './money.js'
import { brief } from './format.js'

const make = (kind, freq, amount, extra = {}) =>
  makeChallenge({ name: 'Test', kind, freq, amount, start: '2027-01-02', ...extra }, 1)
const weekly20 = () => make('growing', 'weekly', 20)
const fillTo = (c, last, skip = []) => {
  for (let n = 1; n <= last; n++) if (!skip.includes(n)) c = fill(c, n, dueOf(c, c.circles[n - 1]) ?? '2027-01-02')
  return c
}

test.each([
  ['same', 'daily', 20, 365, 7300],
  ['growing', 'weekly', 20, 52, 27560],
  ['growing', 'semi', 50, 24, 15000],
  ['growing', 'daily', 1, 365, 66795],
  ['same', 'biweekly', 500, 26, 13000],
  ['same', 'monthly', 1000, 12, 12000],
  ['board', 'daily', null, 100, 5050],
  ['bill', 'weekly', 50, 100, 5000],
])('plan total: %s %s %s', (kind, freq, amount, count, goal) => {
  const c = make(kind, freq, amount)
  expect(c.circles).toHaveLength(count)
  expect(c.goal).toBe(goal)
})

test('due dates', () => {
  const c = weekly20()
  expect(dueOf(c, c.circles[9])).toBe('2027-03-06')
  expect(c.circles[9].amount).toBe(200)
  expect(endDate(c)).toBe('2027-12-25')
  const semi = (start, n) => Array.from({ length: n }, (_, k) => dateAt('semi', start, k))
  expect(semi('2027-01-02', 5)).toEqual(['2027-01-15', '2027-01-31', '2027-02-15', '2027-02-28', '2027-03-15'])
  expect(semi('2027-01-15', 2)).toEqual(['2027-01-15', '2027-01-31'])
  expect(semi('2027-12-16', 3)).toEqual(['2027-12-31', '2028-01-15', '2028-01-31'])
  expect([0, 1, 2, 13].map((k) => dateAt('monthly', '2027-01-31', k))).toEqual(['2027-01-31', '2027-02-28', '2027-03-31', '2028-02-29'])
})

test('heaviest stretch, and big first runs it backwards', () => {
  expect(heaviest(make('growing', 'weekly', 50))).toEqual({ sum: 10100, from: '2027-12-04', to: '2027-12-25' })
  expect(heaviest(weekly20()).sum).toBe(4040)
  const big = make('growing', 'weekly', 20, { order: 'big' })
  expect(big.goal).toBe(27560)
  expect(big.circles[0].amount).toBe(1040)
  expect(heaviest(big)).toEqual({ sum: 4040, from: '2027-01-02', to: '2027-01-23' })
})

test('365 days: 1 to 365, 365 to 1, or every amount once in a mixed order', () => {
  const amounts = (order, luck) => make('growing', 'daily', 1, { order, luck }).circles.map((x) => x.amount)
  const up = Array.from({ length: 365 }, (_, i) => i + 1)
  expect(amounts('small')).toEqual(up)
  expect(amounts('big')).toEqual(up.toReversed())
  const luck = up.map((n) => (n * 7919) % 1009 / 1009)
  const mix = amounts('mix', luck)
  expect(mix).not.toEqual(up)
  expect(mix.toSorted((a, b) => a - b)).toEqual(up)
  expect(amounts('mix', luck)).toEqual(mix)
  const c = make('growing', 'daily', 1, { order: 'mix', luck })
  expect(c.goal).toBe(66795)
  expect(endDate(c)).toBe('2028-01-01')
  expect(target(c, '2027-01-04')).toMatchObject({ n: 3, amount: mix[2] })
})

test('missing week 10: it stays open, and paying late is 420 on March 13', () => {
  let c = fillTo(weekly20(), 9)
  expect(missed(c, '2027-03-06')).toHaveLength(0)
  expect(target(c, '2027-03-06').n).toBe(10)
  expect(missed(c, '2027-03-07').map((x) => x.amount)).toEqual([200])
  const before = total(c)
  c = fill(fill(c, 10, '2027-03-13'), 11, '2027-03-13')
  expect(total(c) - before).toBe(420)
  expect(missed(c, '2027-03-13')).toHaveLength(0)
})

test('move my dates', () => {
  for (const today of ['2027-03-07', '2027-03-13']) {
    const c = moveDates(fillTo(weekly20(), 9), today)
    expect(dueOf(c, c.circles[9])).toBe('2027-03-13')
    expect(dueOf(c, c.circles[8])).toBe('2027-02-27')
    expect(endDate(c)).toBe('2028-01-01')
    expect(c.goal).toBe(27560)
    expect(missed(c, today)).toHaveLength(0)
  }
  // Two misses with a filled week between, and one week filled early: no double dates, nothing earlier than before.
  const before = fill(fillTo(weekly20(), 9, [7]), 20, '2027-03-01')
  const after = moveDates(before, '2027-03-08')
  const open = after.circles.filter((x) => ![1, 2, 3, 4, 5, 6, 8, 9, 20].includes(x.n))
  expect(new Set(open.map((x) => x.slot)).size).toBe(open.length)
  after.circles.forEach((x, i) => expect(x.slot).toBeGreaterThanOrEqual(before.circles[i].slot))
  expect(moveDates(weekly20(), '2027-01-02')).toEqual(weekly20())
})

test('never filling week 10 ends at 27,360 with one open', () => {
  const c = fillTo(weekly20(), 52, [10])
  expect(total(c)).toBe(27360)
  expect(openCount(c)).toBe(1)
  expect(isFull(c)).toBe(false)
  expect(target(c, '2028-02-01').n).toBe(10)
})

test('extras count in the total and fill no circle', () => {
  let c = addMoney(weekly20(), 'extra', 500, '2027-01-02')
  expect(openCount(c)).toBe(52)
  c = fillTo(c, 52)
  expect(total(c)).toBe(28060)
  expect(isFull(c)).toBe(true)
})

test('taking money out keeps the circles, and never more than the jar has', () => {
  let c = fillTo(weekly20(), 5)
  expect(total(c)).toBe(300)
  c = addMoney(c, 'out', 100, '2027-02-01')
  expect(total(c)).toBe(200)
  expect(openCount(c)).toBe(47)
  expect(() => addMoney(c, 'out', 201, '2027-02-01')).toThrow()
  expect(() => removeEntry(addMoney(c, 'out', 200, '2027-02-01'), 5)).toThrow()
})

test('a full jar stays full after the money is spent', () => {
  const c = fillTo(make('same', 'monthly', 1000), 12)
  expect(isFull(c)).toBe(true)
  expect(isFull(addMoney(c, 'out', 12000, '2027-12-31'))).toBe(true)
  expect(isFull(removeEntry(c, 12))).toBe(false)
})

test('editing, removing and double taps', () => {
  let c = fill(fill(weekly20(), 1, '2027-01-02'), 1, '2027-01-02')
  expect(c.entries).toHaveLength(1)
  c = editEntry(c, 1, { amount: 25.5, date: '2027-01-03' })
  expect(total(c)).toBe(25.5)
  c = removeEntry(c, 1)
  expect(openCount(c)).toBe(52)
  expect(total([0.1, 0.2].reduce((x, a) => addMoney(x, 'extra', a, '2027-01-02'), c))).toBe(0.3)
})

test('amounts under the coin stacks stay short', () => {
  expect([20, 1240.5, 9999.6, 12500, 125000, 1300000].map(brief)).toEqual(['₱20', '₱1,241', '₱10K', '₱12.5K', '₱125K', '₱1.3M'])
})
