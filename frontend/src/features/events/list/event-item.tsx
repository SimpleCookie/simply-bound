import dayjs from 'dayjs'
import type { EventRequest } from '@simply-bound/shared'

type EventItemProps = {
  readonly event: EventRequest
  readonly isOwner?: boolean
  readonly isExpired?: boolean
  readonly onClick?: (eventId: string) => void
}

const statusColour: Record<EventRequest['status'], string> = {
  open: '#16a34a',
  matched: '#9333ea',
  cancelled: '#dc2626',
}

const statusLabel: Record<EventRequest['status'], string> = {
  open: '● Open',
  matched: '✓ Matched',
  cancelled: '✕ Cancelled',
}

const eventTypeLabel: Record<EventRequest['eventType'], string> = {
  walk: '🚶 Walk',
  group_walk: '👥 Group Walk',
  dog_sitting: '🐶 Dog Sitting',
}

const eventTypeIcon: Record<EventRequest['eventType'], string> = {
  walk: '🚶',
  group_walk: '👥',
  dog_sitting: '🐶',
}

export const EventItem = ({ event, isOwner = false, isExpired = false, onClick }: EventItemProps) => (
  <li
    className={`flex cursor-pointer gap-4 rounded-2xl border bg-[var(--color-surface)] p-4 shadow-sm transition-colors hover:bg-[var(--color-bg)] ${isExpired ? 'opacity-55' : ''} ${isOwner ? 'border-[var(--color-accent)]' : 'border-[var(--color-border)]'}`}
    onClick={() => {
      onClick?.(event.id)
    }}
  >
    {/* Icon */}
    <div
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl"
      style={{ background: 'var(--gradient-brand)' }}
    >
      {eventTypeIcon[event.eventType]}
    </div>

    <div className="flex flex-1 flex-col gap-1 min-w-0">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <p className="font-semibold text-[var(--color-text)] truncate">{event.city}</p>
          <span className="shrink-0 rounded-full border border-[var(--color-border)] px-2 py-0.5 text-xs text-[var(--color-text-muted)]">
            {eventTypeLabel[event.eventType]}
          </span>
          {isOwner && (
            <span className="shrink-0 rounded-full bg-[var(--color-accent)]/10 px-2 py-0.5 text-xs font-medium text-[var(--color-accent)]">
              Your event
            </span>
          )}
          {isExpired && (
            <span className="shrink-0 rounded-full border border-[var(--color-border)] px-2 py-0.5 text-xs text-[var(--color-text-muted)]">
              Expired
            </span>
          )}
        </div>
        <span
          className="shrink-0 text-xs font-medium"
          style={{ color: statusColour[event.status] }}
        >
          {statusLabel[event.status]}
        </span>
      </div>
      <p className="text-xs text-[var(--color-text-muted)]">
        {dayjs(event.requestedAt).format('ddd D MMM, HH:mm')}
      </p>
      {event.notes && (
        <p className="text-sm text-[var(--color-text-muted)] line-clamp-2">{event.notes}</p>
      )}
    </div>
  </li>
)
