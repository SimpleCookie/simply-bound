import dayjs from 'dayjs'
import type { WalkRequest } from '@simply-bound/shared'

type WalkRequestItemProps = {
  readonly walkRequest: WalkRequest
}

export const WalkRequestItem = ({ walkRequest }: WalkRequestItemProps) => (
  <li className="rounded-md border border-[var(--color-border)] p-3">
    <p className="font-medium text-[var(--color-text)]">{walkRequest.city}</p>
    <p className="text-sm text-[var(--color-text-muted)]">{dayjs(walkRequest.requestedAt).format('YYYY-MM-DD HH:mm')}</p>
    <p className="text-sm text-[var(--color-text-muted)]">{walkRequest.notes ?? 'No notes'}</p>
  </li>
)
