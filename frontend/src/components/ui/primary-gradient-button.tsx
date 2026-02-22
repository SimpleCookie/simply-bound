import type { ButtonHTMLAttributes } from 'react'
import { Button } from './button'

type PrimaryGradientButtonProps = ButtonHTMLAttributes<HTMLButtonElement>

export const PrimaryGradientButton = ({ className, style, children, ...props }: PrimaryGradientButtonProps) => (
  <Button
    {...props}
    variant="primary"
    size="md"
    fullWidth
    className={`rounded-xl py-3 font-semibold ${className ?? ''}`}
    style={style}
  >
    {children}
  </Button>
)
