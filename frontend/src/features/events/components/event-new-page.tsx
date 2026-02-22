import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { FormFieldLabel } from '@/components/ui/form-field-label'
import { SelectInput } from '@/components/ui/select-input'
import { SurfaceCard } from '@/components/ui/surface-card'
import { TextArea } from '@/components/ui/text-area'
import { TextInput } from '@/components/ui/text-input'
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
      <Button
        variant="ghost"
        size="sm"
        className="rounded-none p-0"
        onClick={() => { void navigate({ to: '/', search: { tab: 'events' } }) }}
      >
        ← Back to Events
      </Button>

      <SurfaceCard as="section" className="space-y-3">
        <h2 className="text-lg font-semibold text-[var(--color-text)]">Create new event</h2>

        <div className="grid gap-1">
          <FormFieldLabel htmlFor="new-event-type" uppercase={false}>Event type</FormFieldLabel>
          <SelectInput
            id="new-event-type"
            aria-label="Event type"
            value={formState.eventType}
            onChange={(evt) => {
              formDispatch({ type: 'setEventType', value: evt.target.value as typeof formState.eventType })
            }}
          >
            <option value="walk">Walk</option>
            <option value="group_walk">Group walk</option>
            <option value="dog_sitting">Dog sitting</option>
          </SelectInput>
        </div>

        <div className="grid gap-1">
          <FormFieldLabel htmlFor="new-city" uppercase={false}>City</FormFieldLabel>
          <TextInput
            id="new-city"
            aria-label="City"
            value={formState.city}
            onChange={(evt) => { formDispatch({ type: 'setCity', value: evt.target.value }) }}
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="grid gap-1">
            <FormFieldLabel htmlFor="new-date" uppercase={false}>Date</FormFieldLabel>
            <TextInput
              id="new-date"
              aria-label="Date"
              type="date"
              value={formState.date}
              onChange={(evt) => { formDispatch({ type: 'setDate', value: evt.target.value }) }}
            />
          </div>

          <div className="grid gap-1">
            <FormFieldLabel htmlFor="new-start-time" uppercase={false}>Start time</FormFieldLabel>
            <TextInput
              id="new-start-time"
              aria-label="Start time"
              type="time"
              value={formState.startTime}
              onChange={(evt) => { formDispatch({ type: 'setStartTime', value: evt.target.value }) }}
            />
          </div>
        </div>

        {formState.eventType === 'dog_sitting' && (
          <div className="grid gap-1">
            <FormFieldLabel htmlFor="new-end-time" uppercase={false}>End time (dog sitting)</FormFieldLabel>
            <TextInput
              id="new-end-time"
              aria-label="End time"
              type="time"
              value={formState.endTime}
              onChange={(evt) => { formDispatch({ type: 'setEndTime', value: evt.target.value }) }}
            />
          </div>
        )}

        <div className="grid gap-1">
          <FormFieldLabel htmlFor="new-notes" uppercase={false}>Notes</FormFieldLabel>
          <TextArea
            id="new-notes"
            aria-label="Notes"
            value={formState.notes}
            onChange={(evt) => { formDispatch({ type: 'setNotes', value: evt.target.value }) }}
            maxLength={500}
          />
        </div>

        {createMutation.isError && (
          <p className="text-sm text-[var(--color-danger)]">Could not create event. Please check the fields.</p>
        )}

        <Button
          variant="primary"
          size="md"
          className="rounded-xl"
          disabled={createMutation.isPending || !formState.city.trim() || !formState.date || !formState.startTime}
          onClick={() => { void createMutation.mutateAsync() }}
        >
          {createMutation.isPending ? 'Creating…' : 'Create event'}
        </Button>
      </SurfaceCard>
    </div>
  )
}
