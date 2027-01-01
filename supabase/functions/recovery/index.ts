// Recovery codes. {action: 'issue'} gives a new code to a phone that holds the
// unlock. {action: 'redeem', code} gives the unlock to a phone that has a code.
import { hmac, makeCode, readCode, sha256 } from '../_shared/code.ts'
import { env, rpc, serveApp } from '../_shared/http.ts'
import { PRODUCT } from '../_shared/product.ts'

// The network an attempt came from, as a hash that can't be turned back.
function network(request: Request) {
  const ip = request.headers.get('cf-connecting-ip')
    ?? request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'none'
  return hmac(env('SUPABASE_SERVICE_ROLE_KEY') ?? env('SUPABASE_SECRET_KEYS')!, ip)
}

serveApp(async (user, body, request) => {
  if (body.action === 'issue') {
    const code = makeCode()
    const kept = await rpc('issue_recovery_code', {
      p_user: user, p_entitlement: PRODUCT.id, p_code_hash: await sha256(readCode(code)!),
    })
    return kept ? { code } : { error: 'unknown' }
  }
  if (body.action === 'redeem') {
    const code = readCode(body.code)
    // Not even the shape of a code. No need to spend one of the five tries.
    if (!code) return { result: 'wrong' }
    const result = await rpc('redeem_recovery_code', {
      p_user: user, p_code_hash: await sha256(code), p_ip_hash: await network(request),
    })
    return result === 'slow' ? { error: 'slow' } : { result }
  }
  return { error: 'input' }
})
