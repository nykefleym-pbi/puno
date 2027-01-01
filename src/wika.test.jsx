import { act, cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeAll, beforeEach, expect, test, vi } from 'vitest'
import App from './App.jsx'
import { barya } from './barya.js'
import { brief, day, fullDay, onBill, onCoin, onLoose, peso, readAmount, setMoney } from './format.js'
import { addMoney, makeChallenge, total } from './money.js'
import { PERA, numero } from './pera.js'
import { parse } from './store.js'
import { tansan } from './tansan.js'
import * as W from './wika.js'
import * as tl from './words.js'
import v1 from './v1-record.json?raw'

const { LANGUAGES, handa, isUnnamed, setWika } = W
const codes = Object.keys(LANGUAGES), files = {}
const user = userEvent.setup()
const button = (name) => screen.getByRole('button', { name })
const go = async (hash) => { await act(async () => { location.hash = hash; window.dispatchEvent(new HashChangeEvent('hashchange')) }) }
const saved = () => JSON.parse(localStorage.getItem('puno'))
const open = () => { cleanup(); render(<App />) }
// One of each kind, as Setup.jsx makes it. A calendar runs for a month.
const KINDS = ['same', 'growing', 'board', 'bill', 'dates', 'bottle']
const make = (kind, pera, amount) => makeChallenge({ name: 'Baguio', kind, freq: kind === 'dates' ? 'daily' : 'weekly', amount, order: 'small', start: '2027-01-02', months: 1, goal: amount, pera }, 1)
const pick = async (label, value) => user.selectOptions(screen.getByLabelText(label), value)

beforeAll(async () => {
  for (const code of codes) {
    files[code] = LANGUAGES[code].words ?? await LANGUAGES[code].load()
    await handa(code)
  }
})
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
  const shared = ['.KARD.file string', '.KARD.url string'] // the same in every language, so a file in wika/ need not have them
  const all = captions(tl).filter((x) => !shared.includes(x))
  for (const code of codes) expect(captions(files[code]).filter((x) => !shared.includes(x)), code).toEqual(all)
})

