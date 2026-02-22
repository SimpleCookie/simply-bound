import { useQuery } from '@tanstack/react-query'
import { ApiClientResponseError } from '@simply-bound/api-client'
import { apiClient } from '@/app/api/client'
import { MessageItem } from './message-item'

type MessagesListProps = {
  readonly conversationId: string | null
  readonly currentUserId?: string
}

export const MessagesList = ({ conversationId, currentUserId }: MessagesListProps) => {
  const selectedConversationId = conversationId ?? ''

  const messagesQuery = useQuery({
    queryKey: ['messages', conversationId],
    queryFn: () => apiClient.messaging.listMessages(selectedConversationId, undefined, 20),
    enabled: Boolean(conversationId),
    refetchInterval: (query) => {
      const error = query.state.error
      if (error instanceof ApiClientResponseError && error.apiError.type === 'NotFound') {
        return false
      }
      return 4_000
    },
    retry: false,
  })

  if (!conversationId) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 py-12 text-center">
        <div className="text-5xl">💬</div>
        <p className="text-base font-medium text-[var(--color-text)]">No conversation selected</p>
        <p className="text-sm text-[var(--color-text-muted)]">Match with someone to start chatting</p>
      </div>
    )
  }

  if (messagesQuery.isLoading) {
    return (
      <div className="flex h-full items-center justify-center py-12">
        <svg className="h-6 w-6 animate-spin text-[var(--color-text-muted)]" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
        </svg>
      </div>
    )
  }

  if (messagesQuery.isError) {
    if (
      messagesQuery.error instanceof ApiClientResponseError
      && messagesQuery.error.apiError.type === 'NotFound'
    ) {
      return (
        <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
          <p className="text-sm text-[var(--color-text-muted)]">No messages in this conversation yet.</p>
        </div>
      )
    }
    return <p className="py-4 text-center text-sm text-[var(--color-danger)]">Failed to load messages</p>
  }

  if (!messagesQuery.data) {
    return null
  }

  return (
    <ul className="flex flex-col gap-2 px-4 py-3">
      {messagesQuery.data.items.map((message) => (
        <MessageItem key={message.id} message={message} currentUserId={currentUserId} />
      ))}
    </ul>
  )
}

