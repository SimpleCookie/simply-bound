import type { ReactNode } from 'react'

type FormFieldLabelProps = {
  readonly children: ReactNode
  readonly htmlFor?: string
}

export const FormFieldLabel = ({ children, htmlFor }: FormFieldLabelProps) => (
  <label htmlFor={htmlFor} className="mb-1 block text-xs font-medium uppercase tracking-wide text-[var(--color-text-muted)]">
    {children}
  </label>
)
