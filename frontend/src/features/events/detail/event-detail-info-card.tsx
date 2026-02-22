import type { EventRequestDetail } from '@simply-bound/shared'
import dayjs from 'dayjs'
import { SurfaceCard } from '@/components/ui/surface-card'

type EventDetailInfoCardProps = {
  readonly event: EventRequestDetail
}

export const EventDetailInfoCard = ({ event }: EventDetailInfoCardProps) => (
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
)
