import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/app/api/client'
import { UserItem } from './user-item'
import { UsersListErrorState } from './users-list-error-state'

type UsersListProps = {
  readonly onViewProfile?: (userId: string) => void
}

export const UsersList = ({ onViewProfile }: UsersListProps) => {
  const usersQuery = useQuery({
    queryKey: ['users', 'list'],
    queryFn: () => apiClient.users.list(undefined, 20),
  })

  if (usersQuery.isLoading) {
    return (
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={String(i)}
            className="aspect-square animate-pulse rounded-2xl bg-[var(--color-border)]"
          />
        ))}
      </div>
    )
  }

  if (usersQuery.isError) {
    return <UsersListErrorState />
  }

  if (!usersQuery.data) {
    return null
  }

  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {usersQuery.data.items.map((user) => (
        <UserItem key={user.id} user={user} onViewProfile={onViewProfile} />
      ))}
    </ul>
  )
}
