import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import App from './App.jsx'
import { googleLink, icsFile, schedule } from './calendar.js'
import { fill, makeChallenge } from './money.js'
import { dala, parse, resume, running, salubong, shelve, start } from './store.js'
import v1 from './v1-record.json?raw'

const user = userEvent.setup()
const drop = () => user.click(screen.getByRole('button', { name: /^(Ihulog|Itago|Idikit) ang ₱/ })) // the main button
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
  delete window.showSaveFilePicker
  files = []
  URL.createObjectURL = (blob) => { files.push(blob); return 'blob:x' }
  URL.revokeObjectURL = () => {}
  HTMLAnchorElement.prototype.click = () => {}
  await open('2027-01-02')
})
afterEach(() => { cleanup(); vi.useRealTimers() })

// Starts what is set up, and gives it the reminder that every alkansya needs.
const begin = async () => {
  await tap('Simulan na!')
  await go('')
  await user.click(within(screen.getByRole('dialog', { name: 'Simula na!' })).getByRole('button', { name: 'Isara' })) // the card of the first day
  await user.click(await screen.findByRole('link', { name: 'Idagdag sa Google Calendar' }, { timeout: 3000 }))
  await tap('Oo, naka-set na')
}
const startWeekly = async (name = 'Beach trip') => {
  await go('growing')
  await user.type(screen.getByLabelText('Mag-iipon ako para...'), name)
  await begin()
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
  expect(within(screen.getByRole('main')).getByText('₱20 pasok! Shopee, wag ka muna!')).toBeTruthy() // in the line under the name
  expect(document.querySelector('.ip-toast')).toBeNull()
  expect(document.querySelector('.is-waiting')).toBeNull() // nothing is due, so it is gone
  for (const gone of ['Bawiin', 'Maglagay ng paalala', 'Mga naunang hulog']) expect(screen.queryByRole('button', { name: gone })).toBeNull()
  expect(screen.queryByText(/Kulang pa ng|Susunod na tansan|Bagong tansan|I.tap kapag/)).toBeNull()
  // the home screen comes up once, in a pop-up of its own
  expect(await screen.findByRole('dialog', { name: 'Ilagay sa home screen' }, { timeout: 4000 })).toBeTruthy()
  await tap('Mamaya na')
  expect(screen.queryByRole('dialog')).toBeNull()
  await open()
  expect(jar().getByText('₱20')).toBeTruthy()
  expect(screen.getByText('Week 2, Sat, Jan 9')).toBeTruthy()
  await new Promise((r) => setTimeout(r, 1100))
  expect(screen.queryByRole('dialog')).toBeNull()
  // Tapping a filled number shows it instead of counting twice.
  await tap('Week 1, ₱20, naihulog na')
  const sheet = within(screen.getByRole('dialog', { name: 'Week 1' }))
  expect(sheet.getAllByRole('button').map((x) => x.textContent)).toEqual(['Cancel', 'Burahin', 'I-save'])
  await user.clear(sheet.getByLabelText('Kailan?'))
  await user.type(sheet.getByLabelText('Kailan?'), '2027-01-01')
  await tap('I-save')
  await go('history')
  expect(button(/^Week 1 *Fri, Jan 1, 8:00 AM/)).toBeTruthy()
}, 10000) // it waits for two pop-ups, and that no third one comes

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
  await begin()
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
  expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['Pumili rito', 'Naglakad na lang', 'Nagbaon na lang', 'Nagkabonus', 'Nagpart-time', 'Diet ako eh', 'Mukhang may di nabayarang bill', 'Iba'])
  await user.type(screen.getByLabelText('Magkano?'), '120')
  await user.selectOptions(screen.getByLabelText('Nakatipid sa...'), 'Nagbaon na lang')
  await tap('I-save')
  expect(screen.getByText('₱100 na! Uy, may progress!')).toBeTruthy() // said once, in place of what went in
  await tap('Dagdag o sungkit')
  await user.type(screen.getByLabelText('Magkano?'), '35')
  await user.selectOptions(screen.getByLabelText('Nakatipid sa...'), 'Iba')
  await user.type(screen.getByRole('textbox', { name: 'Nakatipid sa...' }), 'Hindi nag-milk tea')
  await tap('I-save')
  expect(screen.getByText('Hindi nag-milk tea: ₱35, pasok!')).toBeTruthy()
  await open() // the reason is part of the record
  await go('history')
  expect(screen.getByText('Nagbaon na lang')).toBeTruthy()
  expect(screen.getByText('Hindi nag-milk tea')).toBeTruthy()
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
  await begin()
  await drop()
  expect(jar().getByText('₱50')).toBeTruthy()
  await go('history')
  expect(button(/^Tago 1/)).toBeTruthy()
})

