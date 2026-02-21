import { createHmac, randomBytes } from 'node:crypto'
import { env } from './env'

const base64UrlEncode = (value: string): string => Buffer.from(value).toString('base64url')
const base64UrlDecode = (value: string): string => Buffer.from(value, 'base64url').toString('utf8')

export const issueAccessToken = (userId: string): string => {
  const payload = base64UrlEncode(JSON.stringify({ sub: userId, iat: Date.now() }))
  const signature = createHmac('sha256', env.ACCESS_TOKEN_SECRET).update(payload).digest('base64url')
  return `${payload}.${signature}`
}

export const verifyAccessToken = (token: string): { readonly userId: string } | null => {
  const [payload, signature] = token.split('.')
  if (!payload || !signature) {
    return null
  }

  const expected = createHmac('sha256', env.ACCESS_TOKEN_SECRET).update(payload).digest('base64url')
  if (signature !== expected) {
    return null
  }

  const parsed = JSON.parse(base64UrlDecode(payload)) as { readonly sub?: string }
  if (!parsed.sub) {
    return null
  }

  return { userId: parsed.sub }
}

export const generateRefreshToken = (): string => randomBytes(64).toString('hex')

export const hashRefreshToken = (token: string): string =>
  createHmac('sha256', env.COOKIE_SECRET).update(token).digest('hex')
