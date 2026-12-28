import { act, cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import App from './App.jsx'
import { googleLink, icsFile, schedule } from './calendar.js'
import { fill, makeChallenge } from './money.js'
import { parse } from './store.js'
import v1 from './v1-record.json?raw'

const user = userEvent.setup()
const drop = () => user.click(screen.getByRole('button', { name: /^(Ihulog|Itago) ang ₱/ })) // the main button
const button = (name) => screen.getByRole('button', { name })
const tap = (name) => user.click(button(name))
const go = async (hash) => { await act(async () => { location.hash = hash; window.dispatchEvent(new HashChangeEvent('hashchange')) }) }
const open = async (date) => { // closes the app and opens it again, on that day
  cleanup()
  if (date) vi.setSystemTime(new Date(date + 'T08:00:00'))
  render(<App />)
}
const jar = () => within(screen.getByRole('region', { name: 'Ang alkansya mo' }))
let files

beforeEach(async () => {
  vi.useFakeTimers({ toFake: ['Date'] })
  localStorage.clear()
  location.hash = ''
  files = []
  URL.createObjectURL = (blob) => { files.push(blob); return 'blob:x' }
  URL.revokeObjectURL = () => {}
  HTMLAnchorElement.prototype.click = () => {}
  await open('2027-01-02')
})
afterEach(() => { cleanup(); vi.useRealTimers() })

const startWeekly = async () => {
  await go('growing')
  await user.type(screen.getByLabelText('Mag-iipon ako para...'), 'Beach trip')
  await tap('Simulan na!')
  await go('')
}

test('first drop, a double tap, the pop-up that follows it, and reopening the app', async () => {
  expect(screen.getByRole('heading', { name: 'Aking alkansyang digital' })).toBeTruthy()
  await startWeekly()
  expect(jar().getByText('Target').textContent).toBe('Target ₱27,560')
  expect(jar().getByText('Week 1 - 30 of 52')).toBeTruthy()
  expect(screen.getByText('Week 1, ngayon')).toBeTruthy()
  expect(document.querySelector('.is-waiting')).toBeTruthy() // the hand waits at the slot
  await drop()
  expect(jar().getByText('₱20')).toBeTruthy()
  expect(within(screen.getByRole('main')).getByText(/^₱20, pasok!/)).toBeTruthy() // in the line under the name
  expect(document.querySelector('.ip-toast')).toBeNull()
  expect(document.querySelector('.is-waiting')).toBeNull() // nothing is due, so it is gone
  for (const gone of ['Bawiin', 'Maglagay ng paalala', 'Mga naunang hulog']) expect(screen.queryByRole('button', { name: gone })).toBeNull()
  expect(screen.queryByText(/Kulang pa ng|Susunod na tansan|Bagong tansan|I.tap kapag/)).toBeNull()
  // the reminder and the home screen come once, in a pop-up of their own
  expect(await screen.findByRole('dialog', { name: 'Para hindi makalimutan' }, { timeout: 4000 })).toBeTruthy()
  await tap('Mamaya na')
  expect(screen.queryByRole('dialog')).toBeNull()
  await open()
  expect(jar().getByText('₱20')).toBeTruthy()
  expect(screen.getByText('Week 2, Sat, Jan 9')).toBeTruthy()
  await new Promise((r) => setTimeout(r, 1100))
  expect(screen.queryByRole('dialog')).toBeNull()
  // Tapping a filled number shows it instead of counting twice. Only its day can change, and there is no way to take it back.
  await tap('Week 1, ₱20, naihulog na')
  const sheet = within(screen.getByRole('dialog', { name: 'Week 1' }))
  expect(sheet.getAllByRole('button').map((x) => x.textContent)).toEqual(['Cancel', 'I-save'])
  await user.clear(sheet.getByLabelText('Kailan?'))
  await user.type(sheet.getByLabelText('Kailan?'), '2027-01-01')
  await tap('I-save')
  await go('history')
  expect(button(/^Week 1 *Fri, Jan 1/)).toBeTruthy()
})

test('a missed week: fill it late, or move the dates', async () => {
  await startWeekly()
  await drop()
  await open('2027-01-12')
  expect(screen.getByText('1 hulog ang naiwan: ₱40')).toBeTruthy()
  await tap('Iusog ang mga petsa')
  const sheet = within(screen.getByRole('dialog'))
  expect(sheet.getByText('Sat, Jan 16, 2027')).toBeTruthy()
  expect(sheet.getByText('Sat, Jan 1, 2028')).toBeTruthy()
  await tap('Iusog')
  expect(screen.queryByText('1 hulog ang naiwan: ₱40')).toBeNull()
  expect(button('Week 2, ₱40, hindi pa, Sat, Jan 16')).toBeTruthy()
})

test('a missed week, filled late', async () => {
  await startWeekly()
  await drop()
  await open('2027-01-12')
  await tap('Ihulog ang Week 2, ₱40')
  expect(jar().getByText('₱60')).toBeTruthy()
  expect(screen.queryByText('1 hulog ang naiwan: ₱40')).toBeNull()
})

test('dagdag lies loose under the numbers; sungkit takes that first, then the newest numbers', async () => {
  await startWeekly()
  await drop()
  await drop()
  const money = async (choice, amount) => {
    await tap('Dagdag o sungkit')
    await user.click(screen.getByLabelText(choice))
    await user.type(screen.getByLabelText('Magkano?'), amount)
    await tap('I-save')
  }
  expect(screen.queryByRole('img', { name: /^Dagdag/ })).toBeNull()
  await money('Dagdag hulog', '500')
  expect(jar().getByText('₱560')).toBeTruthy()
  expect(screen.getByRole('img', { name: 'Dagdag: ₱500' }).children.length).toBeGreaterThan(1)
  await money('May sinungkit', '561')
  expect(screen.getByRole('alert').textContent).toBe('₱560 lang ang laman ng alkansya.')
  await tap('Cancel')
  await money('May sinungkit', '100.50')
  expect(jar().getByText('₱459.50')).toBeTruthy()
  expect(screen.getByRole('img', { name: 'Dagdag: ₱399.50' })).toBeTruthy()
  expect(button('Week 2, ₱40, naihulog na')).toBeTruthy()
  await money('May sinungkit', '409.50')
  expect(jar().getByText('₱50')).toBeTruthy()
  expect(button('Week 1, ₱20, naihulog na')).toBeTruthy()
  expect(button('Week 2, ₱40, hindi pa, Sat, Jan 9')).toBeTruthy()
  expect(screen.getByRole('img', { name: 'Dagdag: ₱30' })).toBeTruthy()
  await drop() // week 2 again: the record with both is still a good one
  await open()
  expect(jar().getByText('₱90')).toBeTruthy()
  await go('history')
  expect(screen.getByText('−₱409.50')).toBeTruthy()
  expect(screen.getAllByRole('button', { name: /^2 *Week 2|^Week 2/ })).toHaveLength(2)
})

test('the 365-day challenge in a mixed order keeps its amounts', async () => {
  const next = () => screen.getByRole('button', { name: /^Ihulog ang ₱/ }).textContent
  await go('growing')
  await user.click(screen.getByLabelText('Daily'))
  await user.click(screen.getByLabelText('Halo-halo'))
  expect(screen.getByText(/₱1 hanggang ₱365, hindi sunod-sunod/)).toBeTruthy()
  await tap('Simulan na!')
  await go('')
  const amount = next()
  expect(amount).toContain('Day 1, ngayon')
  await open() // the record is read back and checked
  expect(next()).toBe(amount)
  await drop()
  await go('settings')
  expect(screen.getByText(/1 sa 365 hulog/)).toBeTruthy()
})

test('a new tansan waits in its own tab, and money from skipped spending keeps its reason', async () => {
  await startWeekly()
  await drop()
  expect(screen.queryByText(/tansan:/)).toBeNull()
  await go('tansan')
  expect(screen.getByRole('heading', { name: '1 sa 12 ang nakuha mo' })).toBeTruthy()
  expect(screen.getAllByRole('img', { name: 'Nakuha na' })).toHaveLength(1)
  expect(screen.getByRole('link', { name: /Susunod na tansan: Pitong sunod/ }).textContent).toContain('6 hulog na lang')
  await go('home')
  await tap('Dagdag o sungkit')
  await user.type(screen.getByLabelText('Magkano?'), '120')
  await tap('Nagbaon')
  await tap('I-save')
  expect(screen.getByText('Nagbaon: ₱120, pasok!')).toBeTruthy()
  await open() // the reason is part of the record
  await go('history')
  expect(screen.getByText('Nagbaon')).toBeTruthy()
})

test('every challenge starts with the plan’s numbers', async () => {
  const plan = () => screen.getByRole('region', { name: 'Aking pangako' }).textContent
  await go('growing')
  expect(plan()).toContain('₱27,560')
  await user.click(screen.getByLabelText('Malaki'))
  expect(screen.getByText('Week 1: ₱1,040. Week 52: ₱20.')).toBeTruthy()
  await user.click(screen.getByLabelText('Daily'))
  expect(plan()).toContain('₱66,795')
  expect(screen.getByText('Day 1: ₱365. Day 365: ₱1.')).toBeTruthy()
  await go('same')
  expect(plan()).toBe('Aking pangakoAko’y makaka-ipon ng₱7,300Para panggastos sa…Uumpisahan ko saSat, Jan 2, 2027At matatapos saSat, Jan 1, 2028Skedyul ng Hulog365, araw-araw')
  await user.type(screen.getByLabelText('Mag-iipon ako para...'), 'Bagong phone')
  expect(plan()).toContain('Para panggastos saBagong phone')
  expect(button('₱20').getAttribute('aria-pressed')).toBe('true')
  await user.click(screen.getByLabelText(/Bi-weekly/))
  expect(plan()).toContain('24, tuwing 15 at katapusan')
  await user.clear(screen.getByLabelText('Maghuhulog ako ng halagang...'))
  expect(button('Simulan na!').disabled).toBe(true)
  await go('growing')
  expect(screen.getByLabelText('Ang pinakamaliit na mahuhulog ko ay...')).toBeTruthy()
  expect(screen.getByRole('group', { name: 'Gusto kong maghulog umpisa sa...' })).toBeTruthy()
  expect(screen.getByLabelText('Uumpisahan kong maghulog sa...')).toBeTruthy()
  expect(plan()).not.toContain('Pinakamabigat')
  await go('bill')
  expect(plan()).toContain('₱5,000')
  for (const [bill, goal] of [['₱20', '₱2,000'], ['₱100', '₱10,000'], ['₱500', '₱50,000'], ['₱1,000', '₱100,000'], ['₱50', '₱5,000']]) {
    await user.click(button(bill))
    expect(button(bill).getAttribute('aria-pressed')).toBe('true')
    expect(plan()).toContain(goal)
  }
  await tap('Simulan na!')
  await go('')
  await drop()
  expect(jar().getByText('₱50')).toBeTruthy()
  await go('history')
  expect(button(/^Tago 1/)).toBeTruthy()
})

test('choosing an alkansya: all four are there, and a tap opens that one', async () => {
  await go('pick')
  const four = ['Lata', 'Kawayan', 'Kahon', 'Porselanang Baboy'].map((name) => screen.getByRole('link', { name: new RegExp(`^${name}`) }))
  expect(four.map((a) => a.getAttribute('href'))).toEqual(['#same', '#growing', '#board', '#bill'])
})

test('the number board: any number, never late', async () => {
  await go('board')
  await tap('Simulan na!')
  await go('')
  await tap('Numero 26 - 50')
  await tap('Numero 42, hindi pa')
  expect(jar().getByText('₱42')).toBeTruthy()
  expect(screen.getByText('Naihulog ngayon: ₱42')).toBeTruthy()
  await open('2027-02-20')
  expect(screen.getByText('Pumili ng numero')).toBeTruthy()
  expect(screen.queryByText(/ang naiwan/)).toBeNull()
})

test('daily saving shows 30 drops at a time, starting where you are; the i explains the rest', async () => {
  await go('same')
  await tap('Simulan na!')
  await open('2027-02-10')
  expect(jar().getByText('Day 31 - 60 of 365')).toBeTruthy()
  await tap('Day 1 - 30')
  expect(jar().getByText('Day 1 - 30 of 365')).toBeTruthy()
  expect(button('Day 1, ₱20, hindi pa, Sat, Jan 2')).toBeTruthy()
  expect(screen.getByText('39 hulog ang naiwan: ₱780')).toBeTruthy()
  await tap('Paano gamitin ang alkansya')
  const sheet = within(screen.getByRole('dialog'))
  expect(sheet.getByText('Mag-swipe')).toBeTruthy()
  expect(sheet.getByText('0 sa 365 hulog')).toBeTruthy()
})

test('back up, lose everything, restore', async () => {
  await startWeekly()
  await drop()
  await go('settings')
  await user.click(button(/Mag-backup/))
  const text = await files[0].text()
  localStorage.clear()
  await go('')
  await open()
  expect(screen.getByRole('heading', { name: 'Aking alkansyang digital' })).toBeTruthy()
  await user.upload(screen.getByLabelText('May dati ka nang ipon? Ibalik natin.'), new File([text], 'b.json', { type: 'application/json' }))
  expect(await screen.findByText('Naibalik na ang backup.')).toBeTruthy()
  expect(jar().getByText('₱20')).toBeTruthy()

  // Over an existing record it asks first, and a wrong file changes nothing.
  await drop()
  await go('settings')
  const restore = () => screen.getByLabelText(/Ibalik ang backup/)
  await user.upload(restore(), new File(['{"a":1}'], 'x.json', { type: 'application/json' }))
  expect((await screen.findByRole('alert')).textContent).toContain('Walang nabago')
  await user.upload(restore(), new File([text], 'b.json', { type: 'application/json' }))
  await user.click(await screen.findByRole('button', { name: 'Itira ang nandito' }))
  await go('')
  expect(jar().getByText('₱60')).toBeTruthy()
  await go('settings')
  await user.upload(restore(), new File([text], 'b.json', { type: 'application/json' }))
  await user.click(await screen.findByRole('button', { name: 'Palitan' }))
  await go('')
  expect(jar().getByText('₱20')).toBeTruthy()
})

test('stop, go on later, and delete', async () => {
  await startWeekly()
  await drop()
  await go('settings')
  await user.click(button(/Ipahinga ang challenge/))
  await go('')
  expect(screen.getByRole('heading', { name: 'Isa pa?' })).toBeTruthy()
  await go('history')
  await user.click(button(/Beach trip/))
  await tap('Ituloy ang hulog')
  await go('')
  expect(jar().getByText('₱20')).toBeTruthy()
  await go('settings')
  await tap('Burahin ang challenge')
  await tap('Huwag')
  await tap('Burahin ang challenge')
  await tap('Burahin')
  await go('')
  expect(screen.getByRole('heading', { name: 'Aking alkansyang digital' })).toBeTruthy()
})

test('filling the last circle: the alkansya is full, gets opened, then goes to the listahan', async () => {
  await go('same')
  await user.click(screen.getByLabelText(/Monthly/))
  await tap('Simulan na!')
  await go('')
  for (let i = 0; i < 12; i++) await drop()
  expect(screen.getByRole('heading', { name: 'Punô na!' })).toBeTruthy()
  expect(screen.getByText('₱240')).toBeTruthy()
  await tap('Buksan ang lata!')
  expect(document.activeElement.textContent).toBe('Heto na!')
  await tap('Tapusin ang challenge')
  await go('history')
  expect(screen.getByText('₱240 sa ₱240, tapos na')).toBeTruthy()
})

test('after the last date, an open circle can still be filled or left', async () => {
  await go('same')
  await user.click(screen.getByLabelText(/Monthly/))
  await tap('Simulan na!')
  await go('')
  for (let i = 0; i < 11; i++) await drop()
  await open('2028-01-05')
  expect(screen.getByText('Month 12, Thu, Dec 2')).toBeTruthy()
  await tap('Tapusin na sa ₱220')
  await tap('Huwag muna') // it asks first, because this cannot be taken back
  await tap('Tapusin na sa ₱220')
  await tap('Tapusin na')
  await go('history')
  expect(screen.getByText('₱220 sa ₱240, tapos na')).toBeTruthy()
})

test('reminders', () => {
  const make = (kind, freq, start = '2027-01-02') => makeChallenge({ name: 'Trip, Bohol', kind, freq, amount: 20, start }, 7)
  const rule = (c, today) => schedule(c, today)
  expect(rule(make('growing', 'weekly'), '2027-01-02')).toEqual({ first: '2027-01-02', rule: 'FREQ=WEEKLY;COUNT=52' })
  expect(rule(fill(make('growing', 'weekly'), 1, '2027-01-02'), '2027-01-03')).toEqual({ first: '2027-01-09', rule: 'FREQ=WEEKLY;COUNT=51' })
  expect(rule(make('same', 'semi'), '2027-01-02')).toEqual({ first: '2027-01-15', rule: 'FREQ=MONTHLY;BYMONTHDAY=15,-1;COUNT=24' })
  expect(rule(make('same', 'monthly', '2027-01-30'), '2027-01-02').rule).toBe('FREQ=MONTHLY;BYMONTHDAY=28,29,30;BYSETPOS=-1;COUNT=12')
  expect(rule(make('board', 'daily'), '2027-01-02').rule).toBe('FREQ=DAILY;COUNT=100')
  const link = new URL(googleLink(make('growing', 'weekly'), '2027-01-02', '23:50', 'https://puno.example'))
  expect(link.searchParams.get('dates')).toBe('20270102T235000/20270102T235900')
  expect(link.searchParams.get('recur')).toBe('RRULE:FREQ=WEEKLY;COUNT=52')
  const ics = icsFile(make('growing', 'weekly'), '2027-01-02', '20:00', 'https://puno.example')
  expect(ics).toContain('SUMMARY:Hulog para sa Trip\\, Bohol\r\n')
  expect(ics).toContain('DTSTART:20270102T200000\r\n')
  expect(Math.max(...ics.split('\r\n').map((l) => new TextEncoder().encode(l).length))).toBeLessThanOrEqual(75)
})

test('a record from the first version opens unchanged in this one', async () => {
  localStorage.setItem('puno', v1)
  await open('2026-12-27')
  expect(screen.getByRole('heading', { name: 'My ipon' })).toBeTruthy()
  expect(jar().getByText('₱459.50')).toBeTruthy()
  expect(button('Week 2, ₱40, naihulog na')).toBeTruthy()
  expect(button('Week 3, ₱60, hindi pa, Sat, Dec 26')).toBeTruthy()
  expect(JSON.parse(localStorage.getItem('puno'))).toEqual(JSON.parse(v1))
  await go('history')
  expect(screen.getByText('₱500 sa ₱6,000, nakapahinga')).toBeTruthy()
})

test('a damaged backup is refused', () => {
  const good = { app: 'puno', v: 1, past: [], settings: {}, active: makeChallenge({ name: 'A', kind: 'bill', freq: 'weekly', amount: 50, start: '2027-01-02' }, 1) }
  expect(parse(JSON.stringify(good)).active.name).toBe('A')
  const bad = (edit) => { const s = structuredClone(good); edit(s.active); return () => parse(JSON.stringify(s)) }
  expect(bad((c) => { c.kind = 'loan' })).toThrow()
  expect(bad((c) => { c.circles[3].amount = '50' })).toThrow()
  expect(bad((c) => { c.entries = [{ id: 1, type: 'drop', n: 500, amount: 50, date: '2027-01-02' }] })).toThrow()
  expect(bad((c) => { c.entries = [{ id: 1, type: 'out', n: null, amount: 50, date: '2027-01-02' }] })).toThrow()
  expect(() => parse('not json')).toThrow()
})
