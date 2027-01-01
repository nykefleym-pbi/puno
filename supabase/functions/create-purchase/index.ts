// Opens a checkout for Punô Unlimited. The app sends nothing but its session:
// the price, the product and the return address are all decided here.
import { env, origins, rpc, serveApp } from '../_shared/http.ts'
import { PRODUCT } from '../_shared/product.ts'
import { provider, providerName } from '../_shared/providers.ts'
import { settle } from '../_shared/settle.ts'

serveApp(async (user, _body, request) => {
  const name = providerName(env)
  const gateway = provider(name, env)
  const from = request.headers.get('Origin') ?? ''
  const home = origins().includes(from) ? from : origins()[0]

  // Twice at most: once more when the open checkout turns out to be closed.
  for (let turn = 0; turn < 2; turn++) {
    const started = await rpc('start_purchase', {
      p_user: user, p_entitlement: PRODUCT.id, p_provider: name,
      p_amount: PRODUCT.amount, p_currency: PRODUCT.currency,
    })
    if (started.state === 'owned') return { state: 'owned' }
    if (started.state === 'slow') return { error: 'slow' }

    if (started.stale_checkout_id) {
      await provider(started.stale_provider, env).expire(started.stale_checkout_id)
        .catch((error) => console.error(error))
    }

    if (started.checkout_id) {
      // Ask first, so nobody is sent to pay a second time.
      const now = await gateway.fetch(started.checkout_id)
      await settle(name, started.id, now)
      if (now.payment?.status === 'paid') return { state: 'owned' }
      if (now.open) return { state: 'open', purchase: started.id, url: started.checkout_url }
      await rpc('cancel_purchase', { p_purchase: started.id })
      continue
    }

    let made
    try {
      made = await gateway.create({
        reference: started.id, name: PRODUCT.name, description: PRODUCT.description,
        amount: PRODUCT.amount, currency: PRODUCT.currency,
        success: `${home}/?bayad=ok`, cancel: `${home}/?bayad=hindi`,
      })
    } catch (error) {
      // The gateway remembers a failed try, so the next one needs a new row.
      await rpc('cancel_purchase', { p_purchase: started.id })
      throw error
    }
    const kept = await rpc('attach_checkout', {
      p_purchase: started.id, p_checkout_id: made.id, p_checkout_url: made.url,
    })
    // Two taps at once: the first checkout is the one that counts.
    if (kept.checkout_id !== made.id) await gateway.expire(made.id).catch((error) => console.error(error))
    if (!kept.checkout_url || kept.status !== 'pending') break
    return { state: 'open', purchase: started.id, url: kept.checkout_url }
  }
  throw new Error('Could not open a checkout')
})
