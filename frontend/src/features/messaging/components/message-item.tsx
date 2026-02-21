import dayjs from 'dayjs'
import type { Message } from '@simply-bound/shared'

type MessageItemProps = {
  readonly message: Message
}

export const MessageItem = ({ message }: MessageItemProps) => (
  <li className="rounded-md border border-[var(--color-border)] p-2">
    <p className="text-sm text-[var(--color-text)]">{message.content}</p>
    <p className="text-xs text-[var(--color-text-muted)]">{dayjs(message.createdAt).format('HH:mm:ss')}</p>
  </li>
)
