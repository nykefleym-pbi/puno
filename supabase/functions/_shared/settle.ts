import { rpc } from './http.ts'
import type { Checkout } from './providers.ts'

// Takes what the gateway itself just said about a checkout and writes it down.
// Same database function as the webhook, so the same checks apply.
export function settle(provider: string, reference: string, checkout: Checkout) {
  const p = checkout.payment
  if (!p) return null
  return rpc('record_payment', {
    p_provider: provider, p_event_id: null, p_event_type: null,
    p_reference: reference, p_checkout_id: checkout.id, p_payment_id: p.id,
    p_amount: p.amount, p_currency: p.currency, p_status: p.status,
  })
}
