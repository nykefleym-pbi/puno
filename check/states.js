// Every state worth looking at: [today, record, view, taps]. Shared by the check page and the Figma export.
import { addMoney, dueOf, fill, makeChallenge } from '../src/money.js'
import { EMPTY } from '../src/store.js'
const START = '2027-01-02'
const make = (name, kind, freq, amount, more) => makeChallenge({ name, kind, freq, amount, start: START, ...more }, 1)
const upTo = (c, last, skip = []) => { for (let n = 1; n <= last; n++) if (!skip.includes(n)) c = fill(c, n, dueOf(c, c.circles[n - 1]) ?? START); return c }
const some = (c, list, date) => list.reduce((x, n) => fill(x, n, date), c)
const rec = (active, past = [], settings = {}) => ({ ...EMPTY, active, past, settings: { ...EMPTY.settings, tipsDone: true, ...settings } })

const lata = make('Pang-Boracay', 'same', 'weekly', 100), kawayan = make('Bagong phone', 'growing', 'weekly', 20), kahon = make('Pang-Noche Buena', 'board', 'daily'), tin = make('Emergency lang', 'bill', 'weekly', 50)
const past = [{ ...upTo(make('Pang-tuition', 'same', 'monthly', 500), 12), id: 5, status: 'finished' }, { ...upTo(make('Concert', 'growing', 'semi', 50), 4), id: 6, status: 'stopped' }]
const daily = upTo(make('Pang-Boracay', 'same', 'daily', 20), 38, [31, 34])
export const STATES = {
  welcome: [START, rec(null)], again: [START, rec(null, past)], pick: [START, rec(null), 'pick'],
  'setup-same': [START, rec(null), 'same'], 'setup-growing': [START, rec(null), 'growing'], 'setup-board': [START, rec(null), 'board'], 'setup-bill': [START, rec(null), 'bill'],
  empty: [START, rec(lata)], first: [START, rec(fill(lata, 1, START), [], { tipsDone: false })],
  same: ['2027-04-03', rec(upTo(lata, 13))], daily: ['2027-02-09', rec(daily)],
  growing: ['2027-03-20', rec(upTo(kawayan, 11))], missed: ['2027-03-23', rec(upTo(kawayan, 11, [8, 10]))], over: ['2028-01-05', rec(upTo(make('Pang-tuition', 'same', 'monthly', 500), 11))],
  board: ['2027-01-10', rec(some(kahon, [7, 42, 13, 88, 3, 21, 64, 30], '2027-01-09'))], picked: ['2027-01-10', rec(some(kahon, [7, 42, 13, 88, 3], '2027-01-10'))],
  bill: ['2027-01-10', rec(some(tin, [...Array(17)].map((_, i) => i + 1), '2027-01-09'))],
  short: ['2027-12-02', rec(fill(addMoney(upTo(make('Pang-tuition', 'same', 'monthly', 500), 11), 'out', 700, '2027-11-05'), 12, '2027-12-02'))],
  full: ['2027-12-25', rec(upTo(lata, 52))], 'full-growing': ['2027-12-25', rec(upTo(kawayan, 52))], 'full-board': ['2027-12-25', rec(upTo(kahon, 100))], 'full-bill': ['2027-12-25', rec(upTo(tin, 100))],
  history: ['2027-03-23', rec(addMoney(addMoney(upTo(kawayan, 9), 'extra', 500, '2027-03-02'), 'out', 200, '2027-03-05'), past), 'history'], 'history-empty': [START, rec(lata), 'history'],
  settings: ['2027-03-23', rec(upTo(kawayan, 9)), 'settings'],
}
