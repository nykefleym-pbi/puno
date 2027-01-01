import { expect, test } from 'vitest'
import { addMoney, dueOf, fill, longest, makeChallenge, moveDates, streak } from './money.js'
import { nextTansan, tansan } from './tansan.js'

const make = (kind, freq, amount, id = 1) => makeChallenge({ name: 'Test', kind, freq, amount, start: '2027-01-02' }, id)
const on = (c, numbers) => numbers.reduce((x, n) => fill(x, n, dueOf(x, x.circles[n - 1]) ?? '2027-01-02'), c)
const upTo = (n) => Array.from({ length: n }, (_, i) => i + 1)
const state = (active, past = []) => ({ active, past })
const got = (s, today = '2027-01-02') => tansan(s, today).filter((t) => t.got).map((t) => t.id)

test('a row of drops: today still has time, a gap breaks it, catching up mends it', () => {
  const c = on(make('same', 'daily', 20), [1, 2, 3])
  expect(streak(c, '2027-01-04')).toBe(3)
  expect(streak(c, '2027-01-05')).toBe(3)
  expect(streak(c, '2027-01-06')).toBe(0)
  const gap = on(c, [5, 6])
  expect(streak(gap, '2027-01-07')).toBe(2)
  expect(longest(gap)).toBe(3)
  const mended = fill(gap, 4, '2027-01-07')
  expect(streak(mended, '2027-01-07')).toBe(6)
  expect(got(state(mended), '2027-01-07')).toContain('bawi')
  expect(streak(moveDates(c, '2027-01-10'), '2027-01-10')).toBe(3)
  expect(streak(on(make('board', 'daily', null), [9, 42]), '2027-05-01')).toBe(2)
})

test('badges come from the record, and stay after a gap or money out', () => {
  expect(got(state(null))).toEqual([])
  const before = on(make('same', 'monthly', 500), upTo(6))
  expect(got(state(before))).toEqual(['buena', 'libo', 'kalahati', 'tibay'])
  const after = fill(before, 7, dueOf(before, before.circles[6]))
  expect(got(state(addMoney(after, 'out', 3500, '2027-07-03')))).toEqual(['buena', 'pito', 'libo', 'kalahati', 'tibay'])
  const early = addMoney(on(make('same', 'monthly', 500), [1]), 'out', 100, '2027-01-03')
  expect(got(state(on(early, [2, 3, 4, 5, 6, 7])))).not.toContain('tibay')
  expect(got(state(on(make('same', 'monthly', 500, 2), upTo(12)), [before]))).toEqual(['buena', 'pito', 'dosena', 'libo', 'kalahati', 'tibay', 'puno', 'isapa'])
})

test('the calendar and the bottle earn them too', () => {
  const c = makeChallenge({ name: 'Test', kind: 'dates', freq: 'daily', amount: 100, start: '2027-01-02', months: 1 }, 1)
  expect(got(state(on(c, upTo(7))), '2027-01-08')).toEqual(expect.arrayContaining(['buena', 'pito']))
  const b = makeChallenge({ name: 'Test', kind: 'bottle', freq: 'weekly', amount: null, start: '2027-01-02', goal: 100 }, 1)
  expect(got(state(b))).toEqual([])
  expect(got(state(addMoney(b, 'extra', 60, '2027-01-02')))).toEqual(expect.arrayContaining(['buena', 'kalahati']))
})

test('three savings from skipped spending, and the next badge to aim for', () => {
  let c = on(make('growing', 'daily', 1), [1])
  expect(nextTansan(tansan(state(c), '2027-01-02'))).toMatchObject({ id: 'pito', left: 6 })
  for (let i = 0; i < 2; i++) c = addMoney(c, 'extra', 120, '2027-01-02', 'Nagbaon')
  c = addMoney(c, 'extra', 50, '2027-01-02')
  expect(nextTansan(tansan(state(c), '2027-01-02'))).toMatchObject({ id: 'tipid', left: 1 })
  expect(got(state(addMoney(c, 'extra', 80, '2027-01-02', 'Naglakad')))).toContain('tipid')
})
