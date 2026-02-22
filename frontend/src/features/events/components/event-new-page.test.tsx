import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { EventNewPage } from './event-new-page'

const mockNavigate = vi.fn()
const mocked = vi.hoisted(() => ({
  createRequest: vi.fn(async () => ({
    id: 'new-event-1',
    requesterUserId: 'user-1',
    eventType: 'dog_sitting',
    city: 'Gothenburg',
    notes: 'Need someone kind with dogs',
    requestedAt: new Date().toISOString(),
    status: 'open',
    createdAt: new Date().toISOString(),
    deletedAt: null,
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
    events: {
      createRequest: mocked.createRequest,
    },
  },
}))

describe('EventNewPage', () => {
  it('creates a new event and navigates to the event detail page', async () => {
    const client = new QueryClient()

    render(
      <QueryClientProvider client={client}>
        <EventNewPage />
      </QueryClientProvider>,
    )

    fireEvent.change(screen.getByLabelText('Event type'), { target: { value: 'dog_sitting' } })
    fireEvent.change(screen.getByLabelText('City'), { target: { value: 'Gothenburg' } })
    fireEvent.change(screen.getByLabelText('Date'), { target: { value: '2026-03-01' } })
    fireEvent.change(screen.getByLabelText('Start time'), { target: { value: '10:00' } })
    fireEvent.change(screen.getByLabelText('End time'), { target: { value: '16:00' } })
    fireEvent.change(screen.getByLabelText('Notes'), { target: { value: 'Need someone kind with dogs' } })

    fireEvent.click(screen.getByText('Create event'))

    await waitFor(() => {
      expect(mocked.createRequest).toHaveBeenCalledTimes(1)
    })

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith({
        to: '/events/$eventId',
        params: { eventId: 'new-event-1' },
      })
    })
  })
})