test('choosing an alkansya: all six are there, and a tap opens that one', async () => {
  await go('pick')
  const all = ['Lata', 'Kawayan', 'Kahon', 'Porselanang Baboy', 'Lumang Kalendaryo', 'Plastic na Bote'].map((name) => screen.getByRole('link', { name: new RegExp(`^${name}`) }))
  expect(all.map((a) => a.getAttribute('href'))).toEqual(['#same', '#growing', '#board', '#bill', '#dates', '#bottle'])
})

test('the calendar: a bill on each date, today first, any date with a tap, and a page for every month', async () => {
  await go('dates')
  await user.click(screen.getByLabelText('3 buwan'))
  await tap('₱50')
  await begin()
  expect(screen.getAllByRole('button', { name: /, hindi pa/ })).toHaveLength(30) // January from the 2nd on
  await drop()
  expect(jar().getByText('₱50')).toBeTruthy()
  await tap(/Jan 10, ₱50, hindi pa/)
  expect(jar().getByText('₱100')).toBeTruthy()
  const page = (name) => screen.getByLabelText(new RegExp(name)).closest('.buwanan')
  await open('2027-02-01')
  expect(button(/Feb 1, ₱50, hindi pa/)).toBeTruthy()
  expect([page('Jan 10,'), page('Feb 1,'), page('Mar 1,')].map((x) => x.style.visibility)).toEqual(['hidden', 'visible', 'hidden'])
  const at = (y) => ({ touches: [{ clientX: 100, clientY: y }], cancelable: true }), swipe = (from, to) => { const x = page('Feb 1,').parentElement; fireEvent.touchStart(x, at(from)); fireEvent.touchMove(x, at((from + to) / 2)); fireEvent.touchMove(x, at(to)); fireEvent.touchEnd(x) }
  swipe(500, 100) // up: the next month is under it
  expect(button(/Mar 1, ₱50, hindi pa/)).toBeTruthy()
  swipe(100, 500) // and down lays it back
  expect(button(/Feb 1, ₱50, hindi pa/)).toBeTruthy()
  // where things move: the hand goes to a date and sticks the bill, and peels one off again; every step is one that a browser takes
  const hand = []
  Element.prototype.animate = function (frames, options) {
    const at = (Array.isArray(frames) ? frames : []).map((f) => f.offset).filter((x) => x !== undefined)
    if (!(options.duration > 0) || at.some((x, i) => !(x >= 0 && x <= 1) || x < at[i - 1]) || /NaN|undefined|Infinity/.test(JSON.stringify([frames, options]))) throw new Error(`bad frames: ${JSON.stringify([frames, options])}`)
    if (this.className.startsWith?.('kamay')) hand.push(frames.length)
    return { cancel() {}, pause() {}, play() {}, currentTime: 0 }
  }
  try {
    await drop()
    expect(hand.at(-1)).toBeGreaterThan(5)
    const before = hand.length
    await tap('Dagdag o sungkit')
    await user.click(screen.getByLabelText('May sinungkit'))
    await user.type(screen.getByLabelText('Magkano?'), '100')
    await tap('I-save')
    expect(hand.length).toBeGreaterThan(before)
    expect(jar().getByText('₱50')).toBeTruthy()
  } finally { delete Element.prototype.animate }
  await go('history')
  expect(button(/Jan 10/)).toBeTruthy()
})

test('the bottle: coins are counted and dropped, it fills up to its target, and it is never late', async () => {
  await go('bottle')
  await user.clear(screen.getByLabelText('Ang target kong mapuno ay...'))
  await user.type(screen.getByLabelText('Ang target kong mapuno ay...'), '100')
  await begin()
  const count = async (value, many) => { await tap(/^Maghulog ng barya/); const box = screen.getByLabelText(`Ilang ₱${value}?`); await user.clear(box); await user.type(box, String(many)) }
  await count(5, 7)
  await tap('Dagdagan ang ₱1')
  await tap('Ihulog ang ₱36')
  expect(jar().getByText('₱36')).toBeTruthy()
  await open('2027-03-02')
  expect(jar().getByText('₱36')).toBeTruthy()
  expect(screen.queryByText(/ang naiwan/)).toBeNull()
  await count(20, 4)
  await tap('Ihulog ang ₱80')
  expect(screen.queryByRole('button', { name: /^Maghulog ng barya/ })).toBeNull() // it is full
})

