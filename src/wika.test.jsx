import { act, cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import App from './App.jsx'
import { barya } from './barya.js'
import { brief, day, onCoin, onLoose, peso, readAmount, setMoney } from './format.js'
import { addMoney, makeChallenge, total } from './money.js'
import { PERA } from './pera.js'
import { parse } from './store.js'
import { tansan } from './tansan.js'
import { KINDS, LANGUAGES, SETTINGS, dropped, isUnnamed, setWika } from './wika.js'
import * as tl from './words.js'
import v1 from './v1-record.json?raw'

const user = userEvent.setup()
const button = (name) => screen.getByRole('button', { name })
const go = async (hash) => { await act(async () => { location.hash = hash; window.dispatchEvent(new HashChangeEvent('hashchange')) }) }
const saved = () => JSON.parse(localStorage.getItem('puno'))
const open = () => { cleanup(); render(<App />) }
const pick = async (label, value) => user.selectOptions(screen.getByLabelText(label), value)

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2027-01-02T08:00:00'))
  localStorage.clear()
  location.hash = ''
})
afterEach(() => { cleanup(); vi.useRealTimers(); setWika('tl'); setMoney(null) })

test('every language has every caption, of the same kind', () => {
  const shape = (x, at = '') => (x && typeof x === 'object' ? Object.keys(x).flatMap((k) => shape(x[k], `${at}.${k}`)) : [`${at} ${typeof x}`])
  const captions = (words) => shape(words).sort()
  for (const { words } of Object.values(LANGUAGES)) expect(captions(words)).toEqual(captions(tl))
})

test('an unknown language or none is Tagalog, and what a language leaves out would be too', () => {
  setWika('en')
  expect(SETTINGS.sound).toBe('Music and sounds')
  setWika('xx')
  expect(SETTINGS.sound).toBe('Musika at tunog')
  setWika()
  expect(KINDS.board.what).toContain('₱1\u00a0hanggang\u00a0₱100')
  expect(['Basta ipon', 'Just saving', 'Ipon'].map(isUnnamed)).toEqual([true, true, false])
})

test('no line comes back before the others had their turn', () => {
  for (const code of Object.keys(LANGUAGES)) {
    setWika(code)
    const lines = Array.from({ length: 43 }, (_, i) => dropped(20, i + 1, 0))
    expect(new Set(lines).size).toBe(43)
  }
})

test('amounts in every currency can be written and read back', () => {
  for (const pera of Object.keys(PERA)) {
    setMoney({ pera })
    expect(readAmount(peso(1250.5))).toBe(1250.5)
    expect([readAmount('0'), readAmount('1000001'), readAmount('$x')]).toEqual([null, null, null])
    expect(PERA[pera].bills.length).toBeLessThanOrEqual(5)
    expect(PERA[pera].bills).toContain(PERA[pera].first.bill)
  }
  setMoney({ pera: 'EUR' })
  expect([peso(-3.5), readAmount('1,50'), readAmount('1,250')]).toEqual(['−€3.50', 1.5, 1250])
  setMoney({ pera: 'AED' })
  expect([peso(5), onCoin(5), onLoose(.25), onLoose(1000), brief(12500)]).toEqual(['AED\u00a05', '5', '25f', '1K', '12.5K'])
  setMoney(null)
  expect([peso(20), readAmount('1,50'), readAmount('0.50'), day('2027-01-02')]).toEqual(['₱20', 150, null, 'Sat, Jan 2'])
})

test('a record in pesos has no currency in it, others keep theirs, and an unknown one is refused', () => {
  const make = (pera) => makeChallenge({ name: 'A', kind: 'same', freq: 'weekly', amount: 5, start: '2027-01-02', pera }, 1)
  expect('pera' in make('PHP')).toBe(false)
  const back = (c, settings = {}) => parse(JSON.stringify({ app: 'puno', v: 1, active: c, past: [], settings }))
  expect(back(make('USD')).active.pera).toBe('USD')
  expect(() => back({ ...make('USD'), pera: 'XXX' })).toThrow()
  expect(back(null, { wika: 'xx', pera: 'constructor' }).settings).toEqual({ time: '20:00', lastBackup: null, tipsDone: false })
})

