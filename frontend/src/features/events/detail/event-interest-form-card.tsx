import { Button } from '@/components/ui/button'
import { FormFieldLabel } from '@/components/ui/form-field-label'
import { SurfaceCard } from '@/components/ui/surface-card'
import { TextArea } from '@/components/ui/text-area'

type EventInterestFormCardProps = {
  readonly interestMessage: string
  readonly hasShownInterest: boolean
  readonly isSubmitting: boolean
  readonly onInterestMessageChange: (value: string) => void
  readonly onSubmit: () => void
}

export const EventInterestFormCard = ({
  interestMessage,
  hasShownInterest,
  isSubmitting,
  onInterestMessageChange,
  onSubmit,
}: EventInterestFormCardProps) => (
  <SurfaceCard as="section" className="space-y-2">
    <p className="text-sm font-medium text-[var(--color-text)]">Show interest</p>
    <FormFieldLabel htmlFor="interest-message" uppercase={false} className="mb-0">Message</FormFieldLabel>
    <TextArea
      id="interest-message"
      value={interestMessage}
      onChange={(evt) => { onInterestMessageChange(evt.target.value) }}
      maxLength={400}
      placeholder="Optional message to event owner"
    />
    <Button
      variant="primary"
      size="md"
      className="rounded-xl"
      disabled={isSubmitting}
      onClick={onSubmit}
    >
      {hasShownInterest ? 'Update Interest' : 'Show Interest'}
    </Button>
  </SurfaceCard>
)
