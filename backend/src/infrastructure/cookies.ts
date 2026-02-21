import type { FastifyReply } from 'fastify'

const refreshCookieName = 'sb_refresh_token'

export const setRefreshCookie = (reply: FastifyReply, refreshToken: string): void => {
  reply.setCookie(refreshCookieName, refreshToken, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env['NODE_ENV'] === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  })
}

export const clearRefreshCookie = (reply: FastifyReply): void => {
  reply.clearCookie(refreshCookieName, {
    path: '/',
  })
}

export const readRefreshCookie = (cookies: Partial<Record<string, string>>): string | null =>
  cookies[refreshCookieName] ?? null