test('loose dollars are worth exactly what went in, and a five is paper', () => {
  let c = makeChallenge({ name: 'A', kind: 'same', freq: 'weekly', amount: 5, start: '2027-01-02', pera: 'USD' }, 1)
  for (const a of [.25, .25, .25, .25, 3, 7.5, 20, 1, 1, 1, .1]) c = addMoney(c, 'extra', a, '2027-01-02')
  expect(Math.round(barya(c).reduce((a, p) => a + p.cents, 0))).toBe(Math.round(total(c) * 100))
  expect(barya(c).length).toBeLessThanOrEqual(8)
})

test('pesos and dollars are not added up for a tansan', () => {
  const make = (pera, amount, id) => addMoney(makeChallenge({ name: 'A', kind: 'same', freq: 'weekly', amount: 5, start: '2027-01-02', pera }, id), 'extra', amount, '2027-01-02')
  const got = (active, past) => tansan({ active, past }, '2027-01-02').filter((t) => t.got).map((t) => t.id)
  expect(got(make('PHP', 600, 1), [make('USD', 600, 2)])).not.toContain('libo')
  expect(got(make('PHP', 600, 1), [make('PHP', 600, 2)])).toContain('libo')
  expect(got(make('PHP', 600, 1), [make('USD', 1000, 2)])).toContain('libo')
})

test('from the first page in English and dollars to the first drop, and back to Tagalog', async () => {
  open()
  await user.click(button('Wika at pera / Language and currency'))
  expect(screen.getByLabelText('Wika (Language)').value).toBe('tl')
  expect(screen.getByLabelText('Pera (Currency)').value).toBe('PHP')
  await pick('Wika (Language)', 'en')
  await pick('Currency (Pera)', 'USD')
  await user.click(button('Close'))
  expect(screen.getByRole('heading', { name: 'My digital alkansya' })).toBeTruthy()
  expect([document.documentElement.lang, document.title]).toEqual(['en', 'Punô - Pinoy Savings Challenge'])

  await go('bill')
  for (const bill of ['$5', '$10', '$20', '$50', '$100']) await user.click(button(bill))
  await go('growing')
  await user.type(screen.getByLabelText('I am saving for...'), 'Trip')
  await user.click(button('Let’s start!'))
  await go('')
  expect(saved().active.pera).toBe('USD')
  await user.click(within(screen.getByRole('dialog', { name: 'And we’re off!' })).getByRole('button', { name: 'Close' }))
  await user.click(await screen.findByRole('link', { name: 'Add to Google Calendar' }, { timeout: 3000 }))
  await user.click(button('Yes, it’s set'))
  await user.click(button(/^Drop \$1/))
  expect(screen.getByText('$1,378')).toBeTruthy()

  // The language changes at once. What is in the alkansya stays in dollars, whatever the next one will be in.
  await go('settings')
  await user.click(button(/^Language and currency/))
  await pick('Currency (Pera)', 'PHP')
  await pick('Language (Wika)', 'tl')
  await user.click(button('Isara'))
  expect(screen.getByText(/^\$1 sa \$1,378/)).toBeTruthy()
  open()
  expect(screen.getByText(/^\$1 sa \$1,378/)).toBeTruthy()
  expect(saved().active.pera).toBe('USD')
  expect(saved().active.goal).toBe(1378)
  await go('same')
  expect(button('₱20')).toBeTruthy()
}, 15000)

test('an alkansya in pesos stays in pesos beside one in dollars, in every list', async () => {
  const s = JSON.parse(v1)
  const usd = addMoney(makeChallenge({ name: 'Dolyar', kind: 'same', freq: 'weekly', amount: 5, start: '2026-12-20', pera: 'USD' }, 99), 'extra', 7, '2026-12-20')
  localStorage.setItem('puno', JSON.stringify({ ...s, past: [...s.past, { ...usd, status: 'stopped' }], settings: { ...s.settings, pera: 'EUR', wika: 'en' } }))
  open()
  await go('history')
  expect(screen.getByText('₱459.50')).toBeTruthy()
  expect(screen.getByText('₱500 of ₱6,000, paused')).toBeTruthy()
  await user.click(button(/^Dolyar *\$7 of \$260, paused/))
  const sheet = within(screen.getByRole('dialog', { name: 'Dolyar' }))
  expect(sheet.getByText('$7')).toBeTruthy()
  expect(sheet.getByText('+$7')).toBeTruthy()
  expect(saved().active).toEqual(s.active)
})
