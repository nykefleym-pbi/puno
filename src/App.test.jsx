import { act, cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import App from './App.jsx'
import { googleLink, icsFile, schedule } from './calendar.js'
import { fill, makeChallenge } from './money.js'
import { parse } from './store.js'

const user = userEvent.setup()
const button = (name) => screen.getByRole('button', { name })
const tap = (name) => user.click(button(name))
const go = async (hash) => { await act(async () => { location.hash = hash; window.dispatchEvent(new HashChangeEvent('hashchange')) }) }
const open = async (date) => { // closes the app and opens it again, on that day
  cleanup()
  if (date) vi.setSystemTime(new Date(date + 'T08:00:00'))
  render(<App />)
}
const jar = () => within(screen.getByRole('region', { name: 'Your jar' }))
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
  await user.type(screen.getByLabelText('What is it for?'), 'Beach trip')
  await tap('Start')
  await go('')
}

test('first drop, undo, a double tap, and reopening the app', async () => {
  expect(screen.getByRole('heading', { name: 'Puno' })).toBeTruthy()
  await startWeekly()
  expect(jar().getByText('of ₱27,560, ₱27,560 to go')).toBeTruthy()
  expect(screen.getByText('Due today')).toBeTruthy()
  await tap('Mark as saved')
  expect(jar().getByText('₱20')).toBeTruthy()
  expect(button('Set a reminder')).toBeTruthy()
  expect(document.querySelector('.jar__coin')).toBeTruthy()
  await go('history')
  await go('')
  expect(document.querySelector('.jar__coin')).toBeNull() // the coin drops once, not each time Home opens
  await tap('Undo')
  expect(jar().getByText('₱0')).toBeTruthy()
  await tap('Week 1, ₱20, open, due Sat, Jan 2')
  await open()
  expect(jar().getByText('₱20')).toBeTruthy()
  expect(screen.getByText('Next: Sat, Jan 9')).toBeTruthy()
  // Tapping a filled circle opens it instead of counting twice, and can take the drop back.
  await tap('Week 1, ₱20, saved')
  await tap('Not saved after all')
  expect(jar().getByText('₱0')).toBeTruthy()
})

test('a missed week: fill it late, or move the dates', async () => {
  await startWeekly()
  await tap('Mark as saved')
  await open('2027-01-12')
  expect(screen.getByText('1 open, ₱40')).toBeTruthy()
  await tap('Move my dates')
  const sheet = within(screen.getByRole('dialog'))
  expect(sheet.getByText('Sat, Jan 16, 2027')).toBeTruthy()
  expect(sheet.getByText('Sat, Jan 1, 2028')).toBeTruthy()
  await tap('Move')
  expect(screen.queryByText('1 open, ₱40')).toBeNull()
  expect(button('Week 2, ₱40, open, due Sat, Jan 16')).toBeTruthy()
  await tap('Undo')
  await tap('Mark week 2 as saved, ₱40')
  expect(jar().getByText('₱60')).toBeTruthy()
  expect(screen.queryByText('1 open, ₱40')).toBeNull()
})

test('extra, too much out, and money out', async () => {
  await startWeekly()
  const money = async (choice, amount) => {
    await tap('Add extra or take out')
    await user.click(screen.getByLabelText(choice))
    await user.type(screen.getByLabelText('Amount'), amount)
    await tap('Done')
  }
  await money('Extra saved', '500')
  expect(jar().getByText('₱500')).toBeTruthy()
  await money('Taken out', '501')
  expect(screen.getByRole('alert').textContent).toBe('Your jar has ₱500.')
  await tap('Cancel')
  await money('Taken out', '100.50')
  expect(jar().getByText('₱399.50')).toBeTruthy()
  expect(screen.getByText('0 of 52 drops')).toBeTruthy()
  await go('history')
  expect(screen.getByText('−₱100.50')).toBeTruthy()
})

test('every challenge starts with the plan’s numbers', async () => {
  const plan = () => screen.getByRole('region', { name: 'Your plan' }).textContent
  await go('growing')
  expect(plan()).toContain('₱27,560')
  expect(plan()).toContain('₱4,040, Sat, Dec 4 to Sat, Dec 25')
  await user.click(screen.getByLabelText('Big first'))
  expect(plan()).toContain('₱4,040, Sat, Jan 2 to Sat, Jan 23')
  await go('same')
  expect(plan()).toContain('₱7,300')
  await user.click(screen.getByLabelText(/Bi-weekly/))
  expect(plan()).toContain('24, on the 15th and month-end')
  await user.clear(screen.getByLabelText('Amount each time'))
  expect(button('Start').disabled).toBe(true)
  await go('bill')
  expect(plan()).toContain('₱5,000')
  await tap('Start')
  await go('')
  await tap('Mark as saved')
  expect(jar().getByText('₱50')).toBeTruthy()
})

