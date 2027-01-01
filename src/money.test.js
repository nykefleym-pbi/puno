import { expect, test } from 'vitest'
import {
  addMoney, amend, dateAt, dueOf, endDate, everFilled, fill, filled, hulogCount, isFull, longest, loose, makeChallenge, missed, moveDates,
  openCount, settle, target, total,
} from './money.js'
import { barya } from './barya.js'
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
  ['dates', 'daily', 100, 30, 3000, { start: '2027-04-01', months: 1 }],
  ['dates', 'daily', 50, 365, 18250, { months: 12 }],
])('plan total: %s %s %s', (kind, freq, amount, count, goal, extra) => {
  const c = make(kind, freq, amount, extra)
  expect(c.circles).toHaveLength(count)
  expect(c.goal).toBe(goal)
})

test('the calendar: one bill for each date, up to the day before the same date comes round', () => {
  const ends = (start, months) => endDate(make('dates', 'daily', 100, { start, months }))
  expect([ends('2027-01-15', 1), ends('2027-01-01', 3), ends('2027-01-01', 12), ends('2027-01-31', 1)]).toEqual(['2027-02-14', '2027-03-31', '2027-12-31', '2027-02-27'])
  let c = make('dates', 'daily', 100, { start: '2027-01-01', months: 1 })
  c = fill(fill(c, 1, '2027-01-01'), 5, '2027-01-02') // ahead of time
  expect(target(c, '2027-01-04').n).toBe(4) // today's date comes before the ones that were left
  expect(missed(c, '2027-01-04').map((x) => x.n)).toEqual([2, 3])
  const moved = moveDates(c, '2027-01-04')
  const dates = moved.circles.map((x) => dueOf(moved, x))
  expect(new Set(dates).size).toBe(31)
  expect(dates[4]).toBe('2027-01-05')
  expect(missed(moved, '2027-01-04')).toEqual([])
})

