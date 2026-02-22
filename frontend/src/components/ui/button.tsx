import type { ButtonHTMLAttributes } from 'react'

type ButtonVariant = 'primary' | 'outline' | 'ghost'
type ButtonSize = 'sm' | 'md'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  readonly variant?: ButtonVariant
  readonly size?: ButtonSize
  readonly fullWidth?: boolean
}

const variantClassMap: Record<ButtonVariant, string> = {
  primary: 'text-white',
  outline: 'border border-[var(--color-border)] text-[var(--color-text)]',
  ghost: 'text-[var(--color-text-muted)] underline',
}

const sizeClassMap: Record<ButtonSize, string> = {
  sm: 'rounded-lg px-3 py-1.5 text-xs font-medium',
  md: 'rounded-lg px-4 py-2 text-sm font-medium',
}

export const Button = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
  style,
  children,
  ...props
}: ButtonProps) => (
  <button
    {...props}
    className={`${variantClassMap[variant]} ${sizeClassMap[size]} ${fullWidth ? 'w-full' : ''} transition-opacity disabled:opacity-60 ${className ?? ''}`}
    style={variant === 'primary' ? { background: 'var(--gradient-brand)', ...style } : style}
  >
    {children}
  </button>
)
