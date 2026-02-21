import { useQuery } from '@tanstack/react-query'
import { ApiClientResponseError } from '@simply-bound/api-client'
import { apiClient } from '@/app/api/client'
import { MessageItem } from './message-item'

type MessagesListProps = {
  readonly conversationId: string | null
}

export const MessagesList = ({ conversationId }: MessagesListProps) => {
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
    return <p className="text-sm text-[var(--color-text-muted)]">No conversation selected yet.</p>
  }

  if (messagesQuery.isLoading) {
    return <p className="text-sm text-[var(--color-text-muted)]">Loading messages...</p>
  }

  if (messagesQuery.isError) {
    if (
      messagesQuery.error instanceof ApiClientResponseError
      && messagesQuery.error.apiError.type === 'NotFound'
    ) {
      return <p className="text-sm text-[var(--color-text-muted)]">No conversation found for this selection.</p>
    }

    return <p className="text-sm text-[var(--color-danger)]">Failed to load messages</p>
  }

  if (!messagesQuery.data) {
    return null
  }

  return (
    <ul className="space-y-2">
      {messagesQuery.data.items.map((message) => (
        <MessageItem key={message.id} message={message} />
      ))}
    </ul>
  )
}
