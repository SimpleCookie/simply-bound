import type { EventType } from '@simply-bound/shared'
import { Button } from '@/components/ui/button'
import { FormFieldLabel } from '@/components/ui/form-field-label'
import { SelectInput } from '@/components/ui/select-input'
import { SurfaceCard } from '@/components/ui/surface-card'
import { TextArea } from '@/components/ui/text-area'
import { TextInput } from '@/components/ui/text-input'

type EventOwnerEditCardProps = {
  readonly isEditing: boolean
  readonly editEventType: EventType
  readonly editCity: string
  readonly editRequestedAt: string
  readonly editNotes: string
  readonly isSaving: boolean
  readonly isDeleting: boolean
  readonly onStartEditing: () => void
  readonly onStopEditing: () => void
  readonly onEditEventTypeChange: (value: EventType) => void
  readonly onEditCityChange: (value: string) => void
  readonly onEditRequestedAtChange: (value: string) => void
  readonly onEditNotesChange: (value: string) => void
  readonly onSave: () => void
  readonly onDelete: () => void
}

export const EventOwnerEditCard = ({
  isEditing,
  editEventType,
  editCity,
  editRequestedAt,
  editNotes,
  isSaving,
  isDeleting,
  onStartEditing,
  onStopEditing,
  onEditEventTypeChange,
  onEditCityChange,
  onEditRequestedAtChange,
  onEditNotesChange,
  onSave,
  onDelete,
}: EventOwnerEditCardProps) => (
  <SurfaceCard as="section" className="space-y-2">
    <div className="flex items-center justify-between">
      <p className="text-sm font-medium text-[var(--color-text)]">Edit event</p>
      {!isEditing && (
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={onStartEditing}>Edit</Button>
          <Button
            variant="outline"
            size="sm"
            className="border-[var(--color-danger)] text-[var(--color-danger)]"
            disabled={isDeleting}
            onClick={onDelete}
          >
            {isDeleting ? 'Deleting…' : 'Delete'}
          </Button>
        </div>
      )}
    </div>

    {isEditing && (
      <>
        <FormFieldLabel htmlFor="edit-event-type" uppercase={false} className="mb-0">Event type</FormFieldLabel>
        <SelectInput
          id="edit-event-type"
          value={editEventType}
          onChange={(evt) => { onEditEventTypeChange(evt.target.value as EventType) }}
        >
          <option value="walk">Walk</option>
          <option value="group_walk">Group walk</option>
          <option value="dog_sitting">Dog sitting</option>
        </SelectInput>

        <FormFieldLabel htmlFor="edit-city" uppercase={false} className="mb-0">City</FormFieldLabel>
        <TextInput
          id="edit-city"
          value={editCity}
          onChange={(evt) => { onEditCityChange(evt.target.value) }}
        />

        <FormFieldLabel htmlFor="edit-requested-at" uppercase={false} className="mb-0">Date & time</FormFieldLabel>
        <TextInput
          id="edit-requested-at"
          type="datetime-local"
          value={editRequestedAt}
          onChange={(evt) => { onEditRequestedAtChange(evt.target.value) }}
        />

        <FormFieldLabel htmlFor="edit-notes" uppercase={false} className="mb-0">Notes</FormFieldLabel>
        <TextArea
          id="edit-notes"
          value={editNotes}
          onChange={(evt) => { onEditNotesChange(evt.target.value) }}
          maxLength={500}
        />

        <div className="flex items-center gap-2">
          <Button
            variant="primary"
            size="md"
            disabled={isSaving || !editCity || !editRequestedAt}
            onClick={onSave}
          >
            Save changes
          </Button>
          <Button variant="outline" size="md" onClick={onStopEditing}>Cancel</Button>
        </div>
      </>
    )}
  </SurfaceCard>
)
