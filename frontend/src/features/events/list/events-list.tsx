import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import dayjs from 'dayjs'
import type { EventType } from '@simply-bound/shared'
import { apiClient } from '@/app/api/client'
import { EventItem } from './event-item'
import { EventsListErrorState } from './events-list-error-state'

type EventTypeFilter = 'all' | 'mine' | EventType

const filterLabels: Record<EventTypeFilter, string> = {
  all: 'All Events',
  mine: '🗂 My Events',
  walk: '🚶 Walks',
  group_walk: '👥 Group Walks',
  dog_sitting: '🐶 Dog Sitting',
}

export const EventsList = () => {
  const [filter, setFilter] = useState<EventTypeFilter>('all')
  const [showExpired, setShowExpired] = useState(false)
  const navigate = useNavigate()

  const query = useQuery({
    queryKey: ['events', 'requests'],
    queryFn: () => apiClient.events.listRequests(undefined, 20),
  })

  const meQuery = useQuery({
    queryKey: ['users', 'me'],
    queryFn: () => apiClient.users.me(),
  })

  const now = dayjs()

  const filtered = query.data?.items
    .filter((event) => {
      if (!showExpired && dayjs(event.requestedAt).isBefore(now)) {
        return false
      }

      if (filter === 'all') {
        return event.requesterUserId !== meQuery.data?.id
      }
      if (filter === 'mine') {
        return event.requesterUserId === meQuery.data?.id
      }
      return event.eventType === filter
    })
    .sort((firstEvent, secondEvent) => {
      const firstTime = dayjs(firstEvent.requestedAt).valueOf()
      const secondTime = dayjs(secondEvent.requestedAt).valueOf()

      if (firstTime !== secondTime) {
        return secondTime - firstTime
      }

      return secondEvent.id.localeCompare(firstEvent.id)
    })
    ?? []

  return (
    <div className="px-4 pt-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-[var(--color-text)]">Upcoming Events</h2>
        <button
          className="rounded-full px-3 py-1 text-xs font-medium text-white"
          style={{ background: 'var(--gradient-brand)' }}
          onClick={() => {
            void navigate({ to: '/events/new' })
          }}
        >
          + New
        </button>
      </div>

      {/* Filter pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {(Object.keys(filterLabels) as EventTypeFilter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${filter === f
              ? 'border-transparent text-white'
              : 'border-[var(--color-border)] text-[var(--color-text-muted)]'
              }`}
            style={filter === f ? { background: 'var(--gradient-brand)' } : undefined}
          >
            {filterLabels[f]}
          </button>
        ))}
      </div>

      <label className="inline-flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
        <input
          type="checkbox"
          className="h-4 w-4 rounded border-[var(--color-border)]"
          checked={showExpired}
          onChange={(event) => {
            setShowExpired(event.target.checked)
          }}
        />
        Show expired events
      </label>

      {/* List */}
      {query.isLoading && (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={String(i)} className="h-20 animate-pulse rounded-2xl bg-[var(--color-border)]" />
          ))}
        </div>
      )}

      {query.isError && (
        <EventsListErrorState />
      )}

      {!query.isLoading && !query.isError && filtered.length === 0 && (
        <div className="flex flex-col items-center gap-3 py-12 text-center">
          <div className="text-5xl">{filter === 'group_walk' ? '👥' : filter === 'dog_sitting' ? '🐶' : filter === 'mine' ? '🗂' : '🚶'}</div>
          <p className="text-base font-medium text-[var(--color-text)]">No events yet</p>
          <p className="text-sm text-[var(--color-text-muted)]">
            {filter === 'all'
              ? 'Create an event to find a companion'
              : `No ${filterLabels[filter].toLowerCase()} found`}
          </p>
        </div>
      )}

      {!query.isLoading && !query.isError && filtered.length > 0 && (
        <ul className="space-y-3">
          {filtered.map((event) => (
            <EventItem
              key={event.id}
              event={event}
              isExpired={dayjs(event.requestedAt).isBefore(now)}
              isOwner={event.requesterUserId === meQuery.data?.id}
              onClick={(eventId) => {
                void navigate({ to: '/events/$eventId', params: { eventId } })
              }}
            />
          ))}
        </ul>
      )}
    </div>
  )
}
