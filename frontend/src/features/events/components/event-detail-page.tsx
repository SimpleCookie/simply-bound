import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import type { EventType } from '@simply-bound/shared'
import dayjs from 'dayjs'
import { useEffect, useState } from 'react'
import { apiClient } from '@/app/api/client'

type EventDetailPageProps = {
  readonly eventId: string
}

export const EventDetailPage = ({ eventId }: EventDetailPageProps) => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [interestMessage, setInterestMessage] = useState('')
  const [editEventType, setEditEventType] = useState<EventType>('walk')
  const [editCity, setEditCity] = useState('')
  const [editNotes, setEditNotes] = useState('')
  const [editRequestedAt, setEditRequestedAt] = useState('')
  const [isEditing, setIsEditing] = useState(false)

  const detailQuery = useQuery({
    queryKey: ['events', 'request', eventId],
    queryFn: () => apiClient.events.getRequestDetail(eventId),
  })

  const interestedUsersQuery = useQuery({
    enabled: Boolean(detailQuery.data?.isOwner),
    queryKey: ['events', 'request', eventId, 'interests'],
    queryFn: () => apiClient.events.listInterestedUsers(eventId),
  })

  useEffect(() => {
    if (!detailQuery.data) {
      return
    }
    setEditEventType(detailQuery.data.eventType)
    setEditCity(detailQuery.data.city)
    setEditNotes(detailQuery.data.notes ?? '')
    setEditRequestedAt(dayjs(detailQuery.data.requestedAt).format('YYYY-MM-DDTHH:mm'))
  }, [detailQuery.data])

  const showInterestMutation = useMutation({
    mutationFn: () => apiClient.events.showInterest(eventId, { message: interestMessage.trim() || null }),
    onSuccess: async () => {
      setInterestMessage('')
      await queryClient.invalidateQueries({ queryKey: ['events', 'request', eventId] })
    },
  })

  const updateEventMutation = useMutation({
    mutationFn: () => apiClient.events.updateRequest(eventId, {
      eventType: editEventType,
      city: editCity,
      notes: editNotes.trim() || null,
      requestedAt: new Date(editRequestedAt).toISOString(),
    }),
    onSuccess: async () => {
      setIsEditing(false)
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['events', 'requests'] }),
        queryClient.invalidateQueries({ queryKey: ['events', 'request', eventId] }),
      ])
    },
  })

  if (detailQuery.isLoading) {
    return <div className="mx-auto max-w-lg p-4 text-sm text-[var(--color-text-muted)]">Loading event details...</div>
  }

  if (detailQuery.isError || !detailQuery.data) {
    return (
      <div className="mx-auto max-w-lg space-y-3 p-4">
        <p className="text-sm text-[var(--color-danger)]">Failed to load event details.</p>
        <button
          className="rounded-xl border border-[var(--color-border)] px-3 py-2 text-sm"
          onClick={() => { void navigate({ to: '/', search: { tab: 'events' } }) }}
        >
          Back
        </button>
      </div>
    )
  }

  const event = detailQuery.data

  return (
    <div className="mx-auto max-w-lg space-y-4 p-4">
      <button
        className="text-xs text-[var(--color-text-muted)] underline"
        onClick={() => { void navigate({ to: '/', search: { tab: 'events' } }) }}
      >
        ← Back to Events
      </button>

      <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
        <h2 className="text-lg font-semibold text-[var(--color-text)]">Event details</h2>
        <div className="mt-3 grid gap-1 text-sm text-[var(--color-text-muted)]">
          <p><span className="font-medium text-[var(--color-text)]">Type:</span> {event.eventType}</p>
          <p><span className="font-medium text-[var(--color-text)]">City:</span> {event.city}</p>
          <p><span className="font-medium text-[var(--color-text)]">When:</span> {dayjs(event.requestedAt).format('ddd D MMM, HH:mm')}</p>
          <p><span className="font-medium text-[var(--color-text)]">Status:</span> {event.status}</p>
          <p><span className="font-medium text-[var(--color-text)]">Interested:</span> {String(event.interestsCount)}</p>
          {event.notes && <p className="pt-1">{event.notes}</p>}
        </div>
      </section>

      {!event.isOwner && (
        <section className="space-y-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
          <p className="text-sm font-medium text-[var(--color-text)]">Show interest</p>
          <label className="text-xs font-medium text-[var(--color-text-muted)]" htmlFor="interest-message">Message</label>
          <textarea
            id="interest-message"
            value={interestMessage}
            onChange={(evt) => { setInterestMessage(evt.target.value) }}
            maxLength={400}
            placeholder="Optional message to event owner"
            className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm"
          />
          <button
            className="rounded-xl px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
            style={{ background: 'var(--gradient-brand)' }}
            disabled={showInterestMutation.isPending}
            onClick={() => { void showInterestMutation.mutateAsync() }}
          >
            {event.hasShownInterest ? 'Update Interest' : 'Show Interest'}
          </button>
        </section>
      )}

      {event.isOwner && (
        <>
          <section className="space-y-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[var(--color-text)]">Edit event</p>
              {!isEditing && (
                <button
                  className="rounded-lg border border-[var(--color-border)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)]"
                  onClick={() => { setIsEditing(true) }}
                >
                  Edit
                </button>
              )}
            </div>

            {isEditing && (
              <>
                <label className="text-xs font-medium text-[var(--color-text-muted)]" htmlFor="edit-event-type">Event type</label>
                <select
                  id="edit-event-type"
                  value={editEventType}
                  onChange={(evt) => { setEditEventType(evt.target.value as EventType) }}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm"
                >
                  <option value="walk">Walk</option>
                  <option value="group_walk">Group walk</option>
                  <option value="dog_sitting">Dog sitting</option>
                </select>

                <label className="text-xs font-medium text-[var(--color-text-muted)]" htmlFor="edit-city">City</label>
                <input
                  id="edit-city"
                  value={editCity}
                  onChange={(evt) => { setEditCity(evt.target.value) }}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm"
                />

                <label className="text-xs font-medium text-[var(--color-text-muted)]" htmlFor="edit-requested-at">Date & time</label>
                <input
                  id="edit-requested-at"
                  type="datetime-local"
                  value={editRequestedAt}
                  onChange={(evt) => { setEditRequestedAt(evt.target.value) }}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm"
                />

                <label className="text-xs font-medium text-[var(--color-text-muted)]" htmlFor="edit-notes">Notes</label>
                <textarea
                  id="edit-notes"
                  value={editNotes}
                  onChange={(evt) => { setEditNotes(evt.target.value) }}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm"
                  maxLength={500}
                />

                <div className="flex items-center gap-2">
                  <button
                    className="rounded-lg px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
                    style={{ background: 'var(--gradient-brand)' }}
                    disabled={updateEventMutation.isPending || !editCity || !editRequestedAt}
                    onClick={() => { void updateEventMutation.mutateAsync() }}
                  >
                    Save changes
                  </button>
                  <button
                    className="rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-text)]"
                    onClick={() => { setIsEditing(false) }}
                  >
                    Cancel
                  </button>
                </div>
              </>
            )}
          </section>

          <section className="space-y-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
            <p className="text-sm font-medium text-[var(--color-text)]">Interested users</p>
            {interestedUsersQuery.isLoading && <p className="text-sm text-[var(--color-text-muted)]">Loading...</p>}
            {interestedUsersQuery.data && interestedUsersQuery.data.items.length === 0 && (
              <p className="text-sm text-[var(--color-text-muted)]">No one has shown interest yet.</p>
            )}
            {interestedUsersQuery.data && interestedUsersQuery.data.items.length > 0 && (
              <ul className="space-y-2">
                {interestedUsersQuery.data.items.map((user) => (
                  <li key={user.id} className="rounded-lg border border-[var(--color-border)] p-2 text-sm">
                    <p className="font-medium text-[var(--color-text)]">{user.displayName}</p>
                    {user.message && <p className="text-[var(--color-text-muted)]">{user.message}</p>}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </div>
  )
}
