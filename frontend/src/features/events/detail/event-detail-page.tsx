import { useNavigate } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { EventDetailErrorState } from './event-detail-error-state'
import { EventDetailInfoCard } from './event-detail-info-card'
import { EventDetailLoadingState } from './event-detail-loading-state'
import { EventInterestedUsersCard } from './event-interested-users-card'
import { EventInterestFormCard } from './event-interest-form-card'
import { EventOwnerEditCard } from './event-owner-edit-card'
import { useEventDetailController } from './use-event-detail-controller'

type EventDetailPageProps = {
  readonly eventId: string
}

export const EventDetailPage = ({ eventId }: EventDetailPageProps) => {
  const navigate = useNavigate()
  const {
    detailQuery,
    interestedUsersQuery,
    interestMessage,
    setInterestMessage,
    editState,
    editDispatch,
    showInterestMutation,
    updateEventMutation,
    deleteEventMutation,
  } = useEventDetailController(eventId)

  if (detailQuery.isLoading) {
    return <EventDetailLoadingState />
  }

  if (detailQuery.isError || !detailQuery.data) {
    return <EventDetailErrorState onBack={() => { void navigate({ to: '/', search: { tab: 'events' } }) }} />
  }

  const event = detailQuery.data

  const onDelete = async () => {
    const shouldDelete = window.confirm('Delete this event? This cannot be undone.')
    if (!shouldDelete) {
      return
    }

    await deleteEventMutation.mutateAsync()
    void navigate({ to: '/', search: { tab: 'events' } })
  }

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

      <EventDetailInfoCard event={event} />

      {!event.isOwner && (
        <EventInterestFormCard
          interestMessage={interestMessage}
          hasShownInterest={event.hasShownInterest}
          isSubmitting={showInterestMutation.isPending}
          onInterestMessageChange={setInterestMessage}
          onSubmit={() => { void showInterestMutation.mutateAsync() }}
        />
      )}

      {event.isOwner && (
        <>
          <EventOwnerEditCard
            isEditing={editState.isEditing}
            editEventType={editState.editEventType}
            editCity={editState.editCity}
            editRequestedAt={editState.editRequestedAt}
            editNotes={editState.editNotes}
            isSaving={updateEventMutation.isPending}
            isDeleting={deleteEventMutation.isPending}
            onStartEditing={() => { editDispatch({ type: 'startEditing' }) }}
            onStopEditing={() => { editDispatch({ type: 'stopEditing' }) }}
            onEditEventTypeChange={(value) => { editDispatch({ type: 'setEditEventType', value }) }}
            onEditCityChange={(value) => { editDispatch({ type: 'setEditCity', value }) }}
            onEditRequestedAtChange={(value) => { editDispatch({ type: 'setEditRequestedAt', value }) }}
            onEditNotesChange={(value) => { editDispatch({ type: 'setEditNotes', value }) }}
            onSave={() => { void updateEventMutation.mutateAsync() }}
            onDelete={() => { void onDelete() }}
          />

          {deleteEventMutation.isError && (
            <p className="text-sm text-[var(--color-danger)]">Could not delete event. Please try again.</p>
          )}

          <EventInterestedUsersCard
            isLoading={interestedUsersQuery.isLoading}
            users={interestedUsersQuery.data?.items}
          />
        </>
      )}
    </div>
  )
}
