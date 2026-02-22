import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { apiClient } from '@/app/api/client'
import type { PublicUserProfile } from '@simply-bound/shared'

const PLACEHOLDER_IMG = 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&q=80'

const UserGridItem = ({
  user,
  onViewProfile,
}: {
  readonly user: PublicUserProfile
  readonly onViewProfile: (user: PublicUserProfile) => void
}) => {
  const details = [user.age ? `${String(user.age)}` : null, user.gender, user.education]
    .filter((d): d is string => Boolean(d))

  return (
    <li className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm">
      <div className="aspect-square bg-[var(--color-border)]">
        <img
          src={user.avatarUrl ?? user.photoUrls[0] ?? PLACEHOLDER_IMG}
          alt={user.displayName}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="space-y-1 p-3">
        <p className="font-semibold text-[var(--color-text)]">
          {user.displayName}{user.age ? `, ${String(user.age)}` : ''}
        </p>
        {details.length > 0 && (
          <p className="text-xs text-[var(--color-text-muted)]">{details.join(' · ')}</p>
        )}
        {user.bio && <p className="line-clamp-2 text-sm text-[var(--color-text-muted)]">{user.bio}</p>}
        <button
          type="button"
          className="mt-2 w-full rounded-lg px-3 py-2 text-sm font-medium text-white"
          style={{ background: 'var(--gradient-brand)' }}
          onClick={() => {
            onViewProfile(user)
          }}
        >
          View profile
        </button>
      </div>
    </li>
  )
}

export const DiscoverView = () => {
  const usersQuery = useQuery({
    queryKey: ['users', 'list'],
    queryFn: () => apiClient.users.list(undefined, 20),
  })

  const [minAge, setMinAge] = useState('18')
  const [maxAge, setMaxAge] = useState('60')
  const [gender, setGender] = useState('all')
  const [educationRequired, setEducationRequired] = useState(false)
  const [selectedUser, setSelectedUser] = useState<PublicUserProfile | null>(null)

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

  const min = Number(minAge)
  const max = Number(maxAge)
  const filtered = (usersQuery.data?.items ?? []).filter((u) => {
    const ageMatch = typeof u.age !== 'number' || (u.age >= min && u.age <= max)
    const genderMatch = gender === 'all' || (u.gender ?? '').toLowerCase() === gender.toLowerCase()
    const educationMatch = !educationRequired || Boolean(u.education)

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
            setMinAge('18')
            setMaxAge('60')
            setGender('all')
            setEducationRequired(false)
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

        <details className="mt-3 rounded-lg border border-[var(--color-border)] p-2">
          <summary className="cursor-pointer text-sm font-medium text-[var(--color-text)]">Filters</summary>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="text-xs text-[var(--color-text-muted)]">
              Min age
              <input
                type="number"
                min={18}
                max={99}
                value={minAge}
                onChange={(evt) => { setMinAge(evt.target.value) }}
                className="mt-1 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm"
              />
            </label>

            <label className="text-xs text-[var(--color-text-muted)]">
              Max age
              <input
                type="number"
                min={18}
                max={99}
                value={maxAge}
                onChange={(evt) => { setMaxAge(evt.target.value) }}
                className="mt-1 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm"
              />
            </label>

            <label className="text-xs text-[var(--color-text-muted)]">
              Gender
              <select
                value={gender}
                onChange={(evt) => { setGender(evt.target.value) }}
                className="mt-1 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm"
              >
                <option value="all">All</option>
                <option value="woman">Woman</option>
                <option value="man">Man</option>
                <option value="non-binary">Non-binary</option>
              </select>
            </label>

            <label className="flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm text-[var(--color-text-muted)]">
              <input
                type="checkbox"
                checked={educationRequired}
                onChange={(evt) => { setEducationRequired(evt.target.checked) }}
              />
              Has education listed
            </label>
          </div>
        </details>
      </div>

      <p className="text-xs text-[var(--color-text-muted)]">
        {filtered.length} {filtered.length === 1 ? 'person' : 'people'} match your values and filters
      </p>

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {filtered.map((user) => (
          <UserGridItem key={user.id} user={user} onViewProfile={setSelectedUser} />
        ))}
      </ul>

      {selectedUser && (
        <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-base font-semibold text-[var(--color-text)]">Profile details</h3>
            <button
              className="text-xs text-[var(--color-text-muted)] underline"
              onClick={() => { setSelectedUser(null) }}
            >
              Close
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <img
                src={selectedUser.avatarUrl ?? selectedUser.photoUrls[0] ?? PLACEHOLDER_IMG}
                alt={selectedUser.displayName}
                className="aspect-square w-full rounded-xl object-cover"
              />
              {selectedUser.photoUrls.length > 0 && (
                <div className="grid grid-cols-3 gap-2">
                  {selectedUser.photoUrls.slice(0, 6).map((url, idx) => (
                    <img key={`${url.slice(0, 20)}-${String(idx)}`} src={url} alt={`Photo ${String(idx + 1)}`} className="h-20 w-full rounded-lg object-cover" />
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2 text-sm text-[var(--color-text-muted)]">
              <p className="text-lg font-semibold text-[var(--color-text)]">{selectedUser.displayName}</p>
              {typeof selectedUser.age === 'number' && <p><span className="font-medium text-[var(--color-text)]">Age:</span> {String(selectedUser.age)}</p>}
              {selectedUser.gender && <p><span className="font-medium text-[var(--color-text)]">Gender:</span> {selectedUser.gender}</p>}
              {selectedUser.education && <p><span className="font-medium text-[var(--color-text)]">Education:</span> {selectedUser.education}</p>}
              {selectedUser.bio && <p><span className="font-medium text-[var(--color-text)]">Bio:</span> {selectedUser.bio}</p>}
              <button
                type="button"
                className="mt-3 rounded-lg px-4 py-2 text-sm font-medium text-white"
                style={{ background: 'var(--gradient-brand)' }}
              >
                Show interest
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
