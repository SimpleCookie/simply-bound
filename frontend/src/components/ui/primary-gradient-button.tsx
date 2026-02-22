import type { ButtonHTMLAttributes } from 'react'

type PrimaryGradientButtonProps = ButtonHTMLAttributes<HTMLButtonElement>

export const PrimaryGradientButton = ({ className, style, children, ...props }: PrimaryGradientButtonProps) => (
  <button
    {...props}
    className={`w-full rounded-xl py-3 text-sm font-semibold text-white transition-opacity disabled:opacity-60 ${className ?? ''}`}
    style={{ background: 'var(--gradient-brand)', ...style }}
  >
    {children}
  </button>
)
