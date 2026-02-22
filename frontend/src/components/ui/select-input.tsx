import type { SelectHTMLAttributes } from 'react'

type SelectInputProps = SelectHTMLAttributes<HTMLSelectElement> & {
  readonly fieldSize?: 'sm' | 'md'
}

export const SelectInput = ({ fieldSize = 'md', className, children, ...props }: SelectInputProps) => (
  <select
    {...props}
    className={`w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-sm ${fieldSize === 'sm' ? 'px-2 py-1.5' : 'px-3 py-2'} ${className ?? ''}`}
  >
    {children}
  </select>
)
