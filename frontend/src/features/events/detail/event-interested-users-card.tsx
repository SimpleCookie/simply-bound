import type { EventInterestedUser } from '@simply-bound/shared'
import { HelperText } from '@/components/ui/helper-text'
import { SurfaceCard } from '@/components/ui/surface-card'

type EventInterestedUsersCardProps = {
  readonly isLoading: boolean
  readonly users: readonly EventInterestedUser[] | null | undefined
}

export const EventInterestedUsersCard = ({ isLoading, users }: EventInterestedUsersCardProps) => (
  <SurfaceCard as="section" className="space-y-2">
    <p className="text-sm font-medium text-[var(--color-text)]">Interested users</p>
    {isLoading && <HelperText>Loading...</HelperText>}
    {!isLoading && users && users.length === 0 && (
      <HelperText>No one has shown interest yet.</HelperText>
    )}
    {!isLoading && users && users.length > 0 && (
      <ul className="space-y-2">
        {users.map((user) => (
          <li key={user.id} className="rounded-lg border border-[var(--color-border)] p-2 text-sm">
            <p className="font-medium text-[var(--color-text)]">{user.displayName}</p>
            {user.message && <HelperText>{user.message}</HelperText>}
          </li>
        ))}
      </ul>
    )}
  </SurfaceCard>
)
