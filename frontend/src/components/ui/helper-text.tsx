import type { HTMLAttributes } from 'react'
import { Text } from './text'

type HelperTextVariant = 'muted' | 'error' | 'success'

type HelperTextProps = HTMLAttributes<HTMLElement> & {
  readonly as?: 'p' | 'span'
  readonly variant?: HelperTextVariant
  readonly size?: 'xs' | 'sm'
}

const variantToneMap: Record<HelperTextVariant, 'muted' | 'danger' | 'success'> = {
  muted: 'muted',
  error: 'danger',
  success: 'success',
}

export const HelperText = ({ as = 'p', variant = 'muted', size = 'sm', className, children, ...props }: HelperTextProps) => (
  <Text as={as} tone={variantToneMap[variant]} size={size} className={className} {...props}>
    {children}
  </Text>
)