// Calls every caption with something for each argument it can have, in the order words.js names them.
const every = (c, visit) => {
  const x = c.circles[2] ?? { n: 3, amount: 7 }, e = { id: 1, type: 'out', amount: 7, date: '2027-01-02', ...(c.circles.length && { n: 3 }) }
  const args = {
    APP: { movedText: ['puno.app'] }, KARD: { startLine: ['Baguio'], line: [c, x], line2: [c], first: [c], fullLine: ['Baguio'] },
  }
  const byName = { many: true, code: 'PUNO-AAAAA', a: 1250, b: 14, c, d: '2027-01-02', e, n: 2, x, all: 52, goal: 1378, done: true, due: '2027-01-02', name: 'Baguio', note: '', time: '20:00', url: 'puno.app', file: 'puno.json', list: '5, 6', often: '', what: 'x', title: 'x', paged: true, first: x }
  const walk = (own, base, at) => {
    for (const key of Object.keys(base)) {
      const f = own[key], path = `${at}.${key}`
      if (!c.circles.length && ['ends', 'mixed'].includes(key)) continue // no numbers in a bottle
      if (typeof f === 'function') {
        const names = String(base[key]).match(/^\(?([^)=]*)/)[1].split(',').map((n) => n.trim()).filter(Boolean)
        const given = args[at.slice(1)]?.[key] ?? names.map((n) => { if (!(n in byName)) throw Error(`${path} ${n}`); return byName[n] })
        visit(path, f(...given))
      } else if (f && typeof f === 'object') walk(f, base[key], path)
      else visit(path, f)
    }
  }
  walk(W, Object.fromEntries(Object.entries(tl).filter(([k]) => !['shake', 'dropped', 'reached', 'isa'].includes(k))), '')
}
test('every caption can be said, in every language, for every kind', () => {
  for (const code of codes) {
    setWika(code)
    expect(W.wika()).toBe(code)
    for (const kind of KINDS) for (const pera of ['PHP', 'JPY', 'HUF']) {
      const c = make(kind, pera, PERA[pera].bills[0])
      setMoney(c)
      every(c, (path, said) => {
        const text = JSON.stringify(said) ?? ''
        expect(text, `${code} ${path}`).not.toMatch(/undefined|NaN|\[object|=>|null/)
        expect(text, `${code} ${path}`).not.toMatch(/[^.]\.\.(?!\.)|。。|\.。/) // two full stops after a short date
      })
    }
  }
})

test('the name for an alkansya without one is the same in the list and in the file', () => {
  for (const code of codes) expect(LANGUAGES[code].noName, code).toBe(files[code].SETUP.noName)
  expect(new Set(codes.map((x) => LANGUAGES[x].noName)).size).toBe(codes.length)
})

test('captions on small places stay short', () => {
  for (const code of codes) {
    const f = files[code]
    expect(f.APP.start.length, code).toBeLessThanOrEqual(20)
    expect(f.APP.restore.length, code).toBeLessThanOrEqual(36)
    for (const [, name] of f.TABS) expect(name.length, `${code} ${name}`).toBeLessThanOrEqual(13)
  }
})

test('an unknown language or none is Tagalog, and what a language leaves out would be too', () => {
  setWika('en')
  expect(W.SETTINGS.sound).toBe('Music and sounds')
  setWika('xx')
  expect(W.SETTINGS.sound).toBe('Musika at tunog')
  setWika()
  expect(W.KINDS.board.what).toContain('₱1\u00a0hanggang\u00a0₱100')
  expect(['Basta ipon', 'Just saving', 'Ipon'].map(isUnnamed)).toEqual([true, true, false])
})

test('no line comes back before the others had their turn', () => {
  for (const code of Object.keys(LANGUAGES)) {
    setWika(code)
    const length = LANGUAGES[code].load ? 16 : 43
    const lines = Array.from({ length }, (_, i) => W.dropped(20, i + 1, 0))
    expect(new Set(lines).size, code).toBe(length)
  }
})

test('amounts in every currency can be written and read back', () => {
  for (const pera of Object.keys(PERA)) {
    setMoney({ pera })
    const { whole, most, least, step } = PERA[pera]
    for (const a of whole ? [1250, 45000] : [1250.5, 1250, 45000]) expect(readAmount(peso(a)), `${pera} ${peso(a)}`).toBe(a)
    expect([readAmount('0'), readAmount(String(most + 1)), readAmount('$x')]).toEqual([null, null, null])
    expect(readAmount(String(most))).toBe(most)
    expect(readAmount(String(least)), pera).toBe(least)
    expect(numero({ kind: 'board', pera }, 100)).toBe(100 * step)
    for (const bill of PERA[pera].bills) expect(onBill(bill).length, pera).toBeLessThanOrEqual(8)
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

test('loose money of every currency is worth what went in, in coins and bills there are', () => {
  for (const pera of Object.keys(PERA)) {
    const { whole, step, first, none } = PERA[pera]
    let c = makeChallenge({ name: 'A', kind: 'same', freq: 'weekly', amount: first.same, start: '2027-01-02', pera }, 1)
    for (const a of [1, 3, 7, 20, 55].map((n) => n * step).concat(whole ? [] : [.5, .25, .25])) c = addMoney(c, 'extra', a, '2027-01-02')
    const pieces = barya(c)
    expect(Math.round(pieces.reduce((a, p) => a + p.cents, 0)), pera).toBe(Math.round(total(c) * 100))
    for (const p of pieces) if (!p.many) expect(none, pera).not.toContain(p.cents / 100)
  }
})

test('a yen on the Kahon is ten yen, and the tansan are as hard to get as in pesos', () => {
  const box = makeChallenge({ name: 'A', kind: 'board', start: '2027-01-02', pera: 'JPY' }, 1)
  expect(box.goal).toBe(50500)
  setMoney(box)
  expect([W.isa(box, 7), W.HOME.board]).toEqual(['Numero 70', '¥10 hanggang ¥1,000'])
  const got = (amount) => tansan({ active: addMoney(makeChallenge({ name: 'A', kind: 'same', freq: 'weekly', amount: 500, start: '2027-01-02', pera: 'JPY' }, 1), 'extra', amount, '2027-01-02'), past: [] }, '2027-01-02').filter((t) => t.got).map((t) => t.id)
  expect(got(1000)).not.toContain('libo')
  expect(got(10000)).toContain('libo')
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

test('every page opens in every language with an old record, and nothing in the record changes', async () => {
  const s = JSON.parse(v1)
  for (const code of codes) {
    localStorage.setItem('puno', JSON.stringify({ ...s, settings: { ...s.settings, wika: code } }))
    location.hash = ''
    open()
    await act(async () => {})
    expect(document.documentElement.lang).toBe(LANGUAGES[code].lang)
    expect(document.documentElement.dir).toBe(LANGUAGES[code].dir ?? 'ltr')
    expect(document.title).toBe(LANGUAGES[code].title)
    for (const page of ['', 'tansan', 'history', 'settings', 'new', 'same', 'growing', 'board', 'bill', 'dates', 'bottle', '']) {
      await go(page)
      expect(document.body.textContent, `${code} ${page}`).not.toMatch(/undefined|NaN|\[object/)
      expect(document.body.textContent.length, `${code} ${page}`).toBeGreaterThan(40)
    }
    expect(document.body.textContent).toContain('₱')
    expect(saved().active, code).toEqual(s.active)
    expect(saved().past, code).toEqual(s.past)
  }
}, 40000)

test('going to a language read from the right and back', () => {
  setWika('en')
  expect(W.pakaliwa()).toBe(false)
  setWika('ar')
  expect([W.pakaliwa(), W.kuwit()]).toEqual([true, '، '])
  setWika('en')
  expect([W.pakaliwa(), W.kuwit(), fullDay('2027-01-02')]).toEqual([false, ', ', 'Sat, Jan 2, 2027'])
})

test('an alkansya of every kind in every currency opens again', () => {
  for (const pera of Object.keys(PERA)) for (const kind of KINDS) {
    const c = make(kind, pera, PERA[pera].first[kind])
    const back = parse(JSON.stringify({ app: 'puno', v: 1, active: addMoney(c, 'extra', 5 * PERA[pera].step, '2027-01-02'), past: [], settings: {} }))
    expect(back.active.circles, `${pera} ${kind}`).toEqual(c.circles)
  }
})

test('in Thai, which ends a sentence without a dot, two amounts in Settings do not run together', async () => {
  const s = JSON.parse(v1)
  localStorage.setItem('puno', JSON.stringify({ ...s, settings: { ...s.settings, wika: 'th' } }))
  open()
  await go('settings')
  expect(document.querySelector('.banda p').textContent).toMatch(/ · \d/)
})

test('the calendar and the bottle take money in every currency, and a record without one is in pesos', async () => {
  for (const [code, p] of Object.entries(PERA)) {
    expect(p.coins.length, code).toBeGreaterThan(1)
    expect([...p.coins].sort((a, b) => a - b), code).toEqual(p.coins)
    for (const kind of ['dates', 'bottle']) expect(p.first[kind] >= p.least && p.first[kind] <= p.most, `${code} ${kind}`).toBe(true)
    expect(p.bills, code).toContain(p.first.dates)
    for (const q of p.quick.bottle) expect(q >= p.least && q <= p.most, `${code} ${q}`).toBe(true)
    setWika('en'); setMoney({ pera: code })
    location.hash = ''
    localStorage.setItem('puno', JSON.stringify({ app: 'puno', v: 1, active: make('bottle', code, p.first.bottle), past: [], settings: { wika: 'en' } }))
    open()
    await user.click(button(/^Drop some coins/))
    for (const v of p.coins) await user.click(button(`Add ${peso(v)}`))
    const sum = Math.round(p.coins.reduce((a, b) => a + b * 100, 0)) / 100
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: `Drop ${peso(sum)}` }))
    expect(total(saved().active), code).toBe(sum)
  }
  const old = make('dates', undefined, 100)
  delete old.pera
  setMoney(old)
  expect(peso(old.amount)).toBe('₱100')
}, 60000)
