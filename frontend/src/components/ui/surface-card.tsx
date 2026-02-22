import type { HTMLAttributes } from 'react'

type SurfaceCardProps = HTMLAttributes<HTMLElement> & {
  readonly as?: 'div' | 'section' | 'article'
  readonly padded?: 'sm' | 'md'
}

export const SurfaceCard = ({ as = 'div', padded = 'md', className, children, ...props }: SurfaceCardProps) => {
  const Tag = as
  const paddingClass = padded === 'sm' ? 'p-3' : 'p-4'

  return (
    <Tag
      {...props}
      className={`rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] ${paddingClass} ${className ?? ''}`}
    >
      {children}
    </Tag>
  )
}
