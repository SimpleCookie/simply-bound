import type { InputHTMLAttributes } from 'react'

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & {
  readonly fieldSize?: 'sm' | 'md'
}

export const TextInput = ({ fieldSize = 'md', className, ...props }: TextInputProps) => (
  <input
    {...props}
    className={`w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-sm ${fieldSize === 'sm' ? 'px-2 py-1.5' : 'px-3 py-2'} ${className ?? ''}`}
  />
)
