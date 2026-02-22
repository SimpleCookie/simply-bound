import type { ReactNode } from 'react'

type FormFieldLabelProps = {
  readonly children: ReactNode
  readonly htmlFor?: string
  readonly uppercase?: boolean
  readonly className?: string
}

export const FormFieldLabel = ({ children, htmlFor, uppercase = true, className }: FormFieldLabelProps) => (
  <label htmlFor={htmlFor} className={`mb-1 block text-xs font-medium ${uppercase ? 'uppercase tracking-wide' : ''} text-[var(--color-text-muted)] ${className ?? ''}`}>
    {children}
  </label>
)
