import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import COINS from './bote.js'
import { Bukas } from './Bukas.jsx'
import { Barya, DAMI } from './Bote.jsx'
import { araw, buwanSaLangit, pista } from './kalendaryo.js'
import { Mukha, lugarNg } from './Kalendaryo.jsx'
import { addMoney, fill, makeChallenge } from './money.js'
import { pagesOf } from './pahina.js'

afterEach(cleanup)

// The phases of 2027 from Griffith Observatory, on Philippine dates.
test('the moon on the calendar is the one in the sky', () => {
  expect(Object.fromEntries(buwanSaLangit('2027-01'))).toEqual({ 0: [8], 1: [16], 2: [22], 3: [29] })
  expect(Object.fromEntries(buwanSaLangit('2027-06'))).toEqual({ 0: [5], 1: [11], 2: [19], 3: [27] })
  for (let y = 2025; y < 2040; y++) for (let m = 1; m <= 12; m++) expect(buwanSaLangit(`${y}-${String(m).padStart(2, '0')}`).flatMap(([, d]) => d).length).toBeGreaterThanOrEqual(3)
})

test('the holidays and the Chinese days are true', () => {
  expect(pista(2027).map(([d]) => d.slice(5))).toEqual(['01-01', '03-25', '03-26', '04-09', '05-01', '06-12', '08-30', '11-30', '12-25', '12-30'])
  expect(pista(2026).slice(1, 3).map(([d]) => d)).toEqual(['2026-04-02', '2026-04-03'])
  expect(araw('2027-01-01')).toBe('廿四')
  for (const newYear of ['2025-01-29', '2026-02-17', '2027-02-06', '2028-01-26']) expect(araw(newYear)).toBe('初一')
})

test('every day has its own place, and a sixth week shares the boxes of the fifth', () => {
  for (let y = 2026; y < 2032; y++) for (let m = 1; m <= 12; m++) {
    const { days, all } = lugarNg(`${y}-${String(m).padStart(2, '0')}`)
    expect(days).toBe(new Date(y, m, 0).getDate())
    expect(new Set(all.map((p) => `${p.x} ${p.y} ${p.half}`)).size).toBe(days)
    expect(all.filter((p) => p.half === 1)).toHaveLength(all.filter((p) => p.half === 2).length)
  }
  expect(lugarNg('2027-01').all.filter((p) => p.half).map((p) => p.d)).toEqual([24, 31])
})

test('a month is drawn with its name, its days and the months beside it', () => {
  const { container } = render(<svg><Mukha ym="2027-01" /></svg>)
  const text = container.textContent
  for (const word of ['JANUARY', 'NEW MOON', 'January 8', 'LEGAL HOLIDAYS', 'MEMORANDUM', 'DECEMBER', 'FEBRUARY']) expect(text).toContain(word)
})

test('the bottle fills from the bottom up, and is full to its neck', () => {
  expect(COINS.map((c) => c[4]).sort((a, b) => a - b)).toEqual(Array.from({ length: DAMI }, (_, i) => i + 1))
  const { container, rerender } = render(<Barya n={0} />), inside = () => [...container.querySelectorAll('.is-done')]
  expect(inside()).toHaveLength(0)
  const heights = [1, 100, 200, DAMI].map((n) => { rerender(<Barya n={n} />); expect(inside()).toHaveLength(n); return Math.min(...inside().map((x) => parseFloat(x.style.top))) })
  expect(heights).toEqual([...heights].sort((a, b) => b - a))
  expect(heights[3]).toBeLessThan(36)
})

test('both open: the calendar with a bill on each date that is in, the bottle with all its coins', () => {
  Element.prototype.animate = () => ({ cancel() {}, pause() {}, play() {}, currentTime: 0 })
  try {
    let c = makeChallenge({ name: 'A', kind: 'dates', freq: 'daily', amount: 50, start: '2027-01-20', months: 3 }, 1)
    expect(pagesOf(c).map((p) => p.length)).toEqual([12, 28, 31, 19])
    for (let i = 1; i <= 90; i++) c = fill(c, i, '2027-01-20')
    let { container, unmount } = render(<Bukas c={c} onOpen={() => {}} onEnd={() => {}} />)
    expect(container.querySelector('[data-p="buo"]').textContent).toContain('MARCH') // the month with the most of it
    expect(container.querySelector('[data-p="buo"]').querySelectorAll('[data-lugar]')).toHaveLength(31)
    unmount()
    const b = addMoney(makeChallenge({ name: 'B', kind: 'bottle', freq: 'weekly', amount: null, start: '2027-01-02', goal: 100 }, 1), 'extra', 100, '2027-01-02')
    container = render(<Bukas c={b} onOpen={() => {}} onEnd={() => {}} />).container
    expect(container.querySelectorAll('.entablado [data-taas].is-done').length).toBeGreaterThan(20)
    expect(screen.queryByText(/NaN/)).toBeNull()
  } finally { delete Element.prototype.animate }
})
