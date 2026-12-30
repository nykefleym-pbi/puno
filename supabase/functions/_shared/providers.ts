import { paymongo } from './paymongo.ts'

// A gateway is one object with these four functions. To change gateways, write
// another file like paymongo.ts, add it below, and set PAYMENT_PROVIDER.
export type Checkout = {
  id: string
  url: string | null
  open: boolean
  payment: Payment | null
}
export type Payment = {
  id: string | null
  status: 'paid' | 'failed'
  amount: number
  currency: string
}
export type Event =
  | { kind: 'payment'; id: string; type: string; reference: string | null; checkout: string | null; payment: Payment }
  | { kind: 'refund'; id: string; type: string; refund: string; payment: string; amount: number; currency: string; status: 'pending' | 'succeeded' | 'failed' }
  | { kind: 'other'; id: string; type: string }

export type Provider = {
  create(order: {
    reference: string; name: string; description: string; amount: number; currency: string
    success: string; cancel: string
  }): Promise<Checkout>
  fetch(checkout: string): Promise<Checkout>
  // True when the checkout can no longer be paid.
  expire(checkout: string): Promise<boolean>
  // Throws BadSignature unless the gateway itself signed this exact body.
  read(body: string, headers: Headers): Promise<Event>
}

export type Env = (name: string) => string | undefined

const all: Record<string, (env: Env) => Provider> = { paymongo }

export const providerName = (env: Env) => env('PAYMENT_PROVIDER') || 'paymongo'

export function provider(name: string, env: Env): Provider {
  if (!Object.hasOwn(all, name)) throw new Error(`No such payment provider: ${name}`)
  return all[name](env)
}
