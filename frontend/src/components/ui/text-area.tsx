import type { TextareaHTMLAttributes } from 'react'

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  readonly fieldSize?: 'sm' | 'md'
}

export const TextArea = ({ fieldSize = 'md', className, ...props }: TextAreaProps) => (
  <textarea
    {...props}
    className={`w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-sm ${fieldSize === 'sm' ? 'px-2 py-1.5' : 'px-3 py-2'} ${className ?? ''}`}
  />
)
