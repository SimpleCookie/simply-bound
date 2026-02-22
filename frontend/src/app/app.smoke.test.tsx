import { render, screen } from '@testing-library/react'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import { AppProviders } from '@/app/providers/app-providers'
import { AppRouterProvider } from '@/app/router'
import { AuthGate } from '@/features/auth/components/auth-gate'

vi.mock('@/app/api/client', () => {
  return {
    apiClient: {
      auth: {
        me: vi.fn(async () => ({
          id: '11111111-1111-4111-8111-111111111111',
          email: 'demo@simplybound.app',
          displayName: 'Demo User',
          avatarUrl: null,
          photoUrls: [],
          bio: 'Demo bio',
          age: 29,
          gender: 'Woman',
          education: 'Bachelor in Design',
          role: 'member',
          isVerified: true,
          googleSub: 'google-demo@simplybound.app',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          deletedAt: null,
        })),
        loginWithGoogle: vi.fn(),
        refresh: vi.fn(),
        logout: vi.fn(),
      },
      users: {
        me: vi.fn(async () => ({
          id: '11111111-1111-4111-8111-111111111111',
          email: 'demo@simplybound.app',
          displayName: 'Demo User',
          avatarUrl: null,
          photoUrls: [],
          bio: 'Demo bio',
          age: 29,
          gender: 'Woman',
          education: 'Bachelor in Design',
          role: 'member',
          isVerified: true,
          googleSub: 'google-demo@simplybound.app',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          deletedAt: null,
        })),
        updateMe: vi.fn(),
        list: vi.fn(async () => ({
          items: [],
          nextCursor: null,
        })),
      },
      events: {
        listRequests: vi.fn(async () => ({
          items: [],
          nextCursor: null,
        })),
        createRequest: vi.fn(),
        createPlan: vi.fn(),
        updatePlanStatus: vi.fn(),
      },
      messaging: {
        listMessages: vi.fn(async () => ({
          items: [],
          nextCursor: null,
        })),
        getConversationByEventPlan: vi.fn(),
        sendMessage: vi.fn(),
        reportMessage: vi.fn(),
      },
      notifications: {
        list: vi.fn(async () => ({
          items: [],
          nextCursor: null,
        })),
        markRead: vi.fn(),
      },
      safety: {
        blockUser: vi.fn(),
        reportUser: vi.fn(),
      },
    },
  }
})

describe('frontend smoke', () => {
  beforeAll(() => {
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }))
  })

  it('renders app shell after authenticated gate check', async () => {
    render(
      <AppProviders>
        <AuthGate>
          <AppRouterProvider />
        </AuthGate>
      </AppProviders>,
    )

    expect(await screen.findByText('Simply Bound')).toBeTruthy()
    // Bottom nav and header tab label are both rendered after auth
    expect(screen.getAllByText('Events').length).toBeGreaterThan(0)
  })
})
