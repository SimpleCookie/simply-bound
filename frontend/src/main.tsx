import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AppProviders } from '@/app/providers/app-providers'
import { AppRouterProvider } from '@/app/router'
import { AuthGate } from '@/features/auth/components/auth-gate'
import './index.css'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element not found')
}

createRoot(rootElement).render(
  <StrictMode>
    <AppProviders>
      <AuthGate>
        <AppRouterProvider />
      </AuthGate>
    </AppProviders>
  </StrictMode>,
)
