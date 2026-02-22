import type { HTMLAttributes } from 'react'

type TextTone = 'default' | 'muted' | 'danger' | 'success'
type TextSize = 'xs' | 'sm' | 'base'
type TextAs = 'p' | 'span'

type TextProps = HTMLAttributes<HTMLElement> & {
  readonly as?: TextAs
  readonly tone?: TextTone
  readonly size?: TextSize
}

const toneClassMap: Record<TextTone, string> = {
  default: 'text-[var(--color-text)]',
  muted: 'text-[var(--color-text-muted)]',
  danger: 'text-[var(--color-danger)]',
  success: 'text-[var(--color-success)]',
}

const sizeClassMap: Record<TextSize, string> = {
  xs: 'text-xs',
  sm: 'text-sm',
  base: 'text-base',
}

export const Text = ({ as = 'p', tone = 'default', size = 'sm', className, children, ...props }: TextProps) => {
  const Tag = as
  return (
    <Tag {...props} className={`${sizeClassMap[size]} ${toneClassMap[tone]} ${className ?? ''}`}>
      {children}
    </Tag>
  )
}
