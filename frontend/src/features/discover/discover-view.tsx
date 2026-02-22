import { useQuery } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { useReducer } from 'react'
import { apiClient } from '@/app/api/client'
import { SurfaceCard } from '@/components/ui/surface-card'
import { DiscoverEmptyState } from './discover-empty-state'
import { DiscoverErrorState } from './discover-error-state'
import { DiscoverFilters } from './discover-filters'
import { defaultDiscoverFiltersState, discoverFiltersReducer } from './discover-filters-reducer'
import { DiscoverLoadingState } from './discover-loading-state'
import { DiscoverUserGridItem } from './discover-user-grid-item'

export const DiscoverView = () => {
  const navigate = useNavigate()
  const usersQuery = useQuery({
    queryKey: ['users', 'list'],
    queryFn: () => apiClient.users.list(undefined, 20),
  })

  const [filtersState, filtersDispatch] = useReducer(discoverFiltersReducer, defaultDiscoverFiltersState)

  if (usersQuery.isLoading) {
    return <DiscoverLoadingState />
  }

  if (usersQuery.isError) {
    return <DiscoverErrorState />
  }

  const min = Number(filtersState.minAge)
  const max = Number(filtersState.maxAge)
  const filtered = (usersQuery.data?.items ?? []).filter((u) => {
    const ageMatch = typeof u.age !== 'number' || (u.age >= min && u.age <= max)
    const genderMatch = filtersState.gender === 'all' || (u.gender ?? '').toLowerCase() === filtersState.gender.toLowerCase()
    const educationMatch = !filtersState.educationRequired || Boolean(u.education)

    return ageMatch && genderMatch && educationMatch
  })

  return (
    <div className="space-y-4 px-4 py-4">
      <SurfaceCard padded="sm">
        <p className="text-sm font-medium text-[var(--color-text)]">Intentional dating discover</p>
        <p className="text-xs text-[var(--color-text-muted)]">Find meaningful friend or partner connections around shared dog-friendly life.</p>

        <DiscoverFilters state={filtersState} dispatch={filtersDispatch} />
      </SurfaceCard>

      <p className="text-xs text-[var(--color-text-muted)]">
        {filtered.length} {filtered.length === 1 ? 'person' : 'people'} match your values and filters
      </p>

      {filtered.length === 0 ? (
        <DiscoverEmptyState
          onResetFilters={() => {
            filtersDispatch({ type: 'reset' })
          }}
        />
      ) : (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {filtered.map((user) => (
            <DiscoverUserGridItem
              key={user.id}
              user={user}
              onViewProfile={(userId) => {
                void navigate({ to: '/discover/$userId', params: { userId } })
              }}
            />
          ))}
        </ul>
      )}
    </div>
  )
}
