// The gateway calls this. Nothing is believed until its signature is checked
// over the exact bytes that came in.
//
// Address to give PayMongo:
//   https://<project>.supabase.co/functions/v1/payment-webhook
import { BadSignature, NotSetUp } from '../_shared/errors.ts'
import { env, rpc } from '../_shared/http.ts'
import { provider, providerName } from '../_shared/providers.ts'

const answer = (status: number, result: string) =>
  new Response(JSON.stringify({ result }), { status, headers: { 'Content-Type': 'application/json' } })

Deno.serve(async (request) => {
  if (request.method !== 'POST') return answer(405, 'method')
  const name = providerName(env)
  try {
    const body = await request.text()
    if (body.length > 500_000) return answer(413, 'body')
    const gateway = provider(name, env)
    let event
    try {
      event = await gateway.read(body, request.headers)
    } catch (error) {
      if (error instanceof BadSignature) return answer(401, 'signature')
      if (error instanceof NotSetUp) throw error
      console.error(error)
      return answer(400, 'body') // Signed, but not a shape we know.
    }

    let result = 'ignored'
    if (event.kind === 'payment') {
      result = await rpc('record_payment', {
        p_provider: name, p_event_id: event.id, p_event_type: event.type,
        p_reference: event.reference, p_checkout_id: event.checkout, p_payment_id: event.payment.id,
        p_amount: event.payment.amount, p_currency: event.payment.currency, p_status: event.payment.status,
      })
    } else if (event.kind === 'refund') {
      result = await rpc('record_refund', {
        p_provider: name, p_event_id: event.id, p_event_type: event.type,
        p_refund_id: event.refund, p_payment_id: event.payment,
        p_amount: event.amount, p_currency: event.currency, p_status: event.status,
      })
    }
    console.log(event.type, event.id, result)
    // 503 asks the gateway to send it again.
    return answer(result === 'retry' ? 503 : 200, result)
  } catch (error) {
    console.error(error instanceof NotSetUp ? `Not set up: ${error.message}` : error)
    return answer(500, 'server')
  }
})
