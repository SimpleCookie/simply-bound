import { createContext } from 'react'
import type { ThemeMode } from './theme-types'

export type ThemeContextValue = {
  readonly mode: ThemeMode
  readonly setMode: (mode: ThemeMode) => void
}

export const themeContext = createContext<ThemeContextValue | null>(null)
