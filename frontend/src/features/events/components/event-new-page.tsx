import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { useReducer } from 'react'
import { apiClient } from '@/app/api/client'
import { defaultEventNewFormState, eventNewFormReducer } from './event-new-form-reducer'

export const EventNewPage = () => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [formState, formDispatch] = useReducer(eventNewFormReducer, defaultEventNewFormState)

  const createMutation = useMutation({
    mutationFn: () => {
      const requestedAt = new Date(`${formState.date}T${formState.startTime}`).toISOString()
      const trimmedNotes = formState.notes.trim()
      const dogSittingEnd = formState.eventType === 'dog_sitting' && formState.endTime ? `\nEnd time: ${formState.endTime}` : ''

      return apiClient.events.createRequest({
        eventType: formState.eventType,
        city: formState.city,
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
            value={formState.eventType}
            onChange={(evt) => {
              formDispatch({ type: 'setEventType', value: evt.target.value as typeof formState.eventType })
            }}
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
            value={formState.city}
            onChange={(evt) => { formDispatch({ type: 'setCity', value: evt.target.value }) }}
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm"
          />
        </label>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="grid gap-1 text-xs text-[var(--color-text-muted)]">
            Date
            <input
              aria-label="Date"
              type="date"
              value={formState.date}
              onChange={(evt) => { formDispatch({ type: 'setDate', value: evt.target.value }) }}
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm"
            />
          </label>

          <label className="grid gap-1 text-xs text-[var(--color-text-muted)]">
            Start time
            <input
              aria-label="Start time"
              type="time"
              value={formState.startTime}
              onChange={(evt) => { formDispatch({ type: 'setStartTime', value: evt.target.value }) }}
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm"
            />
          </label>
        </div>

        {formState.eventType === 'dog_sitting' && (
          <label className="grid gap-1 text-xs text-[var(--color-text-muted)]">
            End time (dog sitting)
            <input
              aria-label="End time"
              type="time"
              value={formState.endTime}
              onChange={(evt) => { formDispatch({ type: 'setEndTime', value: evt.target.value }) }}
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm"
            />
          </label>
        )}

        <label className="grid gap-1 text-xs text-[var(--color-text-muted)]">
          Notes
          <textarea
            aria-label="Notes"
            value={formState.notes}
            onChange={(evt) => { formDispatch({ type: 'setNotes', value: evt.target.value }) }}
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
          disabled={createMutation.isPending || !formState.city.trim() || !formState.date || !formState.startTime}
          onClick={() => { void createMutation.mutateAsync() }}
        >
          {createMutation.isPending ? 'Creating…' : 'Create event'}
        </button>
      </section>
    </div>
  )
}
