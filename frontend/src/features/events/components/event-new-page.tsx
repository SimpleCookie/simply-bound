import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import type { EventType } from '@simply-bound/shared'
import { useState } from 'react'
import { apiClient } from '@/app/api/client'

const formatToday = (): string => {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export const EventNewPage = () => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [eventType, setEventType] = useState<EventType>('walk')
  const [city, setCity] = useState('')
  const [date, setDate] = useState(formatToday())
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [notes, setNotes] = useState('')

  const createMutation = useMutation({
    mutationFn: () => {
      const requestedAt = new Date(`${date}T${startTime}`).toISOString()
      const trimmedNotes = notes.trim()
      const dogSittingEnd = eventType === 'dog_sitting' && endTime ? `\nEnd time: ${endTime}` : ''

      return apiClient.events.createRequest({
        eventType,
        city,
        notes: (trimmedNotes + dogSittingEnd).trim() || null,
        requestedAt,
      })
    },
    onSuccess: async (created) => {
      await queryClient.invalidateQueries({ queryKey: ['events', 'requests'] })
      void navigate({ to: '/events/$eventId', params: { eventId: created.id } })
    },
  })

  return (
    <div className="mx-auto max-w-lg space-y-4 p-4">
      <button
        className="text-xs text-[var(--color-text-muted)] underline"
        onClick={() => { void navigate({ to: '/', search: { tab: 'events' } }) }}
      >
        ← Back to Events
      </button>

      <section className="space-y-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
        <h2 className="text-lg font-semibold text-[var(--color-text)]">Create new event</h2>

        <label className="grid gap-1 text-xs text-[var(--color-text-muted)]">
          Event type
          <select
            aria-label="Event type"
            value={eventType}
            onChange={(evt) => { setEventType(evt.target.value as EventType) }}
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm"
          >
            <option value="walk">Walk</option>
            <option value="group_walk">Group walk</option>
            <option value="dog_sitting">Dog sitting</option>
          </select>
        </label>

        <label className="grid gap-1 text-xs text-[var(--color-text-muted)]">
          City
          <input
            aria-label="City"
            value={city}
            onChange={(evt) => { setCity(evt.target.value) }}
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm"
          />
        </label>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="grid gap-1 text-xs text-[var(--color-text-muted)]">
            Date
            <input
              aria-label="Date"
              type="date"
              value={date}
              onChange={(evt) => { setDate(evt.target.value) }}
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm"
            />
          </label>

          <label className="grid gap-1 text-xs text-[var(--color-text-muted)]">
            Start time
            <input
              aria-label="Start time"
              type="time"
              value={startTime}
              onChange={(evt) => { setStartTime(evt.target.value) }}
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm"
            />
          </label>
        </div>

        {eventType === 'dog_sitting' && (
          <label className="grid gap-1 text-xs text-[var(--color-text-muted)]">
            End time (dog sitting)
            <input
              aria-label="End time"
              type="time"
              value={endTime}
              onChange={(evt) => { setEndTime(evt.target.value) }}
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm"
            />
          </label>
        )}

        <label className="grid gap-1 text-xs text-[var(--color-text-muted)]">
          Notes
          <textarea
            aria-label="Notes"
            value={notes}
            onChange={(evt) => { setNotes(evt.target.value) }}
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm"
            maxLength={500}
          />
        </label>

        {createMutation.isError && (
          <p className="text-sm text-[var(--color-danger)]">Could not create event. Please check the fields.</p>
        )}

        <button
          className="rounded-xl px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
          style={{ background: 'var(--gradient-brand)' }}
          disabled={createMutation.isPending || !city.trim() || !date || !startTime}
          onClick={() => { void createMutation.mutateAsync() }}
        >
          {createMutation.isPending ? 'Creating…' : 'Create event'}
        </button>
      </section>
    </div>
  )
}
