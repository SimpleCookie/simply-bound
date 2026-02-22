import type {
  DiscoverFiltersAction,
  DiscoverFiltersState,
  DiscoverGenderFilter,
} from './discover-filters-reducer'

type DiscoverFiltersProps = {
  readonly state: DiscoverFiltersState
  readonly dispatch: (action: DiscoverFiltersAction) => void
}

export const DiscoverFilters = ({ state, dispatch }: DiscoverFiltersProps) => (
  <details className="mt-3 rounded-lg border border-[var(--color-border)] p-2">
    <summary className="cursor-pointer text-sm font-medium text-[var(--color-text)]">Filters</summary>
    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
      <label className="text-xs text-[var(--color-text-muted)]">
        Min age
        <input
          type="number"
          min={18}
          max={99}
          value={state.minAge}
          onChange={(evt) => { dispatch({ type: 'setMinAge', value: evt.target.value }) }}
          className="mt-1 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm"
        />
      </label>

      <label className="text-xs text-[var(--color-text-muted)]">
        Max age
        <input
          type="number"
          min={18}
          max={99}
          value={state.maxAge}
          onChange={(evt) => { dispatch({ type: 'setMaxAge', value: evt.target.value }) }}
          className="mt-1 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm"
        />
      </label>

      <label className="text-xs text-[var(--color-text-muted)]">
        Gender
        <select
          value={state.gender}
          onChange={(evt) => {
            dispatch({ type: 'setGender', value: evt.target.value as DiscoverGenderFilter })
          }}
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
          checked={state.educationRequired}
          onChange={(evt) => { dispatch({ type: 'setEducationRequired', value: evt.target.checked }) }}
        />
        Has education listed
      </label>
    </div>
  </details>
)
