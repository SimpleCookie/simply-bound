type DiscoverEmptyStateProps = {
  readonly onResetFilters: () => void
}

export const DiscoverEmptyState = ({ onResetFilters }: DiscoverEmptyStateProps) => (
  <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
    <div className="text-6xl">🐾</div>
    <h2 className="text-xl font-semibold text-[var(--color-text)]">No matches for these filters</h2>
    <p className="text-sm text-[var(--color-text-muted)]">Try wider age range or disable education preference.</p>
    <button
      type="button"
      className="rounded-xl px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
      style={{ background: 'var(--gradient-brand)' }}
      onClick={onResetFilters}
    >
      Reset filters
    </button>
  </div>
)
