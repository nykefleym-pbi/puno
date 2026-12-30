// What the adapter accepts from PayMongo, in test and in live mode. It needs no server.
import { expect, test } from 'vitest'
import { hmac } from '../functions/_shared/code.ts'
import { paymongo } from '../functions/_shared/paymongo.ts'

const SECRET = 'whsk_kunwari'
const adapter = (mode) => paymongo((name) => ({ PAYMONGO_SECRET_KEY: `sk_${mode}_kunwari`, PAYMONGO_WEBHOOK_SECRET: SECRET })[name])
const body = (livemode, type = 'checkout_session.payment.paid') => JSON.stringify({ data: { id: 'evt_1', attributes: { type, livemode, data: {
  id: 'cs_1', attributes: { reference_number: 'ref', payments: [{ id: 'pay_1', attributes: { status: 'paid', amount: 14900, currency: 'PHP' } }] },
} } } })
const now = () => Math.floor(Date.now() / 1000)
const header = async (part, text, { t = now(), secret = SECRET } = {}) => new Headers({ 'Paymongo-Signature': `t=${t},te=${part === 'te' ? await hmac(secret, `${t}.${text}`) : ''},li=${part === 'li' ? await hmac(secret, `${t}.${text}`) : ''}` })

test('each mode takes only its own signature', async () => {
  const test = body(false), live = body(true)
  expect(await adapter('test').read(test, await header('te', test))).toMatchObject({ kind: 'payment', reference: 'ref', checkout: 'cs_1', payment: { status: 'paid', amount: 14900, currency: 'PHP' } })
  expect(await adapter('live').read(live, await header('li', live))).toMatchObject({ kind: 'payment', id: 'evt_1' })
  await expect(adapter('live').read(test, await header('te', test))).rejects.toThrow()
  await expect(adapter('live').read(test, await header('li', test))).rejects.toThrow() // signed right, but a test payment
  await expect(adapter('test').read(live, await header('li', live))).rejects.toThrow()
})

test('a changed body, another secret, an old or a missing signature is refused', async () => {
  const text = body(false)
  const read = (b, h) => adapter('test').read(b, h)
  await expect(read(text.replace('14900', '100'), await header('te', text))).rejects.toThrow()
  await expect(read(text, await header('te', text, { secret: 'iba' }))).rejects.toThrow()
  await expect(read(text, await header('te', text, { t: now() - 8 * 86400 }))).rejects.toThrow()
  await expect(read(text, await header('te', text, { t: now() + 3600 }))).rejects.toThrow()
  await expect(read(text, new Headers())).rejects.toThrow()
  await expect(read(text, new Headers({ 'Paymongo-Signature': `t=${now()},te=,li=` }))).rejects.toThrow()
})

test('without its keys it refuses to work', async () => {
  expect(() => paymongo(() => undefined)).toThrow()
  const text = body(false)
  await expect(paymongo((n) => (n === 'PAYMONGO_SECRET_KEY' ? 'sk_test_x' : undefined)).read(text, await header('te', text))).rejects.toThrow()
})
