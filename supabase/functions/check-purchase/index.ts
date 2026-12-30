// "Did my payment go through?" The answer comes from the gateway, asked from
// here, so an unlock doesn't wait on a late webhook and never rests on the page
// the buyer came back to. With cancel, also closes an unpaid checkout.
import { env, rpc, serveApp } from '../_shared/http.ts'
import { PRODUCT } from '../_shared/product.ts'
import { provider } from '../_shared/providers.ts'
import { settle } from '../_shared/settle.ts'

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/

serveApp(async (user, body) => {
  if (typeof body.purchase !== 'string' || !UUID.test(body.purchase)) return { error: 'input' }
  const look = () => rpc('look_at_purchase', { p_user: user, p_purchase: body.purchase })
  const row = await look()
  if (!row) return { error: 'unknown' }

  const cancel = body.cancel === true
  if (['pending', 'failed', 'cancelled'].includes(row.status) && row.checkout_id && (row.due || cancel)) {
    const gateway = provider(row.provider, env)
    const now = await gateway.fetch(row.checkout_id)
    await settle(row.provider, row.id, now)
    if (now.payment?.status !== 'paid' && row.status !== 'cancelled') {
      const closed = !now.open || (cancel && await gateway.expire(row.checkout_id))
      if (closed) await rpc('cancel_purchase', { p_purchase: row.id })
    }
  } else if (cancel && !row.checkout_id) {
    await rpc('cancel_purchase', { p_purchase: row.id })
  }

  return {
    status: (await look()).status,
    owned: await rpc('has_entitlement', { p_user: user, p_entitlement: PRODUCT.id }),
  }
})
