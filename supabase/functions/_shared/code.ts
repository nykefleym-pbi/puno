// Recovery codes: 25 characters of Crockford base32, 125 random bits. With that
// much randomness a plain SHA-256 is enough. There is nothing to guess.
const LETTERS = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'

export function makeCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(25))
  const code = [...bytes].map((b) => LETTERS[b & 31]).join('')
  return `PUNO-${code.match(/.{5}/g)!.join('-')}`
}

// Forgives what hands do to a code: small letters, spaces, a missing prefix,
// O for 0, and I or L for 1. Null when it can't be a code at all.
export function readCode(typed: unknown) {
  if (typeof typed !== 'string' || typed.length > 100) return null
  let code = typed.toUpperCase().replace(/[^0-9A-Z]/g, '')
  if (code.length === 29 && /^PUN[O0]/.test(code)) code = code.slice(4)
  code = code.replace(/O/g, '0').replace(/[IL]/g, '1')
  return /^[0-9A-HJKMNP-TV-Z]{25}$/.test(code) ? code : null
}

const hex = (buffer: ArrayBuffer) =>
  [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, '0')).join('')

export const sha256 = async (text: string) =>
  hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)))

export async function hmac(secret: string, text: string) {
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'],
  )
  return hex(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(text)))
}

// Takes the same time wherever the first difference is.
export function same(a: string, b: string) {
  if (a.length !== b.length) return false
  let off = 0
  for (let i = 0; i < a.length; i++) off |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return off === 0
}