test('the number board: any number, never late', async () => {
  await go('board')
  await tap('Start')
  await go('')
  await tap('Number 42, open')
  expect(jar().getByText('of ₱5,050, ₱5,008 to go')).toBeTruthy()
  expect(screen.getByText('Saved today: ₱42')).toBeTruthy()
  await open('2027-02-20')
  expect(screen.getByText('Pick any open number')).toBeTruthy()
  expect(screen.queryByText(/ open, ₱/)).toBeNull()
})

test('daily saving shows 30 drops at a time, starting where you are', async () => {
  await go('same')
  await tap('Start')
  await open('2027-02-10')
  expect(screen.getByText('Days 31 to 60')).toBeTruthy()
  await tap('Earlier drops')
  expect(button('Day 1, ₱20, open, due Sat, Jan 2')).toBeTruthy()
  expect(screen.getByText('39 open, ₱780')).toBeTruthy()
})

test('back up, lose everything, restore', async () => {
  await startWeekly()
  await tap('Mark as saved')
  await go('settings')
  await user.click(button(/Back up/))
  const text = await files[0].text()
  localStorage.clear()
  await go('')
  await open()
  expect(screen.getByRole('heading', { name: 'Puno' })).toBeTruthy()
  await user.upload(screen.getByLabelText('Restore a backup'), new File([text], 'b.json', { type: 'application/json' }))
  expect(await screen.findByText('Backup restored')).toBeTruthy()
  expect(jar().getByText('₱20')).toBeTruthy()

  // Over an existing record it asks first, and a wrong file changes nothing.
  await tap('Mark as saved')
  await go('settings')
  const restore = () => screen.getByLabelText(/Restore/)
  await user.upload(restore(), new File(['{"a":1}'], 'x.json', { type: 'application/json' }))
  expect((await screen.findByRole('alert')).textContent).toContain('Nothing was changed')
  await user.upload(restore(), new File([text], 'b.json', { type: 'application/json' }))
  await user.click(await screen.findByRole('button', { name: 'Keep what’s here' }))
  await go('')
  expect(jar().getByText('₱60')).toBeTruthy()
  await go('settings')
  await user.upload(restore(), new File([text], 'b.json', { type: 'application/json' }))
  await user.click(await screen.findByRole('button', { name: 'Replace' }))
  await go('')
  expect(jar().getByText('₱20')).toBeTruthy()
})

test('stop, go on later, and delete', async () => {
  await startWeekly()
  await tap('Mark as saved')
  await go('settings')
  await user.click(button(/Stop this challenge/))
  await go('')
  expect(screen.getByRole('heading', { name: 'Ready for another?' })).toBeTruthy()
  await go('history')
  await user.click(button(/Beach trip/))
  await tap('Go on with this challenge')
  await go('')
  expect(jar().getByText('₱20')).toBeTruthy()
  await go('settings')
  await tap('Delete this challenge')
  await tap('Keep it')
  await tap('Delete this challenge')
  await tap('Delete challenge')
  await go('')
  expect(screen.getByRole('heading', { name: 'Puno' })).toBeTruthy()
})

test('filling the last circle shows the full jar', async () => {
  await go('same')
  await user.click(screen.getByLabelText(/Monthly/))
  await tap('Start')
  await go('')
  for (let i = 0; i < 12; i++) await tap('Mark as saved')
  expect(screen.getByRole('heading', { name: 'Your jar is full' })).toBeTruthy()
  expect(screen.getByText('₱240')).toBeTruthy()
  await tap('Finish this challenge')
  await go('history')
  expect(screen.getByText('₱240 of ₱240, finished')).toBeTruthy()
})

test('after the last date, an open circle can still be filled or left', async () => {
  await go('same')
  await user.click(screen.getByLabelText(/Monthly/))
  await tap('Start')
  await go('')
  for (let i = 0; i < 11; i++) await tap('Mark as saved')
  await open('2028-01-05')
  expect(screen.getByText('Open since Thu, Dec 2')).toBeTruthy()
  await tap('Finish with ₱220')
  await go('history')
  expect(screen.getByText('₱220 of ₱240, finished')).toBeTruthy()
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
  expect(ics).toContain('SUMMARY:Ipon for Trip\\, Bohol\r\n')
  expect(ics).toContain('DTSTART:20270102T200000\r\n')
  expect(Math.max(...ics.split('\r\n').map((l) => new TextEncoder().encode(l).length))).toBeLessThanOrEqual(75)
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
