import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { apiClient } from '@/app/api/client'
import type { PublicUserProfile } from '@simply-bound/shared'

const PLACEHOLDER_IMG = 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&q=80'

const ProfileCard = ({
  user,
  onLike,
  onPass,
}: {
  readonly user: PublicUserProfile
  readonly onLike: () => void
  readonly onPass: () => void
}) => {
  const [photoIndex, setPhotoIndex] = useState(0)
  const allPhotos = [user.avatarUrl, ...user.photoUrls].filter((p): p is string => Boolean(p))
  const displayPhoto = allPhotos[photoIndex] ?? PLACEHOLDER_IMG
  const details = [user.age ? `${String(user.age)}` : null, user.gender, user.education]
    .filter((d): d is string => Boolean(d))

  return (
    <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-3xl shadow-2xl select-none">
      {/* Photo */}
      <div className="relative aspect-[3/4] w-full bg-[var(--color-border)]">
        <img
          src={displayPhoto}
          alt={user.displayName}
          className="h-full w-full object-cover"
          loading="eager"
        />

        {/* Photo strip tap indicators */}
        {allPhotos.length > 1 && (
          <div className="absolute top-3 left-3 right-3 flex gap-1">
            {allPhotos.map((_, i) => (
              <button
                key={String(i)}
                type="button"
                aria-label={`Photo ${String(i + 1)}`}
                className="h-1 flex-1 rounded-full transition-opacity"
                style={{ background: i === photoIndex ? 'white' : 'rgba(255,255,255,0.45)' }}
                onClick={() => { setPhotoIndex(i) }}
              />
            ))}
          </div>
        )}

        {/* Tap zones to cycle photos */}
        {allPhotos.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              className="absolute left-0 top-0 h-full w-1/3"
              onClick={() => { setPhotoIndex((prev) => Math.max(0, prev - 1)) }}
            />
            <button
              type="button"
              aria-label="Next photo"
              className="absolute right-0 top-0 h-full w-1/3"
              onClick={() => { setPhotoIndex((prev) => Math.min(allPhotos.length - 1, prev + 1)) }}
            />
          </>
        )}

        {/* Bio overlay */}
        <div
          className="absolute bottom-0 left-0 right-0 p-5"
          style={{
            background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 100%)',
          }}
        >
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white leading-tight">
                {user.displayName}
                {user.age ? `, ${String(user.age)}` : ''}
              </h2>
              {details.length > 0 && (
                <p className="mt-1 text-sm text-white/80">{details.join(' · ')}</p>
              )}
              {user.bio && (
                <p className="mt-1 text-sm text-white/70 line-clamp-2">{user.bio}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center justify-center gap-6 bg-[var(--color-surface)] px-6 py-4">
        <button
          type="button"
          aria-label="Pass"
          className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[var(--color-border)] bg-[var(--color-surface)] text-2xl shadow-md transition-transform active:scale-90 hover:scale-105"
          onClick={onPass}
        >
          ✕
        </button>

        <button
          type="button"
          aria-label="Super like"
          className="flex h-11 w-11 items-center justify-center rounded-full border-2 text-xl shadow-md transition-transform active:scale-90 hover:scale-105"
          style={{ borderColor: 'var(--color-accent-end)', color: 'var(--color-accent-end)' }}
          onClick={onLike}
        >
          ⭐
        </button>

        <button
          type="button"
          aria-label="Like"
          className="flex h-14 w-14 items-center justify-center rounded-full text-2xl shadow-md text-white transition-transform active:scale-90 hover:scale-105"
          style={{ background: 'var(--gradient-brand)' }}
          onClick={onLike}
        >
          ♥
        </button>
      </div>
    </div>
  )
}

export const DiscoverView = () => {
  const usersQuery = useQuery({
    queryKey: ['users', 'list'],
    queryFn: () => apiClient.users.list(undefined, 20),
  })

  const [passedIds, setPassedIds] = useState<Set<string>>(new Set())

  if (usersQuery.isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-[var(--color-text-muted)]">
          <svg className="h-8 w-8 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
          <p className="text-sm">Finding people near you…</p>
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

  const remaining = (usersQuery.data?.items ?? []).filter((u) => !passedIds.has(u.id))

  if (remaining.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
        <div className="text-6xl">🐾</div>
        <h2 className="text-xl font-semibold text-[var(--color-text)]">You've seen everyone!</h2>
        <p className="text-sm text-[var(--color-text-muted)]">Check back later for new walk companions.</p>
        <button
          type="button"
          className="rounded-xl px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          style={{ background: 'var(--gradient-brand)' }}
          onClick={() => { setPassedIds(new Set()) }}
        >
          Start over
        </button>
      </div>
    )
  }

  const current = remaining[0]

  return (
    <div className="flex h-full flex-col px-4 py-4">
      {/* Stack count */}
      <p className="mb-3 text-center text-xs text-[var(--color-text-muted)]">
        {remaining.length} {remaining.length === 1 ? 'person' : 'people'} near you
      </p>

      {/* Card */}
      <ProfileCard
        key={current.id}
        user={current}
        onLike={() => { setPassedIds((prev) => new Set([...prev, current.id])) }}
        onPass={() => { setPassedIds((prev) => new Set([...prev, current.id])) }}
      />
    </div>
  )
}
