import { Button } from '@/components/ui/button'
import { HelperText } from '@/components/ui/helper-text'

type DiscoverEmptyStateProps = {
  readonly onResetFilters: () => void
}

export const DiscoverEmptyState = ({ onResetFilters }: DiscoverEmptyStateProps) => (
  <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 text-center">
    <div className="text-6xl">🐾</div>
    <h2 className="text-xl font-semibold text-[var(--color-text)]">No matches for these filters</h2>
    <HelperText variant="muted">Try wider age range or disable education preference.</HelperText>
    <Button type="button" variant="primary" size="md" className="rounded-xl px-6 py-3 font-semibold" onClick={onResetFilters}>
      Reset filters
    </Button>
  </div>
)
