import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import type { EventType } from '@simply-bound/shared'
import dayjs from 'dayjs'
import { useEffect, useReducer, useState } from 'react'
import { apiClient } from '@/app/api/client'
import { Button } from '@/components/ui/button'
import { FormFieldLabel } from '@/components/ui/form-field-label'
import { SelectInput } from '@/components/ui/select-input'
import { SurfaceCard } from '@/components/ui/surface-card'
import { TextArea } from '@/components/ui/text-area'
import { TextInput } from '@/components/ui/text-input'
import { defaultEventDetailEditState, eventDetailEditReducer } from './event-detail-edit-reducer'

type EventDetailPageProps = {
  readonly eventId: string
}

export const EventDetailPage = ({ eventId }: EventDetailPageProps) => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [interestMessage, setInterestMessage] = useState('')
  const [editState, editDispatch] = useReducer(eventDetailEditReducer, defaultEventDetailEditState)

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
    editDispatch({
      type: 'hydrateFromEvent',
      value: {
        eventType: detailQuery.data.eventType,
        city: detailQuery.data.city,
        notes: detailQuery.data.notes ?? '',
        requestedAt: dayjs(detailQuery.data.requestedAt).format('YYYY-MM-DDTHH:mm'),
      },
    })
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
      eventType: editState.editEventType,
      city: editState.editCity,
      notes: editState.editNotes.trim() || null,
      requestedAt: new Date(editState.editRequestedAt).toISOString(),
    }),
    onSuccess: async () => {
      editDispatch({ type: 'stopEditing' })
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
        <Button
          variant="outline"
          size="md"
          onClick={() => { void navigate({ to: '/', search: { tab: 'events' } }) }}
        >
          Back
        </Button>
      </div>
    )
  }

  const event = detailQuery.data

  return (
    <div className="mx-auto max-w-lg space-y-4 p-4">
      <Button
        variant="ghost"
        size="sm"
        className="rounded-none p-0"
        onClick={() => { void navigate({ to: '/', search: { tab: 'events' } }) }}
      >
        ← Back to Events
      </Button>

      <SurfaceCard as="section">
        <h2 className="text-lg font-semibold text-[var(--color-text)]">Event details</h2>
        <div className="mt-3 grid gap-1 text-sm text-[var(--color-text-muted)]">
          <p><span className="font-medium text-[var(--color-text)]">Type:</span> {event.eventType}</p>
          <p><span className="font-medium text-[var(--color-text)]">City:</span> {event.city}</p>
          <p><span className="font-medium text-[var(--color-text)]">When:</span> {dayjs(event.requestedAt).format('ddd D MMM, HH:mm')}</p>
          <p><span className="font-medium text-[var(--color-text)]">Status:</span> {event.status}</p>
          <p><span className="font-medium text-[var(--color-text)]">Interested:</span> {String(event.interestsCount)}</p>
          {event.notes && <p className="pt-1">{event.notes}</p>}
        </div>
      </SurfaceCard>

      {!event.isOwner && (
        <SurfaceCard as="section" className="space-y-2">
          <p className="text-sm font-medium text-[var(--color-text)]">Show interest</p>
          <FormFieldLabel htmlFor="interest-message" uppercase={false} className="mb-0">Message</FormFieldLabel>
          <TextArea
            id="interest-message"
            value={interestMessage}
            onChange={(evt) => { setInterestMessage(evt.target.value) }}
            maxLength={400}
            placeholder="Optional message to event owner"
          />
          <Button
            variant="primary"
            size="md"
            className="rounded-xl"
            disabled={showInterestMutation.isPending}
            onClick={() => { void showInterestMutation.mutateAsync() }}
          >
            {event.hasShownInterest ? 'Update Interest' : 'Show Interest'}
          </Button>
        </SurfaceCard>
      )}

      {event.isOwner && (
        <>
          <SurfaceCard as="section" className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[var(--color-text)]">Edit event</p>
              {!editState.isEditing && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => { editDispatch({ type: 'startEditing' }) }}
                >
                  Edit
                </Button>
              )}
            </div>

            {editState.isEditing && (
              <>
                <FormFieldLabel htmlFor="edit-event-type" uppercase={false} className="mb-0">Event type</FormFieldLabel>
                <SelectInput
                  id="edit-event-type"
                  value={editState.editEventType}
                  onChange={(evt) => { editDispatch({ type: 'setEditEventType', value: evt.target.value as EventType }) }}
                >
                  <option value="walk">Walk</option>
                  <option value="group_walk">Group walk</option>
                  <option value="dog_sitting">Dog sitting</option>
                </SelectInput>

                <FormFieldLabel htmlFor="edit-city" uppercase={false} className="mb-0">City</FormFieldLabel>
                <TextInput
                  id="edit-city"
                  value={editState.editCity}
                  onChange={(evt) => { editDispatch({ type: 'setEditCity', value: evt.target.value }) }}
                />

                <FormFieldLabel htmlFor="edit-requested-at" uppercase={false} className="mb-0">Date & time</FormFieldLabel>
                <TextInput
                  id="edit-requested-at"
                  type="datetime-local"
                  value={editState.editRequestedAt}
                  onChange={(evt) => { editDispatch({ type: 'setEditRequestedAt', value: evt.target.value }) }}
                />

                <FormFieldLabel htmlFor="edit-notes" uppercase={false} className="mb-0">Notes</FormFieldLabel>
                <TextArea
                  id="edit-notes"
                  value={editState.editNotes}
                  onChange={(evt) => { editDispatch({ type: 'setEditNotes', value: evt.target.value }) }}
                  maxLength={500}
                />

                <div className="flex items-center gap-2">
                  <Button
                    variant="primary"
                    size="md"
                    disabled={updateEventMutation.isPending || !editState.editCity || !editState.editRequestedAt}
                    onClick={() => { void updateEventMutation.mutateAsync() }}
                  >
                    Save changes
                  </Button>
                  <Button
                    variant="outline"
                    size="md"
                    onClick={() => { editDispatch({ type: 'stopEditing' }) }}
                  >
                    Cancel
                  </Button>
                </div>
              </>
            )}
          </SurfaceCard>

          <SurfaceCard as="section" className="space-y-2">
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
          </SurfaceCard>
        </>
      )}
    </div>
  )
}
