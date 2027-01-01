import { NotSetUp } from './errors.ts'
import type { Env } from './providers.ts'

export const env: Env = (name) => Deno.env.get(name) || undefined

// The addresses the app is served from, like https://puno.example. Only these
// may call the functions from a browser, and only these are returned to after
// paying, so a borrowed link can't send a buyer somewhere else.
export function origins() {
  const list = (env('APP_URLS') ?? '').split(',').map((u) => u.trim().replace(/\/+$/, '')).filter(Boolean)
  if (!list.length) throw new NotSetUp('APP_URLS')
  return list
}

const headers = (request: Request) => {
  const origin = request.headers.get('Origin') ?? ''
  return {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store',
    Vary: 'Origin',
    ...(origins().includes(origin) && {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
      'Access-Control-Allow-Methods': 'POST',
      'Access-Control-Max-Age': '3600',
    }),
  }
}

// Every function the app calls goes through here: CORS, POST only, a user that
// Supabase itself vouches for, a small JSON body, and no inner error let out.
export function serveApp(
  // deno-lint-ignore no-explicit-any
  handle: (user: string, body: Record<string, any>, request: Request) => Promise<{ error?: string; [k: string]: unknown }>,
) {
  Deno.serve(async (request) => {
    try {
      const answer = (status: number, body: unknown) =>
        new Response(JSON.stringify(body), { status, headers: headers(request) })
      if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: headers(request) })
      if (request.method !== 'POST') return answer(405, { error: 'method' })
      const user = await whoIs(request)
      if (!user) return answer(401, { error: 'user' })
      const text = await request.text()
      let body = {}
      if (text) {
        if (text.length > 2000) return answer(413, { error: 'body' })
        try {
          body = JSON.parse(text)
        } catch {
          return answer(400, { error: 'body' })
        }
        if (typeof body !== 'object' || !body) return answer(400, { error: 'body' })
      }
      const result = await handle(user, body, request)
      const status = { slow: 429, unknown: 404, input: 400 }[result.error ?? ''] ?? 200
      return answer(status, result)
    } catch (error) {
      console.error(error instanceof NotSetUp ? `Not set up: ${error.message}` : error)
      let safe = {}
      try {
        safe = headers(request)
      } catch { /* APP_URLS is what is missing */ }
      return new Response(JSON.stringify({ error: 'server' }), { status: 500, headers: safe })
    }
  })
}

// deno-lint-ignore no-explicit-any
type Json = any

const url = () => env('SUPABASE_URL')!

// Supabase gives both to every function by itself. The new secret key first,
// since a project may have its old service_role key switched off.
function secretKey() {
  const keys = env('SUPABASE_SECRET_KEYS')
  const found = keys && JSON.parse(keys)
  return found?.default ?? env('SUPABASE_SERVICE_ROLE_KEY') ?? (() => {
    throw new NotSetUp('SUPABASE_SECRET_KEYS')
  })()
}

// Asks Supabase Auth who this is, rather than reading the token ourselves, so a
// deleted user or a forged token is nobody.
async function whoIs(request: Request) {
  const token = request.headers.get('Authorization')
  if (!token?.startsWith('Bearer ')) return null
  const response = await fetch(`${url()}/auth/v1/user`, {
    headers: { apikey: secretKey(), Authorization: token },
  })
  if (response.status >= 500) throw new Error(`Auth: ${response.status}`)
  if (!response.ok) return null
  const user: Json = await response.json()
  return typeof user.id === 'string' && user.role === 'authenticated' ? user.id as string : null
}

export async function rpc(name: string, args: Record<string, unknown>): Promise<Json> {
  const key = secretKey()
  const response = await fetch(`${url()}/rest/v1/rpc/${name}`, {
    method: 'POST',
    headers: {
      apikey: key,
      'Content-Type': 'application/json',
      // The older key is a token and has to be sent as one too.
      ...(!key.startsWith('sb_') && { Authorization: `Bearer ${key}` }),
    },
    body: JSON.stringify(args),
  })
  if (!response.ok) throw new Error(`${name}: ${response.status} ${await response.text()}`)
  return response.json()
}
