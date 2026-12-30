// The database and the four functions, tested against a real local Supabase and
// a pretend PayMongo. See docs/puno-unlimited.md for how to run it.
import { execFileSync } from 'node:child_process'
import { afterAll, beforeAll, describe, expect, test } from 'vitest'
import { HOOK, event, pay, refund, send, sessions, sign, start } from './pekeng-paymongo.mjs'

const API = 'http://127.0.0.1:54321'
// The local Supabase says its own keys, so none is written here.
const local = execFileSync('npx', ['supabase', 'status', '-o', 'env'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
const keyOf = (name) => local.match(new RegExp(`^${name}="?([^"\n]+)`, 'm'))[1]
const PUBLIC = keyOf('PUBLISHABLE_KEY'), ADMIN = keyOf('SECRET_KEY')

let gateway
beforeAll(async () => { gateway = await start() })
afterAll(() => gateway.close())

const read = async (response) => ({ status: response.status, body: await response.json().catch(() => null) })
const rest = async (path, { key = ADMIN, token, method = 'GET', body } = {}) => read(await fetch(`${API}/rest/v1/${path}`, {
  method,
  headers: {
    apikey: key, 'Content-Type': 'application/json', Prefer: 'return=representation',
    ...(token && { Authorization: `Bearer ${token}` }),
  },
  body: body && JSON.stringify(body),
}))

// Anonymous sign-ups are limited per hour by network, as in real life. Give each
// phone its own so a test run doesn't use the limit up.
let phones = 0
const ip = () => `10.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}.${++phones}`
async function phone() {
  const from = ip()
  const { body } = await read(await fetch(`${API}/auth/v1/signup`, {
    method: 'POST', headers: { apikey: PUBLIC, 'Content-Type': 'application/json', 'X-Forwarded-For': from }, body: '{}',
  }))
  expect(body.user?.is_anonymous, JSON.stringify(body)).toBe(true)
  const token = body.access_token
  const call = async (name, data = {}, { origin = 'http://localhost:5173', headers } = {}) => read(await fetch(`${API}/functions/v1/${name}`, {
    method: 'POST',
    headers: { apikey: PUBLIC, Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', Origin: origin, 'cf-connecting-ip': from, ...headers },
    body: JSON.stringify(data),
  }))
  const me = (path, options) => rest(path, { key: PUBLIC, token, ...options })
  const owned = async () => (await me('entitlements?select=identifier,status&status=eq.active')).body.length > 0
  return { id: body.user.id, token, call, me, owned }
}
const buy = async (p) => {
  const { status, body } = await p.call('create-purchase')
  expect(status, JSON.stringify(body)).toBe(200)
  const session = sessions.get(body.url.split('/').pop())
  return { purchase: body.purchase, url: body.url, session }
}
const row = async (id) => (await rest(`purchases?id=eq.${id}`)).body[0]
const paidEvent = (session) => event('checkout_session.payment.paid', session)
const owner = async () => {
  const p = await phone()
  const b = await buy(p)
  const payment = pay(b.session)
  expect(await send(paidEvent(b.session))).toEqual({ status: 200, result: 'granted' })
  return { ...p, ...b, payment }
}
const age = (path, body) => rest(path, { method: 'PATCH', body })
const past = (minutes) => new Date(Date.now() - minutes * 60000).toISOString()

describe('buying', () => {
  test('opens a checkout with our price, our product and our address', async () => {
    const p = await phone()
    const { purchase, session } = await buy(p)
    const a = session.attributes
    expect(a.line_items).toMatchObject([{ amount: 14900, currency: 'PHP', quantity: 1, name: 'Punô Unlimited' }])
    expect(a).toMatchObject({
      reference_number: purchase, pass_on_fees: false,
      success_url: 'http://localhost:5173/?bayad=ok', cancel_url: 'http://localhost:5173/?bayad=hindi',
    })
    expect(await row(purchase)).toMatchObject({ user_id: p.id, status: 'pending', amount: 14900, currency: 'PHP' })
    expect(await p.owned()).toBe(false)
  })

  test('a price or product sent by the app is ignored', async () => {
    const p = await phone()
    const { body } = await p.call('create-purchase', { amount: 1, currency: 'USD', entitlement: 'x', user: 'someone' })
    expect(sessions.get(body.url.split('/').pop()).attributes.line_items[0]).toMatchObject({ amount: 14900, currency: 'PHP' })
  })

  test('tapping twice opens one bill', async () => {
    const p = await phone()
    const a = await buy(p)
    const b = await buy(p)
    expect(b.purchase).toBe(a.purchase)
    expect(b.url).toBe(a.url)
    const q = await phone()
    const both = (await Promise.all([q.call('create-purchase'), q.call('create-purchase')])).map((r) => r.body.url)
    expect(both[0]).toBeTruthy()
    expect(both[1]).toBe(both[0])
    expect((await rest(`purchases?user_id=eq.${q.id}`)).body).toHaveLength(1)
  })

  test('a bill that closed is replaced', async () => {
    const p = await phone()
    const a = await buy(p)
    a.session.attributes.status = 'expired'
    const b = await buy(p)
    expect(b.purchase).not.toBe(a.purchase)
    expect((await row(a.purchase)).status).toBe('cancelled')
  })

  test('someone who already paid is not sent to pay again', async () => {
    const p = await phone()
    const { session, purchase } = await buy(p)
    pay(session) // paid, and the webhook is lost
    expect((await p.call('create-purchase')).body).toEqual({ state: 'owned' })
    expect((await row(purchase)).status).toBe('paid')
    expect(await p.owned()).toBe(true)
    expect((await p.call('create-purchase')).body).toEqual({ state: 'owned' })
  })

  test('ten new bills an hour is the most', async () => {
    const p = await phone()
    await rest('purchases', { method: 'POST', body: Array.from({ length: 10 }, () => ({
      user_id: p.id, entitlement: 'unlimited_alkansya', provider: 'paymongo', amount: 14900, currency: 'PHP', status: 'cancelled',
    })) })
    expect(await p.call('create-purchase')).toMatchObject({ status: 429, body: { error: 'slow' } })
  })
})

describe('webhooks', () => {
  test('a signed payment unlocks', async () => {
    const o = await owner()
    expect(await o.owned()).toBe(true)
    expect(await row(o.purchase)).toMatchObject({ status: 'paid', provider_payment_id: o.payment.id })
  })

  test('the same webhook again, even many at once, does nothing more', async () => {
    const p = await phone()
    const { session, purchase } = await buy(p)
    pay(session)
    const e = paidEvent(session)
    const results = await Promise.all(Array.from({ length: 8 }, () => send(e)))
    expect(results.every((r) => r.status === 200)).toBe(true)
    expect(results.filter((r) => r.result === 'granted')).toHaveLength(1)
    expect(results.filter((r) => r.result === 'duplicate')).toHaveLength(7)
    // The same payment told again under another event.
    expect((await send(paidEvent(session))).result).toBe('ignored')
    expect((await rest(`entitlements?purchase_id=eq.${purchase}`)).body).toHaveLength(1)
  })

  test('forged, unsigned, altered, stale and wrong-mode webhooks are refused', async () => {
    const p = await phone()
    const { session, purchase } = await buy(p)
    pay(session)
    const no = { status: 401, result: 'signature' }
    expect(await send(paidEvent(session), { secret: 'hula' })).toEqual(no)
    expect(await send(paidEvent(session), { live: true })).toEqual(no)
    expect(await send(paidEvent(session), { t: 1700000000 })).toEqual(no)
    expect(await send(event('checkout_session.payment.paid', session, true))).toEqual(no)
    const raw = (body, headers) => fetch(HOOK, { method: 'POST', body, headers }).then((r) => r.status)
    const body = JSON.stringify(paidEvent(session))
    expect(await raw(body, {})).toBe(401)
    expect(await raw(body, { 'Paymongo-Signature': 't=1,te=,li=' })).toBe(401)
    expect(await raw(body.replace('14900', '14901'), { 'Paymongo-Signature': sign(body) })).toBe(401)
    expect(await raw('hindi json', { 'Paymongo-Signature': sign('hindi json') })).toBe(400)
    expect((await fetch(HOOK)).status).toBe(405)
    expect(await p.owned()).toBe(false)
    expect((await row(purchase)).status).toBe('pending')
  })

  test.each([
    ['too little', { amount: 100 }],
    ['too much', { amount: 14901 }],
    ['another currency', { currency: 'USD' }],
  ])('%s paid does not unlock', async (_, change) => {
    const p = await phone()
    const { session, purchase } = await buy(p)
    pay(session, 'paid', change)
    expect((await send(paidEvent(session))).result).toBe('mismatch')
    expect((await p.call('check-purchase', { purchase })).body).toEqual({ status: 'pending', owned: false })
    expect(await p.owned()).toBe(false)
  })

  test('another checkout, reference or payment does not unlock', async () => {
    const p = await phone()
    const { session, purchase } = await buy(p)
    pay(session)
    const like = (change, attributes = {}) => paidEvent({ ...session, ...change, attributes: { ...session.attributes, ...attributes } })
    expect((await send(like({ id: 'cs_iba' }))).result).toBe('mismatch')
    expect((await send(like({}, { reference_number: crypto.randomUUID() }))).result).toBe('unknown')
    expect((await send(like({}, { reference_number: "' or 1=1" }))).result).toBe('unknown')
    const o = await owner()
    expect((await send(like({}, { payments: [o.payment] }))).result).toBe('mismatch')
    expect((await send(like({}, { payments: [] }))).result).toBe('ignored')
    expect((await row(purchase)).status).toBe('pending')
  })

  test('failed, then paid on the same bill', async () => {
    const p = await phone()
    const { session, purchase } = await buy(p)
    const failed = pay(session, 'failed')
    expect((await send(event('payment.failed', failed))).result).toBe('failed')
    expect((await p.call('check-purchase', { purchase })).body).toEqual({ status: 'failed', owned: false })
    expect((await buy(p)).purchase).toBe(purchase)
    pay(session)
    expect((await send(paidEvent(session))).result).toBe('granted')
    // A late "failed" can't take it back.
    expect((await send(event('payment.failed', failed))).result).toBe('ignored')
    expect(await p.owned()).toBe(true)
  })

  test('a webhook that beats our own write is asked for again', async () => {
    const p = await phone()
    const { session, purchase } = await buy(p)
    pay(session)
    await age(`purchases?id=eq.${purchase}`, { provider_checkout_id: null })
    const e = paidEvent(session)
    expect((await send(e)).status).toBe(503)
    await age(`purchases?id=eq.${purchase}`, { provider_checkout_id: session.id })
    expect((await send(e)).result).toBe('granted')
  })

  test('events we have no use for are answered and dropped', async () => {
    expect(await send(event('payout.paid', { id: 'x', attributes: {} }))).toEqual({ status: 200, result: 'ignored' })
  })
})

describe('refunds', () => {
  test('a full refund takes the unlock away, on every phone, for good', async () => {
    const o = await owner()
    const { body: { code } } = await o.call('recovery', { action: 'issue' })
    const second = await phone()
    expect((await second.call('recovery', { action: 'redeem', code })).body).toEqual({ result: 'ok' })
    const e = event('payment.refund.updated', refund(o.payment.id, 14900))
    expect((await send(e)).result).toBe('refunded')
    expect((await send(e)).result).toBe('duplicate')
    expect(await o.owned()).toBe(false)
    expect(await second.owned()).toBe(false)
    expect(await row(o.purchase)).toMatchObject({ status: 'refunded' })
    // The old payment told again does not bring it back.
    expect((await send(paidEvent(o.session))).result).toBe('ignored')
    expect((await o.call('check-purchase', { purchase: o.purchase })).body).toEqual({ status: 'refunded', owned: false })
    expect((await (await phone()).call('recovery', { action: 'redeem', code })).body).toEqual({ result: 'refunded' })
    // They can buy it again.
    expect((await buy(o)).purchase).not.toBe(o.purchase)
  })

  test('parts of a refund count together, and unfinished ones do not count', async () => {
    const o = await owner()
    const says = async (r) => (await send(event('payment.refund.updated', r))).result
    expect(await says(refund(o.payment.id, 14900, 'processing', 'ref_a' + o.id))).toBe('recorded')
    expect(await says(refund(o.payment.id, 14900, 'failed', 'ref_a' + o.id))).toBe('recorded')
    expect(await says(refund(o.payment.id, 5000, 'succeeded', 'ref_b' + o.id))).toBe('partial_refund')
    expect(await says(refund(o.payment.id, 5000, 'processing', 'ref_b' + o.id))).toBe('partial_refund')
    expect(await o.owned()).toBe(true)
    expect(await says(refund(o.payment.id, 9900, 'succeeded', 'ref_c' + o.id))).toBe('refunded')
    expect(await o.owned()).toBe(false)
  })

  test('a refund that arrives before its payment still counts', async () => {
    const p = await phone()
    const { session, purchase } = await buy(p)
    const payment = pay(session)
    expect((await send(event('payment.refund.updated', refund(payment.id, 14900)))).result).toBe('recorded')
    expect((await send(paidEvent(session))).result).toBe('refunded')
    expect((await row(purchase)).status).toBe('refunded')
    expect(await p.owned()).toBe(false)
  })

  test('payment and refund at the same moment end refunded', async () => {
    for (let i = 0; i < 5; i++) {
      const p = await phone()
      const { session, purchase } = await buy(p)
      const payment = pay(session)
      await Promise.all([send(paidEvent(session)), send(event('payment.refund.updated', refund(payment.id, 14900)))])
      expect((await row(purchase)).status).toBe('refunded')
      expect(await p.owned()).toBe(false)
    }
  })
})

describe('asking about a payment', () => {
  test('pending stays pending, and a late webhook is not waited for', async () => {
    const p = await phone()
    const { session, purchase } = await buy(p)
    expect((await p.call('check-purchase', { purchase })).body).toEqual({ status: 'pending', owned: false })
    pay(session)
    // Asked again too soon: the gateway is left alone.
    expect((await p.call('check-purchase', { purchase })).body.status).toBe('pending')
    await age(`purchases?id=eq.${purchase}`, { last_checked_at: past(1) })
    expect((await p.call('check-purchase', { purchase })).body).toEqual({ status: 'paid', owned: true })
    expect((await send(paidEvent(session))).result).toBe('ignored')
  })

  test('cancel closes the bill, and never a paid one', async () => {
    const p = await phone()
    const a = await buy(p)
    expect((await p.call('check-purchase', { purchase: a.purchase, cancel: true })).body).toEqual({ status: 'cancelled', owned: false })
    expect(a.session.attributes.status).toBe('expired')
    const b = await buy(p)
    pay(b.session)
    expect((await p.call('check-purchase', { purchase: b.purchase, cancel: true })).body).toEqual({ status: 'paid', owned: true })
  })

  test('money that arrives after a cancel is honoured', async () => {
    const p = await phone()
    const { session, purchase } = await buy(p)
    await age(`purchases?id=eq.${purchase}`, { status: 'cancelled' })
    pay(session)
    expect((await send(paidEvent(session))).result).toBe('granted')
    expect(await p.owned()).toBe(true)
  })

  test("someone else's purchase can't be seen or cancelled", async () => {
    const { purchase } = await buy(await phone())
    const other = await phone()
    expect((await other.call('check-purchase', { purchase, cancel: true })).status).toBe(404)
    expect((await row(purchase)).status).toBe('pending')
    expect((await other.call('check-purchase', { purchase: 'x' })).status).toBe(400)
    expect((await other.me(`purchases?select=id&id=eq.${purchase}`)).body).toEqual([])
  })
})

describe('recovery', () => {
  test('a code opens a second phone, typed badly, and the first stays open', async () => {
    const o = await owner()
    const { body: { code } } = await o.call('recovery', { action: 'issue' })
    expect(code).toMatch(/^PUNO(-[0-9A-HJKMNP-TV-Z]{5}){5}$/)
    const second = await phone()
    expect(await second.owned()).toBe(false)
    const typed = ` ${code.toLowerCase().replaceAll('-', ' ').replaceAll('0', 'o').replaceAll('1', 'l')} `
    expect((await second.call('recovery', { action: 'redeem', code: typed })).body).toEqual({ result: 'ok' })
    expect((await second.call('recovery', { action: 'redeem', code })).body).toEqual({ result: 'ok' })
    expect(await second.owned()).toBe(true)
    expect(await o.owned()).toBe(true)
  })

  test('only a hash is kept, and a new code ends the old one', async () => {
    const o = await owner()
    const first = (await o.call('recovery', { action: 'issue' })).body.code
    const { body: [kept] } = await rest(`recovery_codes?select=*,entitlements!inner(purchase_id)&entitlements.purchase_id=eq.${o.purchase}`)
    expect(kept.code_hash).toMatch(/^[0-9a-f]{64}$/)
    expect(JSON.stringify(kept)).not.toContain(first.slice(5).replaceAll('-', ''))
    const next = (await o.call('recovery', { action: 'issue' })).body.code
    const p = await phone()
    expect((await p.call('recovery', { action: 'redeem', code: first })).body).toEqual({ result: 'wrong' })
    expect((await p.call('recovery', { action: 'redeem', code: next })).body).toEqual({ result: 'ok' })
  })

  test('no code for someone who has not bought', async () => {
    expect((await (await phone()).call('recovery', { action: 'issue' })).status).toBe(404)
  })

  test('five wrong tries, then wait, even with the right code', async () => {
    const o = await owner()
    const { code } = (await o.call('recovery', { action: 'issue' })).body
    const p = await phone()
    const wrong = 'PUNO-00000-00000-00000-00000-00000'
    const tries = await Promise.all(Array.from({ length: 9 }, () => p.call('recovery', { action: 'redeem', code: wrong })))
    expect(tries.filter((t) => t.body.result === 'wrong')).toHaveLength(5)
    expect(tries.filter((t) => t.status === 429)).toHaveLength(4)
    expect((await p.call('recovery', { action: 'redeem', code })).body).toEqual({ error: 'slow' })
    expect(await p.owned()).toBe(false)
    await age(`recovery_attempts?user_id=eq.${p.id}`, { at: past(61) })
    expect((await p.call('recovery', { action: 'redeem', code })).body).toEqual({ result: 'ok' })
  })

  test('new phones on one network share a limit', async () => {
    const same = { headers: { 'cf-connecting-ip': ip() } }
    const wrong = { action: 'redeem', code: 'PUNO-00000-00000-00000-00000-00000' }
    for (let i = 0; i < 6; i++) {
      const p = await phone()
      const got = await Promise.all(Array.from({ length: 5 }, () => p.call('recovery', wrong, same)))
      expect(got.every((r) => r.body.result === 'wrong')).toBe(true)
    }
    expect((await (await phone()).call('recovery', wrong, same)).status).toBe(429)
    expect((await (await phone()).call('recovery', wrong)).body.result).toBe('wrong')
  })

  test('five phones hold it, and the buyer is never the one dropped', async () => {
    const o = await owner()
    const { code } = (await o.call('recovery', { action: 'issue' })).body
    const others = []
    for (let i = 0; i < 5; i++) {
      const p = await phone()
      expect((await p.call('recovery', { action: 'redeem', code })).body).toEqual({ result: 'ok' })
      others.push(p)
    }
    expect(await o.owned()).toBe(true)
    expect(await Promise.all(others.map((p) => p.owned()))).toEqual([false, true, true, true, true])
  })
})

describe('the app can never help itself', () => {
  const TABLES = ['purchases', 'entitlements', 'entitlement_users', 'recovery_codes', 'recovery_attempts', 'webhook_events', 'refunds']

  test('no table can be written, and the private ones not even read', async () => {
    const o = await owner()
    const p = await phone()
    for (const token of [p.token, o.token, undefined]) {
      for (const table of TABLES) {
        for (const [method, path] of [['POST', table], ['PATCH', `${table}?created_at=gt.2000-01-01`], ['DELETE', `${table}?created_at=gt.2000-01-01`]]) {
          const { status } = await rest(path, { key: PUBLIC, token, method, body: method === 'DELETE' ? undefined : { status: 'active' } })
          expect([401, 403, 400], `${method} ${table}`).toContain(status)
        }
      }
      for (const table of TABLES.slice(3)) {
        expect([401, 403], table).toContain((await rest(table, { key: PUBLIC, token })).status)
      }
    }
    // The gateway's ids and the checkout link stay on the server.
    expect((await o.me('purchases?select=checkout_url')).status).toBe(403)
    // Nobody sees anybody else's.
    expect((await p.me('entitlements?select=id')).body).toEqual([])
    expect((await p.me('entitlement_users')).body).toEqual([])
    expect((await rest('entitlements?select=id', { key: PUBLIC })).status).toBe(401)
    expect(await o.owned()).toBe(true)
  })

  test('no database function can be called', async () => {
    const p = await phone()
    const calls = {
      record_payment: { p_provider: 'paymongo', p_event_id: null, p_event_type: null, p_reference: 'x', p_checkout_id: 'x', p_payment_id: 'x', p_amount: 1, p_currency: 'PHP', p_status: 'paid' },
      record_refund: { p_provider: 'x', p_event_id: 'x', p_event_type: 'x', p_refund_id: 'x', p_payment_id: 'x', p_amount: 1, p_currency: 'PHP', p_status: 'failed' },
      start_purchase: { p_user: p.id, p_entitlement: 'unlimited_alkansya', p_provider: 'x', p_amount: 1, p_currency: 'PHP' },
      attach_checkout: { p_purchase: p.id, p_checkout_id: 'x', p_checkout_url: 'x' },
      cancel_purchase: { p_purchase: p.id }, settle_refunds: { p_purchase: p.id },
      look_at_purchase: { p_user: p.id, p_purchase: p.id }, has_entitlement: { p_user: p.id, p_entitlement: 'x' },
      issue_recovery_code: { p_user: p.id, p_entitlement: 'unlimited_alkansya', p_code_hash: 'x' },
      redeem_recovery_code: { p_user: p.id, p_code_hash: 'x', p_ip_hash: 'x' },
      support_recovery_code: { p_purchase: p.id },
    }
    for (const [name, body] of Object.entries(calls)) {
      for (const token of [p.token, undefined]) {
        expect([401, 403], name).toContain((await rest(`rpc/${name}`, { key: PUBLIC, token, method: 'POST', body })).status)
      }
    }
    // Not even the functions' own key may mint a code for any purchase.
    expect((await rest('rpc/support_recovery_code', { method: 'POST', body: calls.support_recovery_code })).status).toBe(403)
  })

  test('the functions refuse strangers, other sites and other methods', async () => {
    const p = await phone()
    for (const name of ['create-purchase', 'check-purchase', 'recovery']) {
      const go = (headers, method = 'POST') => fetch(`${API}/functions/v1/${name}`, { method, headers, ...(method === 'POST' && { body: '{}' }) })
      expect((await go({ apikey: PUBLIC })).status).toBe(401)
      expect((await go({ apikey: PUBLIC, Authorization: `Bearer ${p.token.slice(0, -4)}AAAA` })).status).toBe(401)
      expect((await go({ apikey: PUBLIC, Authorization: `Bearer ${PUBLIC}` })).status).toBe(401)
    }
    const evil = await p.call('create-purchase', {}, { origin: 'https://masama.example' })
    expect(sessions.get(evil.body.url.split('/').pop()).attributes.success_url).toBe('http://localhost:4173/?bayad=ok')
    expect((await p.call('recovery', { action: 'iba' })).status).toBe(400)
  })

  test('a deleted user is nobody, but the sale and the code live on', async () => {
    const o = await owner()
    const { code } = (await o.call('recovery', { action: 'issue' })).body
    const gone = await fetch(`${API}/auth/v1/admin/users/${o.id}`, { method: 'DELETE', headers: { apikey: ADMIN, Authorization: `Bearer ${ADMIN}` } })
    expect(gone.status).toBe(200)
    expect((await o.call('create-purchase')).status).toBe(401)
    expect(await row(o.purchase)).toMatchObject({ status: 'paid', user_id: null })
    const p = await phone()
    expect((await p.call('recovery', { action: 'redeem', code })).body).toEqual({ result: 'ok' })
    expect(await p.owned()).toBe(true)
  })
})
