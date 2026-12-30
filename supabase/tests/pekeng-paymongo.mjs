// A pretend PayMongo for tests on your own computer. It answers the same three
// calls the real one does, shows a checkout page with buttons, and signs its
// webhooks the same way. No money, no internet.
//
//   node supabase/tests/pekeng-paymongo.mjs
import { createHmac, randomBytes } from 'node:crypto'
import { createServer } from 'node:http'
import { pathToFileURL } from 'node:url'

const SECRET = 'whsk_pekeng'
const KEY = `Basic ${Buffer.from('sk_test_pekeng:').toString('base64')}`
export const HOOK = 'http://127.0.0.1:54321/functions/v1/payment-webhook'

const id = (kind) => `${kind}_${randomBytes(12).toString('hex')}`

export const sign = (body, { t = Math.floor(Date.now() / 1000), secret = SECRET, live = false } = {}) => {
  const mac = createHmac('sha256', secret).update(`${t}.${body}`).digest('hex')
  return live ? `t=${t},te=,li=${mac}` : `t=${t},te=${mac},li=`
}

export async function send(event, options) {
  const body = JSON.stringify(event)
  const response = await fetch(HOOK, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Paymongo-Signature': sign(body, options) },
    body,
  })
  return { status: response.status, result: (await response.json()).result }
}

export const event = (type, data, livemode = false) => ({
  data: { id: id('evt'), type: 'event', attributes: { type, livemode, data } },
})

export const sessions = new Map()
const keys = new Map()

export const pay = (session, status = 'paid', change = {}) => {
  const { line_items: [item] } = session.attributes
  const payment = {
    id: id('pay'), type: 'payment',
    attributes: { amount: item.amount, currency: item.currency, status, checkout_session_id: session.id, ...change },
  }
  session.attributes.payments.push(payment)
  return payment
}

export const refund = (payment, amount, status = 'succeeded', ref = id('ref')) => ({
  id: ref, type: 'refund',
  attributes: { amount, currency: 'PHP', payment_id: payment, status },
})

const page = (s) => `<!doctype html><meta name=viewport content="width=device-width"><title>Pekeng PayMongo</title>
<body style="font:18px sans-serif;padding:24px"><h1>Pekeng PayMongo</h1>
<p>${s.attributes.line_items[0].name}: ₱${s.attributes.line_items[0].amount / 100}</p>
<form method=post>${[
    ['paid', 'Pay'], ['late', 'Pay, but the webhook never comes'], ['failed', 'Fail'], ['back', 'Go back unpaid'],
  ].map(([v, t]) => `<p><button style="font:inherit;padding:12px" name=do value=${v}>${t}</button>`).join('')}</form>`

export function start(port = 8787) {
  const server = createServer(async (request, response) => {
    const json = (status, body) => {
      response.writeHead(status, { 'Content-Type': 'application/json' })
      response.end(JSON.stringify(body))
    }
    const bad = (status, code) => json(status, { errors: [{ code }] })
    let body = ''
    for await (const chunk of request) body += chunk
    const [, root, , sid, act] = request.url.split('/')

    if (root === 'pay') {
      const s = sessions.get(request.url.split('/')[2])
      if (!s) return bad(404, 'gone')
      if (request.method === 'GET') {
        response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
        return response.end(page(s))
      }
      const what = new URLSearchParams(body).get('do')
      if (what === 'back') {
        response.writeHead(303, { Location: s.attributes.cancel_url })
        return response.end()
      }
      const payment = pay(s, what === 'failed' ? 'failed' : 'paid')
      if (what === 'failed') await send(event('payment.failed', payment)).catch(console.error)
      if (what === 'paid') await send(event('checkout_session.payment.paid', s)).catch(console.error)
      response.writeHead(303, { Location: what === 'failed' ? request.url : s.attributes.success_url })
      return response.end()
    }

    if (request.headers.authorization !== KEY) return bad(401, 'api_key_invalid')
    if (request.method === 'POST' && !sid) {
      const key = request.headers['idempotency-key']
      if (keys.has(key)) return json(200, { data: keys.get(key) })
      const { attributes } = JSON.parse(body).data
      const session = { id: id('cs'), type: 'checkout_session', attributes: { ...attributes, status: 'active', livemode: false, payments: [] } }
      session.attributes.checkout_url = `http://localhost:${port}/pay/${session.id}`
      sessions.set(session.id, session)
      if (key) keys.set(key, session)
      return json(200, { data: session })
    }
    const session = sessions.get(sid)
    if (!session) return bad(404, 'resource_not_found')
    if (act === 'expire') {
      if (session.attributes.status !== 'active' || session.attributes.payments.some((p) => p.attributes.status === 'paid')) {
        return bad(400, 'parameter_invalid')
      }
      session.attributes.status = 'expired'
    }
    return json(200, { data: session })
  })
  return new Promise((done) => server.listen(port, '0.0.0.0', () => done(server)))
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await start()
  console.log('Pekeng PayMongo: http://localhost:8787')
}
