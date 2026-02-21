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
    return <p className="p-6 text-sm text-[var(--color-text-muted)]">Checking session...</p>
  }

  if (authQuery.isError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--color-bg)] p-4">
        <GoogleLoginForm
          onLoggedIn={() => {
            void authQuery.refetch()
          }}
        />
      </div>
    )
  }

  return <>{children}</>
}
