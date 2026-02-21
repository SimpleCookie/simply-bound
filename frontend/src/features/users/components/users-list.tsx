import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/app/api/client'
import { UserItem } from './user-item'

export const UsersList = () => {
  const usersQuery = useQuery({
    queryKey: ['users', 'list'],
    queryFn: () => apiClient.users.list(undefined, 10),
  })

  if (usersQuery.isLoading) {
    return <p className="text-sm text-[var(--color-text-muted)]">Loading users...</p>
  }

  if (usersQuery.isError) {
    return <p className="text-sm text-[var(--color-danger)]">Failed to load users</p>
  }

  if (!usersQuery.data) {
    return null
  }

  return (
    <ul className="space-y-2">
      {usersQuery.data.items.map((user) => (
        <UserItem key={user.id} user={user} />
      ))}
    </ul>
  )
}
