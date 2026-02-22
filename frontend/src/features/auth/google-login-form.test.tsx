import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { GoogleLoginForm } from './google-login-form'

const queryClient = new QueryClient()

describe('GoogleLoginForm', () => {
  it('renders sign in call to action', () => {
    render(
      <QueryClientProvider client={queryClient}>
        <GoogleLoginForm onLoggedIn={() => undefined} />
      </QueryClientProvider>,
    )
    expect(screen.getByText('Continue with Google')).toBeTruthy()
  })
})
