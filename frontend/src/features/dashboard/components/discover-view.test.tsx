import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DiscoverProfilePage } from '@/features/users/components/discover-profile-page'
import { DiscoverView } from './discover-view'

const mockNavigate = vi.fn()

const mocked = vi.hoisted(() => ({
  listUsers: vi.fn(async () => ({
    items: [
      {
        id: 'user-1',
        displayName: 'Alex',
        avatarUrl: null,
        photoUrls: ['https://example.com/alex-1.jpg'],
        bio: 'Dog-loving and intentional about dating.',
        age: 30,
        gender: 'woman',
        education: 'Master',
      },
      {
        id: 'user-2',
        displayName: 'Sam',
        avatarUrl: null,
        photoUrls: ['https://example.com/sam-1.jpg'],
        bio: 'Looking for a meaningful connection.',
        age: 32,
        gender: 'man',
        education: 'Bachelor',
      },
    ],
    nextCursor: null,
  })),
}))

vi.mock('@tanstack/react-router', async () => {
  const actual = await vi.importActual<typeof import('@tanstack/react-router')>('@tanstack/react-router')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

vi.mock('@/app/api/client', () => ({
  apiClient: {
    users: {
      list: mocked.listUsers,
    },
  },
}))

describe('Discover flow', () => {
  it('navigates to routed profile page when clicking View profile', async () => {
    const client = new QueryClient()

    render(
      <QueryClientProvider client={client}>
        <DiscoverView />
      </QueryClientProvider>,
    )

    const buttons = await screen.findAllByRole('button', { name: 'View profile' })
    fireEvent.click(buttons[0])

    expect(mockNavigate).toHaveBeenCalledWith({
      to: '/discover/$userId',
      params: { userId: 'user-1' },
    })
  })

  it('moves to the next profile from routed profile page', async () => {
    const client = new QueryClient()

    render(
      <QueryClientProvider client={client}>
        <DiscoverProfilePage userId="user-1" />
      </QueryClientProvider>,
    )

    await screen.findByText('Alex')

    fireEvent.click(screen.getByRole('button', { name: 'Next' }))

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith({
        to: '/discover/$userId',
        params: { userId: 'user-2' },
      })
    })
  })

  it('returns to discover tab when clicking Back to Discover', async () => {
    const client = new QueryClient()

    render(
      <QueryClientProvider client={client}>
        <DiscoverProfilePage userId="user-1" />
      </QueryClientProvider>,
    )

    await screen.findByText('Alex')
    fireEvent.click(screen.getByRole('button', { name: '← Back to Discover' }))

    expect(mockNavigate).toHaveBeenCalledWith({
      to: '/',
      search: { tab: 'discover' },
    })
  })
})
