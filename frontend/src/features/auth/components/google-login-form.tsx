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
      className="flex w-full flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        void mutation.mutateAsync()
      }}
    >
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-[var(--color-text-muted)] uppercase tracking-wide">
          Email address
        </label>
        <input
          type="email"
          className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-[var(--color-text)] text-base placeholder-[var(--color-text-muted)] transition-colors"
          value={email}
          placeholder="your@email.com"
          onChange={(event) => {
            setEmail(event.target.value)
          }}
        />
      </div>

      {mutation.isError && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-[var(--color-danger)]">
          Sign in failed. Please try again.
        </p>
      )}

      <button
        type="submit"
        className="relative w-full rounded-xl py-3 text-base font-semibold text-white transition-opacity disabled:opacity-60"
        style={{ background: 'var(--gradient-brand)' }}
        disabled={mutation.isPending}
      >
        {mutation.isPending ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
            </svg>
            Signing in…
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white">
              <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
            </svg>
            Continue with Google
          </span>
        )}
      </button>

      <p className="text-center text-xs text-[var(--color-text-muted)]">
        Dev mode — any valid email signs in as that account
      </p>
    </form>
  )
}
