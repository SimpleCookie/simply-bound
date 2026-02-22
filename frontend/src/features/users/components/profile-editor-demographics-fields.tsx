import { FormFieldLabel } from '@/components/ui/form-field-label'

type ProfileEditorDemographicsFieldsProps = {
  readonly inputClass: string
  readonly ageText: string
  readonly gender: string
  readonly education: string
  readonly onAgeTextChange: (value: string) => void
  readonly onGenderChange: (value: string) => void
  readonly onEducationChange: (value: string) => void
}

export const ProfileEditorDemographicsFields = ({
  inputClass,
  ageText,
  gender,
  education,
  onAgeTextChange,
  onGenderChange,
  onEducationChange,
}: ProfileEditorDemographicsFieldsProps) => (
  <div className="grid grid-cols-3 gap-3">
    <div>
      <FormFieldLabel>Age</FormFieldLabel>
      <input
        className={inputClass}
        type="number"
        min={18}
        max={100}
        value={ageText}
        onChange={(event) => { onAgeTextChange(event.target.value) }}
        placeholder="25"
      />
    </div>

    <div>
      <FormFieldLabel>Gender</FormFieldLabel>
      <input
        className={inputClass}
        value={gender}
        onChange={(event) => { onGenderChange(event.target.value) }}
        placeholder="e.g. Woman"
      />
    </div>

    <div>
      <FormFieldLabel>Education</FormFieldLabel>
      <input
        className={inputClass}
        value={education}
        onChange={(event) => { onEducationChange(event.target.value) }}
        placeholder="e.g. BSc"
      />
    </div>
  </div>
)
