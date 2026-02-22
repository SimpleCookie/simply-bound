import type {
  DiscoverFiltersAction,
  DiscoverFiltersState,
  DiscoverGenderFilter,
} from './discover-filters-reducer'
import { FormFieldLabel } from '@/components/ui/form-field-label'
import { SelectInput } from '@/components/ui/select-input'
import { TextInput } from '@/components/ui/text-input'

type DiscoverFiltersProps = {
  readonly state: DiscoverFiltersState
  readonly dispatch: (action: DiscoverFiltersAction) => void
}

export const DiscoverFilters = ({ state, dispatch }: DiscoverFiltersProps) => (
  <details className="mt-3 rounded-lg border border-[var(--color-border)] p-2">
    <summary className="cursor-pointer text-sm font-medium text-[var(--color-text)]">Filters</summary>
    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div>
        <FormFieldLabel htmlFor="discover-min-age" uppercase={false} className="mb-0">Min age</FormFieldLabel>
        <TextInput
          id="discover-min-age"
          type="number"
          min={18}
          max={99}
          value={state.minAge}
          onChange={(evt) => { dispatch({ type: 'setMinAge', value: evt.target.value }) }}
          className="mt-1"
        />
      </div>

      <div>
        <FormFieldLabel htmlFor="discover-max-age" uppercase={false} className="mb-0">Max age</FormFieldLabel>
        <TextInput
          id="discover-max-age"
          type="number"
          min={18}
          max={99}
          value={state.maxAge}
          onChange={(evt) => { dispatch({ type: 'setMaxAge', value: evt.target.value }) }}
          className="mt-1"
        />
      </div>

      <div>
        <FormFieldLabel htmlFor="discover-gender" uppercase={false} className="mb-0">Gender</FormFieldLabel>
        <SelectInput
          id="discover-gender"
          value={state.gender}
          onChange={(evt) => {
            dispatch({ type: 'setGender', value: evt.target.value as DiscoverGenderFilter })
          }}
          className="mt-1"
        >
          <option value="all">All</option>
          <option value="woman">Woman</option>
          <option value="man">Man</option>
          <option value="non-binary">Non-binary</option>
        </SelectInput>
      </div>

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