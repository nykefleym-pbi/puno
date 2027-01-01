import { cleanup, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import App from './App.jsx'
import { fill, makeChallenge } from './money.js'
import { PRICE, forgetAnswer, leave } from './unlimited.js'
import { CODE, UNLIMITED } from './words.js'
import { LANGUAGES, handa, setWika } from './wika.js'
import { PRODUCT } from '../supabase/functions/_shared/product.ts'
import { makeCode, readCode } from '../supabase/functions/_shared/code.ts'

// Stands in for Supabase. `answers` is what each function says, `asked` is what the app sent.
const auth = vi.hoisted(() => ({ session: null, made: 0, rows: {}, offline: false }))
vi.mock('@supabase/supabase-js', () => ({ createClient: () => ({ auth: {
  getSession: async () => ({ data: { session: auth.session }, error: null }),
  signInAnonymously: async () => { auth.made++; auth.session = { access_token: 'token-' + auth.made, user: { id: 'user-' + auth.made } }; return { data: { session: auth.session }, error: null } },
  signOut: async () => { auth.session = null },
}, from: (table) => { // every filter gives back the same question; waiting for it gives the rows
  const ask = { select: () => ask, eq: () => ask, in: () => ask, order: () => ask, limit: () => ask,
    then: (ok) => ok(auth.offline ? { data: null, error: new TypeError('Failed to fetch') } : { data: auth.rows[table] ?? [], error: null }) }
  return ask
} }) }))

const today = '2026-01-03', DAY = 864e5
const make = (id, name) => fill({ ...makeChallenge({ name, kind: 'same', freq: 'weekly', amount: 50, start: today }, id), status: 'active' }, 1, today)
const record = (n) => ({ app: 'puno', v: 1, active: make(1, 'Phone'), past: ['Beach', 'Pasko', 'Regalo', 'Bahay'].slice(0, n - 1).map((name, i) => make(i + 2, name)), settings: { time: '20:00', lastBackup: null, tipsDone: true } })
const kept = () => JSON.parse(localStorage.getItem('puno'))
const answer = () => JSON.parse(localStorage.getItem('puno-unlimited'))
const press = (name) => userEvent.click(screen.getByRole('button', { name }))

let answers, asked, went
beforeEach(() => {
  localStorage.clear(); sessionStorage.clear(); location.hash = ''
  Object.assign(auth, { session: null, made: 0, rows: {}, offline: false })
  vi.stubEnv('VITE_SUPABASE_URL', 'https://kunwari.supabase.co')
  vi.stubEnv('VITE_SUPABASE_PUBLISHABLE_KEY', 'sb_publishable_kunwari')
  asked = []; went = []; answers = {}
  vi.stubGlobal('fetch', vi.fn(async (url, { body }) => {
    if (auth.offline) throw new TypeError('Failed to fetch')
    const name = url.split('/').pop()
    asked.push([name, JSON.parse(body)])
    const [status, said] = answers[name] ?? [200, {}]
    return Response.json(said, { status })
  }))
  leave.to = (url) => went.push(url)
})
afterEach(() => { cleanup(); vi.unstubAllEnvs(); vi.unstubAllGlobals(); history.replaceState(null, '', '/') })

const open = (n, last) => {
  localStorage.setItem('puno', JSON.stringify(record(n)))
  if (last) localStorage.setItem('puno-unlimited', JSON.stringify({ user: 'user-1', ...last }))
  forgetAnswer()
  return render(<App />)
}
const alkansyas = () => userEvent.click(document.querySelector('.lipat'))
const settled = () => waitFor(() => expect(answer()?.checked).toBeGreaterThan(0))
const OWNED = { entitlements: [{ status: 'active' }] }

test('without a Supabase project the app is what it was: no user, no price, three at most', async () => {
  vi.stubEnv('VITE_SUPABASE_URL', '')
  open(3, { owned: true, checked: Date.now() })
  await alkansyas()
  expect(screen.queryByText(UNLIMITED.add)).toBeNull()
  await userEvent.click(screen.getByRole('button', { name: 'Isara' }))
  location.hash = '#settings'
  await waitFor(() => screen.getByText('Mga tala sa Punô'))
  expect(screen.queryByText(UNLIMITED.title)).toBeNull()
  expect(auth.made).toBe(0)
})

test('one anonymous user is made the first time, and the same one is used after that', async () => {
  open(1); await settled(); cleanup()
  open(1, answer()); await waitFor(() => expect(answer().user).toBe('user-1'))
  expect(auth.made).toBe(1)
})

test('the first three are free; a fourth shows the price, and paying goes to the gateway without touching the record', async () => {
  open(3); await settled()
  const before = localStorage.getItem('puno')
  await alkansyas(); await press(UNLIMITED.add)
  // what counts before paying is in view: the price, that it is once, and that Salò isn't out yet
  for (const text of [UNLIMITED.what, UNLIMITED.isa, UNLIMITED.soon]) expect(screen.getByText(text)).toBeTruthy()
  expect(screen.getByRole('img', { name: 'Salò: Pinoy Paluwagan' })).toBeTruthy()
  expect(screen.queryByText('Walang monthly subscription')).toBeNull()
  await press(UNLIMITED.more) // and the rest is behind the info button, which closes back to it
  for (const text of [UNLIMITED.full, 'Walang monthly subscription']) expect(screen.getByText(text)).toBeTruthy()
  expect(document.body.textContent).toContain(UNLIMITED.how)
  await press('Isara')
  answers['create-purchase'] = [200, { state: 'new', purchase: 'p1', url: 'https://gateway.test/p1' }]
  await press(UNLIMITED.buy(149))
  await waitFor(() => expect(went).toEqual(['https://gateway.test/p1']))
  expect(asked).toEqual([['create-purchase', {}]]) // the app never says what it costs
  expect(answer().owned).toBe(false)
  expect(localStorage.getItem('puno')).toBe(before)
})

test('the address they come back to unlocks nothing; the answer of the server does', async () => {
  history.replaceState(null, '', '/?bayad=ok')
  auth.rows = { purchases: [{ id: 'p1', status: 'pending' }] }
  answers['check-purchase'] = [200, { status: 'pending', owned: false }]
  open(3); await settled()
  expect(location.search).toBe('')
  expect(await screen.findByText(UNLIMITED.waitingText)).toBeTruthy()
  expect(answer().owned).toBe(false)
  cleanup(); history.replaceState(null, '', '/?bayad=ok')
  answers['check-purchase'] = [200, { status: 'paid', owned: true }]
  open(3, answer())
  expect(await screen.findByText(UNLIMITED.done)).toBeTruthy()
  await userEvent.click(screen.getByText(UNLIMITED.add))
  await waitFor(() => screen.getByText('Pumili ng alkansya'))
})

test('it opens with no signal for a month, then asks to be online once; the alkansya all stay', async () => {
  auth.session = { access_token: 't', user: { id: 'user-1' } }; auth.offline = true
  open(4, { owned: true, checked: Date.now() - 29 * DAY })
  await alkansyas()
  expect(screen.getByRole('link', { name: UNLIMITED.add })).toBeTruthy()
  cleanup()
  open(4, { owned: true, checked: Date.now() - 31 * DAY })
  await alkansyas(); await press(UNLIMITED.add)
  expect(screen.getByText(UNLIMITED.stale)).toBeTruthy()
  expect([kept().active, ...kept().past]).toHaveLength(4)
  expect(answer().owned).toBe(true)
})

test('after a refund the limit is back, and nothing is removed', async () => {
  auth.session = { access_token: 't', user: { id: 'user-1' } }
  auth.rows = { entitlements: [{ status: 'revoked' }] }
  const before = record(5)
  open(5, { owned: true, checked: Date.now() - DAY })
  await waitFor(() => expect(answer().refunded).toBe(true))
  expect(kept()).toEqual(before)
  await alkansyas(); await press(UNLIMITED.add)
  expect(screen.getByText(UNLIMITED.refunded)).toBeTruthy()
})

test('an unlock written by hand is gone as soon as the server is asked', async () => {
  auth.session = { access_token: 't', user: { id: 'user-1' } }
  open(3, { owned: true, checked: Date.now() })
  await waitFor(() => expect(answer().owned).toBe(false))
})

test('a new user on the same phone is told to use the code', async () => {
  open(3, { user: 'someone-before', owned: true, checked: Date.now() - DAY })
  await waitFor(() => expect(answer().lost).toBe(true))
  await alkansyas(); await press(UNLIMITED.add)
  expect(screen.getByText(UNLIMITED.lost)).toBeTruthy()
})

test('a recovery code is shown once and never kept by the app, and brings Unlimited to a new phone', async () => {
  auth.rows = OWNED
  answers.recovery = [200, { code: 'PUNO-AAAAA-BBBBB-CCCCC-DDDDD-EEEEE' }]
  open(1); await waitFor(() => expect(answer()?.owned).toBe(true))
  location.hash = '#settings'
  await userEvent.click(await screen.findByText(CODE.make)); await press(CODE.act)
  expect(await screen.findByText('PUNO-AAAAA-BBBBB-CCCCC-DDDDD-EEEEE')).toBeTruthy()
  expect(JSON.stringify({ ...localStorage })).not.toContain('AAAAA')
  cleanup(); localStorage.clear(); Object.assign(auth, { session: null, rows: {} })

  open(3); await settled()
  await userEvent.click(await screen.findByText(UNLIMITED.have))
  for (const [said, text] of [[[200, { result: 'wrong' }], CODE.wrong], [[429, { error: 'slow' }], CODE.slow], [[200, { result: 'refunded' }], CODE.refunded]]) {
    answers.recovery = said
    await userEvent.clear(screen.getByLabelText(CODE.label)); await userEvent.type(screen.getByLabelText(CODE.label), 'puno aaaaa')
    await press(CODE.restore)
    expect(await screen.findByText(text)).toBeTruthy()
    expect(answer().owned).toBe(false)
  }
  answers.recovery = [200, { result: 'ok' }]
  await press(CODE.restore)
  expect(await screen.findByText(UNLIMITED.done)).toBeTruthy()
  expect(answer().owned).toBe(true)
})

// One of each kind that is new, in dollars, on a phone in any language.
const mixed = (wika) => {
  const c = (id, kind, more) => ({ ...makeChallenge({ name: kind, kind, freq: 'daily', order: 'small', start: today, pera: 'USD', ...more }, id), status: 'active' })
  return { ...record(1), active: c(1, 'dates', { amount: 5, months: 1 }), past: [c(2, 'bottle', { freq: 'weekly', goal: 100 }), c(3, 'board', {})], settings: { ...record(1).settings, wika, pera: 'USD' } }
}
test('in every language, beside a calendar and a bottle in dollars, the price is in pesos and Salò is on the list', async () => {
  for (const code of Object.keys(LANGUAGES)) {
    await handa(code)
    localStorage.clear(); Object.assign(auth, { session: null, rows: {} })
    localStorage.setItem('puno', JSON.stringify(mixed(code)))
    forgetAnswer(); const { unmount } = render(<App />); await settled()
    const before = localStorage.getItem('puno')
    setWika(code); const words = (await import('./wika.js')).UNLIMITED
    await alkansyas(); await userEvent.click(screen.getByRole('button', { name: words.add }))
    const sheet = screen.getByRole('dialog', { name: words.title }), text = sheet.textContent
    expect(text.match(/₱149/g), code).toHaveLength(2) // on the price and on the button
    expect(text, code).not.toContain('$')
    expect(text, code).toContain(words.soon); expect(text, code).toContain(words.isa)
    await userEvent.click(within(sheet).getByRole('button', { name: words.more }))
    const more = screen.getByRole('dialog', { name: words.title }).textContent
    expect(more, code).not.toContain('$')
    for (const [, title, line] of words.why) { expect(more, code).toContain(title); expect(more, code).toContain(line) }
    expect(words.why.map(([icon]) => icon), code).toEqual(UNLIMITED.why.map(([icon]) => icon))
    expect(localStorage.getItem('puno'), code).toBe(before)
    unmount()
    auth.rows = OWNED; localStorage.setItem('puno', before)
    forgetAnswer(); render(<App />); await waitFor(() => expect(answer().owned).toBe(true))
    await alkansyas()
    expect(screen.getByRole('link', { name: words.add }), code).toBeTruthy()
    cleanup()
  }
  setWika('tl')
}, 40000)

test('a calendar and a bottle can be the fourth and the fifth', async () => {
  auth.rows = OWNED
  open(3); await waitFor(() => expect(answer()?.owned).toBe(true))
  for (const [kind, n] of [['dates', 4], ['bottle', 5]]) {
    location.hash = '#' + kind
    await userEvent.click(await screen.findByRole('button', { name: 'Simulan na!' }))
    await waitFor(() => expect([kept().active, ...kept().past]).toHaveLength(n))
    expect(kept().active.kind).toBe(kind)
  }
})

test('inside the Android app there is no price and no checkout, unless it is turned on', async () => {
  sessionStorage.setItem('puno-android', '1')
  history.replaceState(null, '', '/?bayad=ok#settings')
  open(3); await settled()
  expect(document.body.textContent).not.toMatch(/₱149/)
  expect(screen.getByText(UNLIMITED.have)).toBeTruthy()
  cleanup()
  vi.stubEnv('VITE_ANDROID_SALE', 'web')
  open(3)
  expect(document.body.textContent).toMatch(/₱149/)
})

test('the price shown is the price charged', () => {
  expect(PRODUCT).toMatchObject({ id: 'unlimited_alkansya', amount: PRICE * 100, currency: 'PHP' })
})

test('a recovery code can be typed the way hands type it, and nothing else passes', () => {
  const code = makeCode(), bare = code.slice(5).replaceAll('-', '')
  expect(code).toMatch(/^PUNO(-[0-9A-HJKMNP-TV-Z]{5}){5}$/)
  expect(makeCode()).not.toBe(code)
  for (const typed of [code, code.toLowerCase(), bare, ` ${code.replaceAll('-', ' ')} `, bare.replaceAll('0', 'o').replaceAll('1', 'l')]) expect(readCode(typed)).toBe(bare)
  for (const typed of ['', 'PUNO', bare.slice(1), bare + 'A', null, 5, 'U'.repeat(25), 'A'.repeat(1000)]) expect(readCode(typed)).toBeNull()
})
