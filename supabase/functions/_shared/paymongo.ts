import { hmac, same } from './code.ts'
import { BadSignature, NotSetUp } from './errors.ts'
import type { Checkout, Env, Event, Payment, Provider } from './providers.ts'

// PayMongo Hosted Checkout: https://docs.paymongo.com
//
// Secrets, set in Supabase and nowhere else:
//   PAYMONGO_SECRET_KEY      sk_test_... or sk_live_...
//   PAYMONGO_WEBHOOK_SECRET  whsk_..., given when the webhook is made
// Optional:
//   PAYMONGO_METHODS         default gcash,paymaya,qrph,card
//   PAYMONGO_API             only for the pretend gateway used in tests

// Long enough for PayMongo's own retries. A repeat inside it does nothing,
// since every event is recorded once.
const OLDEST = 7 * 24 * 60 * 60
const AHEAD = 5 * 60

// deno-lint-ignore no-explicit-any
type Json = any

const payment = (p: Json): Payment | null => {
  const a = p?.attributes
  if (a?.status !== 'paid' && a?.status !== 'failed') return null
  return { id: p.id ?? null, status: a.status, amount: a.amount, currency: a.currency }
}

// A checkout can hold several failed tries and at most one paid payment.
const best = (list: Json): Payment | null => {
  const found = (Array.isArray(list) ? list : []).map(payment).filter((p) => p !== null)
  return found.find((p) => p.status === 'paid') ?? found.at(-1) ?? null
}

const checkout = (s: Json): Checkout => ({
  id: s.id,
  url: s.attributes.checkout_url ?? null,
  open: s.attributes.status === 'active',
  payment: best(s.attributes.payments),
})

export function paymongo(env: Env): Provider {
  const secret = env('PAYMONGO_SECRET_KEY')
  if (!secret) throw new NotSetUp('PAYMONGO_SECRET_KEY')
  const live = secret.startsWith('sk_live_')
  const api = env('PAYMONGO_API') || 'https://api.paymongo.com'

  const call = async (path: string, init: RequestInit = {}) => {
    const response = await fetch(`${api}/v1/checkout_sessions${path}`, {
      ...init,
      signal: AbortSignal.timeout(20000),
      headers: {
        Authorization: `Basic ${btoa(`${secret}:`)}`,
        'Content-Type': 'application/json',
        ...init.headers,
      },
    })
    const body: Json = await response.json().catch(() => null)
    return { ok: response.ok, status: response.status, body }
  }
  const must = (got: Awaited<ReturnType<typeof call>>, what: string) => {
    if (got.ok && got.body?.data?.id) return checkout(got.body.data)
    // The codes say what is wrong. The details could repeat what we sent.
    const codes = (got.body?.errors ?? []).map((e: Json) => e.code).join(', ')
    throw new Error(`PayMongo ${what}: ${got.status} ${codes}`)
  }

  return {
    async create(order) {
      return must(await call('', {
        method: 'POST',
        headers: { 'Idempotency-Key': order.reference },
        body: JSON.stringify({
          data: {
            attributes: {
              line_items: [{
                name: order.name, description: order.description,
                amount: order.amount, currency: order.currency, quantity: 1,
              }],
              payment_method_types: (env('PAYMONGO_METHODS') || 'gcash,paymaya,qrph,card')
                .split(',').map((m) => m.trim()).filter(Boolean),
              reference_number: order.reference,
              description: order.name,
              success_url: order.success,
              cancel_url: order.cancel,
              show_description: true,
              show_line_items: true,
              // The buyer pays what the app showed, not the fees on top.
              pass_on_fees: false,
            },
          },
        }),
      }), 'create')
    },

    async fetch(id) {
      return must(await call(`/${encodeURIComponent(id)}`), 'fetch')
    },

    async expire(id) {
      const got = await call(`/${encodeURIComponent(id)}/expire`, { method: 'POST' })
      if (got.ok) return true
      // 400: already expired, already paid, or a payment is under way.
      if (got.status !== 400) must(got, 'expire')
      const now = await this.fetch(id)
      return !now.open && now.payment?.status !== 'paid'
    },

    async read(body, headers): Promise<Event> {
      const webhookSecret = env('PAYMONGO_WEBHOOK_SECRET')
      if (!webhookSecret) throw new NotSetUp('PAYMONGO_WEBHOOK_SECRET')
      const parts = Object.fromEntries(
        (headers.get('Paymongo-Signature') ?? '').split(',').map((part) => {
          const at = part.indexOf('=')
          return [part.slice(0, at).trim(), part.slice(at + 1).trim()]
        }),
      )
      // te is signed in test mode and li in live mode. A test payment must never
      // unlock anything once the live key is in.
      const given = live ? parts.li : parts.te
      if (!/^\d+$/.test(parts.t ?? '') || !given) throw new BadSignature('missing')
      if (!same(await hmac(webhookSecret, `${parts.t}.${body}`), given)) throw new BadSignature('wrong')
      const age = Date.now() / 1000 - Number(parts.t)
      if (age > OLDEST || age < -AHEAD) throw new BadSignature('time')

      const event: Json = JSON.parse(body).data
      const { type, livemode, data } = event.attributes
      if (livemode !== live) throw new BadSignature('mode')
      const base = { id: String(event.id), type: String(type) }

      if (type === 'checkout_session.payment.paid') {
        const paid = best(data.attributes.payments)
        if (paid?.status !== 'paid') return { kind: 'other', ...base }
        return {
          kind: 'payment', ...base, payment: paid,
          reference: data.attributes.reference_number ?? null, checkout: data.id,
        }
      }
      if (type === 'payment.failed') {
        return {
          kind: 'payment', ...base, reference: null,
          checkout: data.attributes.checkout_session_id ?? null,
          payment: {
            id: data.id, status: 'failed',
            amount: data.attributes.amount, currency: data.attributes.currency,
          },
        }
      }
      if (type === 'payment.refund.updated' || type === 'payment.refunded') {
        const a = data.attributes
        if (!a.payment_id) return { kind: 'other', ...base }
        return {
          kind: 'refund', ...base, refund: data.id, payment: a.payment_id,
          amount: a.amount, currency: a.currency,
          status: a.status === 'succeeded' || a.status === 'failed' ? a.status : 'pending',
        }
      }
      return { kind: 'other', ...base }
    },
  }
}
