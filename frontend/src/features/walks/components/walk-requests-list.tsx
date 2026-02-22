import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/app/api/client'
import { WalkRequestItem } from './walk-request-item'

export const WalkRequestsList = () => {
  const query = useQuery({
    queryKey: ['walks', 'requests'],
    queryFn: () => apiClient.walks.listRequests(undefined, 10),
  })

  if (query.isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={String(i)} className="h-20 animate-pulse rounded-2xl bg-[var(--color-border)]" />
        ))}
      </div>
    )
  }

  if (query.isError) {
    return <p className="py-4 text-center text-sm text-[var(--color-danger)]">Failed to load walk requests</p>
  }

  if (!query.data || query.data.items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-12 text-center">
        <div className="text-5xl">🚶</div>
        <p className="text-base font-medium text-[var(--color-text)]">No walk requests yet</p>
        <p className="text-sm text-[var(--color-text-muted)]">Create a request to find a walk companion</p>
      </div>
    )
  }

  return (
    <ul className="space-y-3">
      {query.data.items.map((walkRequest) => (
        <WalkRequestItem key={walkRequest.id} walkRequest={walkRequest} />
      ))}
    </ul>
  )
}
