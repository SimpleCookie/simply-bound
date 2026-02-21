import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { apiClient } from '@/app/api/client'
import { setAccessToken } from '@/app/api/token-store'

type GoogleLoginFormProps = {
  readonly onLoggedIn: () => void
}

export const GoogleLoginForm = ({ onLoggedIn }: GoogleLoginFormProps) => {
  const [email, setEmail] = useState('demo@simplybound.app')

  const mutation = useMutation({
    mutationFn: async () => {
      const response = await apiClient.auth.loginWithGoogle({
        idToken: `stub-${email}`,
      })
      setAccessToken(response.accessToken)
    },
    onSuccess: () => {
      onLoggedIn()
    },
  })

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4"
      onSubmit={(event) => {
        event.preventDefault()
        void mutation.mutateAsync()
      }}
    >
      <h2 className="text-lg font-semibold text-[var(--color-text)]">Sign in with Google (stub)</h2>
      <input
        type="email"
        className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)]"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value)
        }}
      />
      <button
        type="submit"
        className="rounded-md bg-[var(--color-accent)] px-3 py-2 text-white disabled:opacity-60"
        disabled={mutation.isPending}
      >
        {mutation.isPending ? 'Signing in...' : 'Continue'}
      </button>
    </form>
  )
}
