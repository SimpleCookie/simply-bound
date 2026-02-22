import dayjs from 'dayjs'
import type { Message } from '@simply-bound/shared'

type MessageItemProps = {
  readonly message: Message
  /** Pass the current user ID to align own messages on the right */
  readonly currentUserId?: string
}

export const MessageItem = ({ message, currentUserId }: MessageItemProps) => {
  const isOwn = currentUserId ? message.senderUserId === currentUserId : false

  return (
    <li className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[75%] ${isOwn ? 'items-end' : 'items-start'} flex flex-col gap-0.5`}>
        <div
          className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${isOwn
              ? 'rounded-br-sm text-white'
              : 'rounded-bl-sm bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]'
            }`}
          style={isOwn ? { background: 'var(--gradient-brand)' } : undefined}
        >
          {message.content}
        </div>
        <span className="px-1 text-[10px] text-[var(--color-text-muted)]">
          {dayjs(message.createdAt).format('HH:mm')}
        </span>
      </div>
    </li>
  )
}