test('the bottle: any coins on any day, full at its target, and never late', () => {
  let c = make('bottle', 'weekly', null, { goal: 500 })
  expect([c.circles, c.goal, endDate(c), openCount(c)]).toEqual([[], 500, null, 0])
  c = addMoney(addMoney(c, 'extra', 37, '2027-01-02'), 'extra', 463, '2027-06-30')
  expect([total(c), isFull(c), hulogCount(c), longest(c)]).toEqual([500, true, 2, 2])
  expect(missed(c, '2028-01-01')).toEqual([])
  expect(total(addMoney(make('bottle', 'weekly', null, { goal: 500 }), 'extra', 20, '2027-01-02'))).toBe(20)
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

test('big first runs it backwards', () => {
  const big = make('growing', 'weekly', 20, { order: 'big' })
  expect(big.goal).toBe(27560)
  expect(big.circles[0].amount).toBe(1040)
  expect(big.circles.at(-1).amount).toBe(20)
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

test('taking money out: loose coins first, then the newest drops, and change stays behind', () => {
  let c = addMoney(fillTo(weekly20(), 5), 'extra', 137, '2027-02-01') // 20 40 60 80 100, and 137 loose
  expect(total(c)).toBe(437)
  c = addMoney(c, 'out', 30, '2027-02-01')
  expect([loose(c), filled(c).size]).toEqual([107, 5])
  c = addMoney(c, 'out', 120, '2027-02-02') // 13 more than is loose, so week 5 goes and 87 of it stays
  expect([loose(c), [...filled(c)], total(c)]).toEqual([87, [1, 2, 3, 4], 287])
  expect(target(c, '2027-02-01').n).toBe(6)
  expect(missed(c, '2027-02-01').map((x) => x.n)).toEqual([5])
  c = fill(c, 5, '2027-02-03') // and it can be filled again
  expect([total(c), filled(c).size, loose(c)]).toEqual([387, 5, 87])
  expect(everFilled(c).size).toBe(5)
  expect(() => addMoney(c, 'out', 388, '2027-02-03')).toThrow()
  c = addMoney(c, 'out', 387, '2027-02-03')
  expect([total(c), filled(c).size, loose(c), barya(c)]).toEqual([0, 0, 0, []])
})

test('a record from before keeps its total, and the numbers that were taken out open again', () => {
  const before = fillTo(weekly20(), 5)
  const old = { ...before, entries: [...before.entries, { id: 9, date: '2027-02-01', type: 'out', amount: 150, n: null }] }
  const now = settle(old)
  expect([total(now), [...filled(now)], loose(now)]).toEqual([150, [1, 2, 3], 30])
  expect(settle(now)).toBe(now)
})

test('loose money is always worth what was added, looks the same every time, and never fills the screen', () => {
  let c = weekly20()
  const worth = (heap) => heap.reduce((a, p) => a + p.cents, 0) / 100
  for (const [type, amount] of [['extra', 1], ['extra', 500], ['out', 20.5], ['extra', 48500], ['extra', 0.99 + 1], ['out', 700], ['extra', 1e6], ['out', 999999]]) {
    const had = barya(c)
    c = addMoney(c, type, amount, '2027-01-02')
    const heap = barya(c)
    expect(worth(heap)).toBe(loose(c))
    expect(barya(c)).toEqual(heap)
    expect(heap.map((p) => p.at).sort((a, b) => a - b)).toEqual(heap.map((_, i) => i)) // each in its own place, none left empty below
    if (type === 'extra') expect(had.every((p) => heap.some((q) => q.id === p.id || q.from))).toBe(true) // adding never takes any away
    expect(heap.length).toBeLessThanOrEqual(22)
  }
})

test('when small coins pile up they are changed for a bill worth the same', () => {
  let c = weekly20()
  for (let i = 0; i < 6; i++) c = addMoney(c, 'extra', 20, '2027-01-02')
  const heap = barya(c)
  expect(heap.length).toBeLessThanOrEqual(8)
  const bill = heap.find((p) => p.v >= 20)
  expect(bill.from.length).toBeGreaterThan(1)
  expect(bill.from.reduce((a, p) => a + p.v, 0)).toBe(bill.v)
})

test('what is taken out is taken from the coins that fit, before a bill is broken', () => {
  const heap = (...moves) => barya(moves.reduce((c, [type, amount]) => addMoney(c, type, amount, '2027-01-02'), weekly20()))
  const worth = (list) => list.map((p) => p.v).sort((a, b) => b - a)
  const had = heap(['extra', 50], ['extra', 20], ['extra', 7])
  const bills = had.filter((p) => p.v >= 20)
  const now = heap(['extra', 50], ['extra', 20], ['extra', 7], ['out', 7])
  for (const p of bills) expect(now.some((q) => q.id === p.id)).toBe(true)
  expect(worth(heap(['extra', 1000], ['out', 1000]))).toEqual([])
  expect(worth(heap(['extra', 1], ['out', 0.5]))).toEqual([0.5])
})

test('a full jar stays full after the money is spent', () => {
  const c = fillTo(make('same', 'monthly', 1000), 12)
  expect(isFull(c)).toBe(true)
  expect(isFull(addMoney(c, 'out', 12000, '2027-12-31'))).toBe(true)
})

test('a new date, double taps, and centavos', () => {
  let c = fill(fill(weekly20(), 1, '2027-01-02'), 1, '2027-01-02')
  expect(c.entries).toHaveLength(1)
  c = amend(c, 1, { date: '2027-01-03' })
  expect([c.entries[0].date, total(c)]).toEqual(['2027-01-03', 20])
  expect(total([0.1, 0.2].reduce((x, a) => addMoney(x, 'extra', a, '2027-01-02'), weekly20()))).toBe(0.3)
})

test('amounts under the coin stacks stay short', () => {
  expect([20, 1240.5, 9999.6, 12500, 125000, 1300000].map(brief)).toEqual(['₱20', '₱1,241', '₱10K', '₱12.5K', '₱125K', '₱1.3M'])
})

test('changing or deleting a record leaves everything as if it had been that way all along', () => {
  const shape = (c) => [total(c), [...filled(c)], loose(c)]
  // week 2 was taken out by mistake: without that sungkit it is filled again
  let c = addMoney(fillTo(weekly20(), 3), 'out', 50, '2027-01-20')
  expect(shape(c)).toEqual([70, [1, 2], 10])
  expect(shape(amend(c, 4))).toEqual([120, [1, 2, 3], 0])
  expect(shape(amend(c, 4, { amount: 100 }))).toEqual([20, [1], 0])
  // in the meantime week 3 was filled once more: there is still only one week 3, and no money is lost
  c = fill(c, 3, '2027-01-21')
  expect(shape(amend(c, 4))).toEqual([180, [1, 2, 3], 60])
  expect(shape(amend(c, 3))).toEqual([70, [3], 10]) // without the first one, those 50 came out of weeks 1 and 2
  // a number that is deleted opens again; one that only gets another day does not move
  c = fillTo(weekly20(), 3)
  expect(shape(amend(c, 2))).toEqual([80, [1, 3], 0])
  expect(shape(amend(c, 2, { date: '2027-01-08', time: '09:30' }))).toEqual(shape(c))
  // money that was spent since cannot be taken off the list
  c = addMoney(addMoney(weekly20(), 'extra', 500, '2027-01-02'), 'out', 400, '2027-01-03')
  expect(() => amend(c, 1)).toThrow()
  expect(() => amend(c, 1, { amount: 399 })).toThrow()
  expect(total(amend(c, 1, { amount: 400 }))).toBe(0)
})
