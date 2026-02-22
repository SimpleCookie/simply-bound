import { useQuery } from '@tanstack/react-query'
import type { PropsWithChildren } from 'react'
import { apiClient } from '@/app/api/client'
import { GoogleLoginForm } from './google-login-form'

export const AuthGate = ({ children }: PropsWithChildren) => {
  const authQuery = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: () => apiClient.auth.me(),
    retry: false,
  })

  if (authQuery.isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center" style={{ background: 'var(--gradient-brand)' }}>
        <div className="flex flex-col items-center gap-3">
          <svg className="h-8 w-8 animate-spin text-white" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
          <p className="text-sm text-white/80">Loading…</p>
        </div>
      </div>
    )
  }

  if (authQuery.isError) {
    return (
      <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4">
        {/* Gradient background */}
        <div className="absolute inset-0 -z-10" style={{ background: 'var(--gradient-brand)' }} />

        {/* Decorative blobs */}
        <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

        {/* Card */}
        <div className="relative z-10 w-full max-w-sm rounded-3xl bg-[var(--color-surface)] p-8 shadow-2xl">
          {/* App logo & tagline */}
          <div className="mb-8 text-center">
            <div
              className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl text-3xl shadow-lg"
              style={{ background: 'var(--gradient-brand)' }}
            >
              🐾
            </div>
            <h1 className="text-2xl font-bold text-[var(--color-text)]">Simply Bound</h1>
            <p className="mt-1 text-sm text-[var(--color-text-muted)]">
              Find your perfect walk companion
            </p>
          </div>

          <GoogleLoginForm
            onLoggedIn={() => {
              void authQuery.refetch()
            }}
          />
        </div>

        {/* Bottom taglines */}
        <p className="relative z-10 mt-6 text-center text-xs text-white/60">
          Meet people. Walk together. Build bonds.
        </p>
      </div>
    )
  }

  return <>{children}</>
}
