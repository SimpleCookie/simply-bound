import { Button } from '@/components/ui/button'
import { HelperText } from '@/components/ui/helper-text'

type EventDetailErrorStateProps = {
  readonly onBack: () => void
}

export const EventDetailErrorState = ({ onBack }: EventDetailErrorStateProps) => (
  <div className="mx-auto max-w-lg space-y-3 p-4">
    <HelperText variant="error">Failed to load event details.</HelperText>
    <Button variant="outline" size="md" onClick={onBack}>Back</Button>
  </div>
)
