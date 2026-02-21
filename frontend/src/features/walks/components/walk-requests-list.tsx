import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/app/api/client'
import { WalkRequestItem } from './walk-request-item'

export const WalkRequestsList = () => {
  const query = useQuery({
    queryKey: ['walks', 'requests'],
    queryFn: () => apiClient.walks.listRequests(undefined, 10),
  })

  if (query.isLoading) {
    return <p className="text-sm text-[var(--color-text-muted)]">Loading walk requests...</p>
  }

  if (query.isError) {
    return <p className="text-sm text-[var(--color-danger)]">Failed to load walk requests</p>
  }

  if (!query.data) {
    return null
  }

  return (
    <ul className="space-y-2">
      {query.data.items.map((walkRequest) => (
        <WalkRequestItem key={walkRequest.id} walkRequest={walkRequest} />
      ))}
    </ul>
  )
}
