import { useQuery } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { useReducer } from 'react'
import { apiClient } from '@/app/api/client'
import { DiscoverFilters } from './discover-filters'
import { defaultDiscoverFiltersState, discoverFiltersReducer } from './discover-filters-reducer'
import { DiscoverUserGridItem } from './discover-user-grid-item'

export const DiscoverView = () => {
  const navigate = useNavigate()
  const usersQuery = useQuery({
    queryKey: ['users', 'list'],
    queryFn: () => apiClient.users.list(undefined, 20),
  })

  const [filtersState, filtersDispatch] = useReducer(discoverFiltersReducer, defaultDiscoverFiltersState)

  if (usersQuery.isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-[var(--color-text-muted)]">
          <svg className="h-8 w-8 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
          <p className="text-sm">Finding thoughtful matches near you…</p>
        </div>
      </div>
    )
  }

  if (usersQuery.isError) {
    return (
      <div className="flex h-full items-center justify-center p-6">
        <p className="text-sm text-[var(--color-danger)]">Could not load profiles. Check your connection.</p>
      </div>
    )
  }

  const min = Number(filtersState.minAge)
  const max = Number(filtersState.maxAge)
  const filtered = (usersQuery.data?.items ?? []).filter((u) => {
    const ageMatch = typeof u.age !== 'number' || (u.age >= min && u.age <= max)
    const genderMatch = filtersState.gender === 'all' || (u.gender ?? '').toLowerCase() === filtersState.gender.toLowerCase()
    const educationMatch = !filtersState.educationRequired || Boolean(u.education)

    return ageMatch && genderMatch && educationMatch
  })

  if (filtered.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
        <div className="text-6xl">🐾</div>
        <h2 className="text-xl font-semibold text-[var(--color-text)]">No matches for these filters</h2>
        <p className="text-sm text-[var(--color-text-muted)]">Try wider age range or disable education preference.</p>
        <button
          type="button"
          className="rounded-xl px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          style={{ background: 'var(--gradient-brand)' }}
          onClick={() => {
            filtersDispatch({ type: 'reset' })
          }}
        >
          Reset filters
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-4 px-4 py-4">
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
        <p className="text-sm font-medium text-[var(--color-text)]">Intentional dating discover</p>
        <p className="text-xs text-[var(--color-text-muted)]">Find meaningful friend or partner connections around shared dog-friendly life.</p>

        <DiscoverFilters state={filtersState} dispatch={filtersDispatch} />
      </div>

      <p className="text-xs text-[var(--color-text-muted)]">
        {filtered.length} {filtered.length === 1 ? 'person' : 'people'} match your values and filters
      </p>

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
    </div>
  )
}