test('the number board: any number, never late', async () => {
  await go('board')
  await begin()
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
  await begin()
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
  await tap('Hindi') // a browser that only downloads cannot tell, so the app asks
  expect(button(/Wala pang backup/)).toBeTruthy()
  await user.click(button(/Mag-backup/))
  await tap('Oo, naka-save na')
  expect(button(/Huling backup: Sat, Jan 2, 2027/)).toBeTruthy()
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

test('a backup counts only once the file is saved', async () => {
  await startWeekly()
  await go('settings')
  window.showSaveFilePicker = async () => { throw new DOMException('no', 'AbortError') }
  await user.click(button(/Mag-backup/))
  expect(button(/Wala pang backup/)).toBeTruthy()
  let text = ''
  window.showSaveFilePicker = async () => ({ createWritable: async () => ({ write: async (t) => { text = t }, close: async () => {} }) })
  await user.click(button(/Mag-backup/))
  expect(await screen.findByText('Na-save ang backup.')).toBeTruthy()
  expect(button(/Huling backup: Sat, Jan 2, 2027/)).toBeTruthy()
  expect(parse(text).active.name).toBe('Beach trip')
  expect(files).toHaveLength(0)
})

test('the reminder has to be set, and the app asks whether it was', async () => {
  await go('growing')
  await tap('Simulan na!')
  await go('')
  await tap('Isara')
  const sheet = within(await screen.findByRole('dialog', { name: 'Paalala' }, { timeout: 3000 }))
  expect(sheet.getByText('Magdadagdag tayo ng paalala sa calendar ng phone mo para sa hulog ng Basta ipon, simula Sat, Jan 2, 2027.')).toBeTruthy()
  expect(sheet.queryByRole('button', { name: /Isara|Cancel|Mamaya/ })).toBeNull()
  expect(sheet.queryByRole('button', { name: 'May paalala na ako nito' })).toBeNull()
  await user.click(sheet.getByRole('button', { name: 'Ibang calendar app' }))
  expect(await files[0].text()).toContain('BEGIN:VEVENT')
  await open() // it was not answered, so it comes back
  await user.click(await screen.findByRole('link', { name: 'Idagdag sa Google Calendar' }, { timeout: 3000 }))
  await tap('Oo, naka-set na')
  await go('settings')
  expect(button(/^Paalala *Naka-set, 8:00 PM/)).toBeTruthy()
})

test('the music and the sounds can be switched off, and stay off', async () => {
  await startWeekly()
  await go('settings')
  const isOn = () => screen.getByRole('switch', { name: 'Musika at tunog' }).getAttribute('aria-checked')
  expect(isOn()).toBe('true')
  await user.click(screen.getByRole('switch'))
  expect(screen.getByText('Naka-off. Shh, secret ang ipon.')).toBeTruthy()
  await open()
  expect(isOn()).toBe('false')
  await user.click(screen.getByRole('switch'))
  expect(isOn()).toBe('true')
})

test('stop, go on later, and open early', async () => {
  await startWeekly()
  await drop()
  await go('settings')
  await user.click(button(/Ihinto ang Pag-iipon/))
  await tap('Tuloy ang ipon')
  await user.click(button(/Ihinto ang Pag-iipon/))
  await tap('Ihinto muna')
  await go('')
  expect(screen.getByRole('heading', { name: 'Ipon tayo ulit?' })).toBeTruthy()
  expect(screen.getByRole('link', { name: 'Bagong alkansya naman ngayon' }).getAttribute('href')).toBe('#pick')
  await tap('Ituloy natin ang dating ipon')
  await user.click(within(screen.getByRole('dialog', { name: 'Ituloy natin ang dating ipon?' })).getByRole('button', { name: /Beach trip/ }))
  await go('')
  expect(jar().getByText('₱20')).toBeTruthy()
  await go('settings')
  await user.click(button(/Buksan agad ang Alkansya/))
  expect(screen.getByText(/₱20 pa lang ang laman, at ₱27,560 ang target/)).toBeTruthy()
  await tap('Huwag muna')
  await user.click(button(/Buksan agad ang Alkansya/))
  await tap('Buksan na')
  await go('')
  expect(screen.getByRole('heading', { name: 'Heto na!' })).toBeTruthy()
  expect(document.querySelectorAll('.numero.is-done')).toHaveLength(1)
  await tap('Nakuha ko na')
  expect(screen.getByRole('heading', { name: 'Ipon tayo ulit?' })).toBeTruthy()
  expect(screen.queryByRole('button', { name: 'Ituloy natin ang dating ipon' })).toBeNull()
  await go('history')
  await user.click(button(/Beach trip *₱20 sa ₱27,560, tapos na/)) // it can only be deleted from here
  await tap('Burahin ang challenge')
  await tap('Burahin')
  await go('')
  expect(screen.getByRole('heading', { name: 'Aking alkansyang digital' })).toBeTruthy()
})

test('three alkansyas at a time, each with its own money, reminder and settings', async () => {
  await startWeekly('Una')
  await drop()
  for (const name of ['Pangalawa', 'Pangatlo']) {
    vi.setSystemTime(Date.now() + 1000)
    await user.click(within(screen.getByRole('heading', { level: 1 })).getByRole('button'))
    expect(screen.getByRole('link', { name: 'Magdagdag ng alkansya' }).getAttribute('href')).toBe('#pick')
    await tap('Isara')
    await startWeekly(name)
    expect(jar().getByText('₱0')).toBeTruthy()
  }
  await tap('Pangatlo')
  const sheet = within(screen.getByRole('dialog', { name: 'Mga alkansya mo' }))
  expect(sheet.queryByRole('link')).toBeNull()
  expect(sheet.getAllByRole('button').slice(1).map((b) => b.textContent)).toEqual(['Una₱20 sa ₱27,560', 'Pangalawa₱0 sa ₱27,560', 'Pangatlo₱0 sa ₱27,560, nakabukas'])
  await user.click(sheet.getByRole('button', { name: /^Una/ }))
  await go('')
  expect(jar().getByText('₱20')).toBeTruthy()
  await go('pick') // there is no room for a fourth
  expect(screen.getByRole('heading', { name: 'Una' })).toBeTruthy()
  await open()
  await go('settings')
  for (const [from, to] of [['Una', /^Pangatlo/], ['Pangatlo', /^Una/]]) { // the settings follow the alkansya that is picked there
    await tap(from)
    await user.click(within(screen.getByRole('dialog', { name: 'Mga alkansya mo' })).getByRole('button', { name: to }))
    expect(screen.getByRole('heading', { level: 1, name: 'Settings' })).toBeTruthy()
    expect(screen.getByRole('heading', { level: 2, name: to })).toBeTruthy()
  }
  await user.click(button(/Ihinto ang Pag-iipon/))
  await tap('Ihinto muna')
  await go('')
  expect(screen.getByRole('heading', { name: 'Pangalawa' })).toBeTruthy() // the next one comes to the screen
  await go('history')
  expect(screen.getAllByRole('button', { name: / sa ₱27,560/ }).map((b) => b.textContent)).toEqual(['Una₱20 sa ₱27,560, nakahinto'])
  await tap('Pangalawa') // and a stopped one can go on beside it
  await tap('Ituloy natin ang dating ipon?')
  await user.click(within(screen.getByRole('dialog', { name: 'Ituloy natin ang dating ipon?' })).getByRole('button', { name: /^Una/ }))
  await go('')
  expect(jar().getByText('₱20')).toBeTruthy()
})

test('a record can be pulled to the left to change it, and to the right to delete it', async () => {
  await startWeekly()
  await drop()
  await drop()
  await go('history')
  const pull = (name, far) => {
    const row = button(name)
    fireEvent.pointerDown(row, { clientX: 200, clientY: 100, pointerId: 1 })
    for (const part of [.3, .7, 1]) fireEvent.pointerMove(row, { clientX: 200 + far * part, clientY: 102, pointerId: 1 })
    fireEvent.pointerUp(row, { clientX: 200 + far, clientY: 102, pointerId: 1 })
    fireEvent.click(row)
  }
  pull(/^Week 2/, 40) // not far enough
  expect(screen.queryByRole('dialog')).toBeNull()
  await new Promise((r) => setTimeout(r, 5))
  pull(/^Week 2/, -120)
  await user.clear(screen.getByLabelText('Anong oras?'))
  await user.type(screen.getByLabelText('Anong oras?'), '17:45')
  await tap('I-save')
  expect(button(/^Week 2 *Sat, Jan 2, 5:45 PM/)).toBeTruthy()
  pull(/^Week 2/, 120)
  expect(screen.getByRole('dialog', { name: 'Burahin ang Week 2, ₱40?' })).toBeTruthy()
  await tap('Huwag')
  await new Promise((r) => setTimeout(r, 5))
  pull(/^Week 2/, 120)
  await tap('Burahin')
  expect(screen.queryByRole('button', { name: /^Week 2/ })).toBeNull()
  await go('')
  expect(jar().getByText('₱20')).toBeTruthy()
  expect(button('Week 2, ₱40, hindi pa, Sat, Jan 9')).toBeTruthy()
})

test('several running alkansyas in one record, and moving to the new address', () => {
  const make = (id) => makeChallenge({ name: `No. ${id}`, kind: 'same', freq: 'weekly', amount: 20, start: '2027-01-02' }, id)
  const none = { app: 'puno', v: 1, active: null, past: [], settings: {} }
  let s = [1, 2, 3].reduce((x, id) => start(x, make(id)), none)
  expect([s.active.id, running(s).map((c) => c.id)]).toEqual([3, [1, 2, 3]])
  expect(running(parse(JSON.stringify(s)))).toHaveLength(3)
  s = shelve(resume(s, 1), 'stopped')
  expect([s.active.id, running(s).map((c) => c.id), s.past.map((c) => c.status)]).toEqual([2, [2, 3], ['stopped', 'active']])
  s = start(s, make(4))
  expect(resume(s, 1)).toBe(s) // no room
  const link = new URL(dala(JSON.stringify(s)))
  expect([link.origin, link.pathname, link.search]).toEqual(['https://puno-iponchallenge.vercel.app', '/', ''])
  const back = salubong(link.hash, none)
  expect(back.active).toEqual(s.active)
  expect(salubong(link.hash, back)).toEqual(back) // a second visit adds nothing
  const own = start(none, make(9))
  expect(running(salubong(link.hash, own)).map((c) => c.id)).toEqual([2, 3, 4, 9])
  expect(salubong(link.hash, own).active.id).toBe(9)
  expect(salubong('#dala=', own)).toBe(own)
  expect(salubong('#dala=%7B%22app%22', own)).toBe(own)
})

test('filling the last circle: the alkansya is full, gets opened, then goes to the listahan', async () => {
  await go('same')
  await user.click(screen.getByLabelText(/Monthly/))
  await begin()
  for (let i = 0; i < 12; i++) await drop()
  expect(screen.getByRole('heading', { name: 'Punô na!' })).toBeTruthy()
  expect(screen.getByText('₱240')).toBeTruthy()
  expect(screen.getByText('100% complete! LEGENDARY IPON ACHIEVED!')).toBeTruthy()
  await tap('Buksan ang lata!')
  expect(document.activeElement.textContent).toBe('Heto na!')
  await tap('Tapusin ang challenge')
  await go('history')
  expect(screen.getByText('₱240 sa ₱240, tapos na')).toBeTruthy()
})

test('after the last date, an open circle can still be filled or left', async () => {
  await go('same')
  await user.click(screen.getByLabelText(/Monthly/))
  await begin()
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
  expect(screen.getByText('₱500 sa ₱6,000, nakahinto')).toBeTruthy()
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
  for (const kind of ['dates', 'bottle']) {
    good.active = makeChallenge({ name: 'B', kind, freq: kind === 'dates' ? 'daily' : 'weekly', amount: 100, start: '2027-01-02', months: 1, goal: 1000 }, 1)
    expect(parse(JSON.stringify(good)).active.kind).toBe(kind)
    expect(bad((c) => { c.circles = kind === 'dates' ? [] : [{ n: 1, amount: 100, slot: 0 }] })).toThrow()
    expect(bad((c) => { c.goal = 0 })).toThrow()
  }
})

test('shaking the phone shakes the alkansya, and it says how full it is', async () => {
  const shake = async () => act(async () => {
    for (const x of [0, 25, -25, 25, -25]) window.dispatchEvent(Object.assign(new Event('devicemotion'), { accelerationIncludingGravity: { x, y: 0, z: 9.8 } }))
  })
  await startWeekly()
  await drop()
  await shake()
  expect(screen.getByText('Klang! May laman na.')).toBeTruthy()
  await tap('Dagdag o sungkit') // not behind a sheet
  await user.type(screen.getByLabelText('Magkano?'), '7000')
  await tap('I-save')
  expect(screen.getByText('₱5,000 na! Angas mo naman!')).toBeTruthy()
  expect(await screen.findByText('25% complete! Tuloy ang laban!', {}, { timeout: 5000 })).toBeTruthy()
  await tap('Mamaya na') // the pop-up about the home screen
  vi.setSystemTime(new Date('2027-01-02T08:01:00'))
  await shake()
  expect(screen.getByText('Maingay na. Huwag iparinig sa mga utol.')).toBeTruthy()
}, 10000) // it waits for the second line
