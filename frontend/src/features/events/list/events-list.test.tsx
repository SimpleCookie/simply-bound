import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { EventsList } from './events-list'

const mockNavigate = vi.fn()

vi.mock('@tanstack/react-router', async () => {
  const actual = await vi.importActual<typeof import('@tanstack/react-router')>('@tanstack/react-router')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

vi.mock('@/app/api/client', () => ({
  apiClient: {
    events: {
      listRequests: vi.fn(async () => ({
        items: [
          {
            id: 'event-own-1',
            requesterUserId: 'user-1',
            eventType: 'walk',
            city: 'Uppsala',
            notes: 'My own event',
            requestedAt: new Date().toISOString(),
            status: 'open',
            createdAt: new Date().toISOString(),
            deletedAt: null,
          },
          {
            id: 'event-1',
            requesterUserId: 'user-2',
            eventType: 'walk',
            city: 'Stockholm',
            notes: 'Evening walk',
            requestedAt: new Date().toISOString(),
            status: 'open',
            createdAt: new Date().toISOString(),
            deletedAt: null,
          },
        ],
        nextCursor: null,
      })),
    },
    users: {
      me: vi.fn(async () => ({
        id: 'user-1',
        email: 'demo@simplybound.app',
        displayName: 'Demo User',
        avatarUrl: null,
        photoUrls: [],
        bio: null,
        age: null,
        gender: null,
        education: null,
        role: 'member',
        isVerified: true,
        googleSub: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        deletedAt: null,
      })),
    },
  },
}))

describe('EventsList', () => {
  it('hides own events in All Events and shows them in My Events', async () => {
    const client = new QueryClient()

    render(
      <QueryClientProvider client={client}>
        <EventsList />
      </QueryClientProvider>,
    )

    await screen.findByText('Stockholm')
    expect(screen.queryByText('Uppsala')).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: '🗂 My Events' }))
    expect(await screen.findByText('Uppsala')).toBeTruthy()
    expect(screen.queryByText('Stockholm')).toBeNull()
  })

  it('navigates to detail page when event is clicked and to create page from +New', async () => {
    const client = new QueryClient()

    render(
      <QueryClientProvider client={client}>
        <EventsList />
      </QueryClientProvider>,
    )

    const eventTitle = await screen.findByText('Stockholm')
    fireEvent.click(eventTitle)

    expect(mockNavigate).toHaveBeenCalledWith({
      to: '/events/$eventId',
      params: { eventId: 'event-1' },
    })

    fireEvent.click(screen.getByText('+ New'))
    expect(mockNavigate).toHaveBeenCalledWith({ to: '/events/new' })
  })
})
