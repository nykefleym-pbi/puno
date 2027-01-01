import { act, cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { Bukas } from './Bukas.jsx'
import { Kard } from './Kard.jsx'
import { addMoney, fill, makeChallenge } from './money.js'

const make = (kind, n) => {
  let c = makeChallenge({ name: 'Bagong phone', kind, freq: kind === 'dates' ? 'daily' : 'weekly', amount: 50, start: '2026-01-03', months: 1, goal: 1000 }, 1)
  if (kind === 'bottle') return addMoney(c, 'extra', n, '2026-01-03')
  for (let i = 1; i <= n; i++) c = fill(c, i, '2026-01-03')
  return c
}
// jsdom does not move anything, so this looks at what it is asked to do, refuses what a browser refuses, and only keeps the time.
let moves
beforeEach(() => {
  vi.stubGlobal('requestAnimationFrame', (f) => setTimeout(f, 16))
  vi.stubGlobal('cancelAnimationFrame', (n) => clearTimeout(n))
  moves = []
  Element.prototype.animate = function (frames, options) {
    const at = frames.map((f) => f.offset)
    if (!this || !(options.duration > 0) || at.some((x, i) => !(x >= 0 && x <= 1) || x < at[i - 1])) throw new Error(`bad frames for ${this.dataset?.p}: ${at}`)
    const text = JSON.stringify(frames)
    if (/NaN|undefined|Infinity/.test(text)) throw new Error(`bad numbers for ${this.dataset.p}: ${text}`)
    moves.push([this.dataset.p, options.duration])
    let began = Date.now()
    return { cancel: () => {}, pause: () => { began = null }, play: () => { began = Date.now() }, get currentTime() { return began === null ? 0 : Math.min(options.duration, Date.now() - began) } }
  }
})
afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); delete Element.prototype.animate })

test('every alkansya, full or nearly empty, is looked into and opened with its own tool, and then the page is told', async () => {
  vi.useFakeTimers()
  for (const [kind, tool, all] of [['same', 'abrelata', 52], ['growing', 'itak', 52], ['board', 'martilyo', 100], ['bill', 'martilyo', 100], ['dates', 'abot', 31], ['bottle', 'gunting', 1000]]) for (const n of [all, 1]) {
    const onOpen = vi.fn(), onEnd = vi.fn()
    moves = []
    const { container } = render(<Bukas c={make(kind, n)} onOpen={onOpen} onEnd={onEnd} />)
    expect(container.querySelector('.gamit img').getAttribute('src')).toContain(tool)
    for (const part of ['xray', 'kamera', 'gamit', 'palo', 'kislap']) expect(moves.map(([p]) => p)).toContain(part)
    await act(() => vi.advanceTimersByTimeAsync(4600))
    expect(container.querySelector('.xray__pera').textContent).toMatch(/^₱[1-9]/)
    expect(onOpen).not.toHaveBeenCalled()
    await act(() => vi.advanceTimersByTimeAsync(6000))
    expect([onOpen.mock.calls.length, onEnd.mock.calls.length]).toEqual([1, 1])
    cleanup()
  }
})

test('the show can be skipped', async () => {
  const onOpen = vi.fn(), onEnd = vi.fn()
  render(<Bukas c={make('same', 52)} onOpen={onOpen} onEnd={onEnd} />)
  await userEvent.click(screen.getByRole('button', { name: 'Laktawan' }))
  expect([onOpen.mock.calls.length, onEnd.mock.calls.length]).toEqual([1, 1])
})

test('a card goes to the phone’s own share menu, or is saved where there is none; the app keeps nothing', async () => {
  localStorage.clear()
  const saved = []
  HTMLCanvasElement.prototype.toBlob = (then, type) => then(new Blob(['card'], { type }))
  URL.createObjectURL = () => 'blob:x'
  HTMLAnchorElement.prototype.click = function () { saved.push(this.download) }
  render(<Kard c={make('same', 1)} start onClose={() => {}} />)
  expect(screen.queryByText('Mag-selfie')).toBeNull() // that is for the day it is opened
  await userEvent.click(screen.getByRole('button', { name: 'I-share' }))
  expect(saved).toEqual(['puno-ipon-challenge.jpg'])
  const shared = navigator.share = vi.fn(async () => {})
  navigator.canShare = () => true
  await userEvent.click(screen.getByRole('button', { name: 'I-share' }))
  expect(shared.mock.calls[0][0].files[0].type).toBe('image/jpeg')
  expect(saved).toHaveLength(1)
  cleanup()
  render(<Kard c={make('same', 52)} onClose={() => {}} />)
  expect(screen.getByLabelText('Mag-selfie').getAttribute('capture')).toBe('user')
  expect(localStorage).toHaveLength(0)
  delete navigator.share; delete navigator.canShare
})
