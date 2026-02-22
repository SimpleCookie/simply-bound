import dayjs from 'dayjs'
import type { WalkRequest } from '@simply-bound/shared'

type WalkRequestItemProps = {
  readonly walkRequest: WalkRequest
}

const statusColour: Record<WalkRequest['status'], string> = {
  open: '#16a34a',
  matched: '#9333ea',
  cancelled: '#dc2626',
}

const statusLabel: Record<WalkRequest['status'], string> = {
  open: '● Open',
  matched: '✓ Matched',
  cancelled: '✕ Cancelled',
}

export const WalkRequestItem = ({ walkRequest }: WalkRequestItemProps) => (
  <li className="flex gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-sm">
    {/* Icon */}
    <div
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl"
      style={{ background: 'var(--gradient-brand)' }}
    >
      🚶
    </div>

    <div className="flex flex-1 flex-col gap-1 min-w-0">
      <div className="flex items-center justify-between gap-2">
        <p className="font-semibold text-[var(--color-text)] truncate">{walkRequest.city}</p>
        <span
          className="shrink-0 text-xs font-medium"
          style={{ color: statusColour[walkRequest.status] }}
        >
          {statusLabel[walkRequest.status]}
        </span>
      </div>
      <p className="text-xs text-[var(--color-text-muted)]">
        {dayjs(walkRequest.requestedAt).format('ddd D MMM, HH:mm')}
      </p>
      {walkRequest.notes && (
        <p className="text-sm text-[var(--color-text-muted)] line-clamp-2">{walkRequest.notes}</p>
      )}
    </div>
  </li>
)
