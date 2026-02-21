import type { ThemeMode } from './theme-types'

const key = 'simply-bound-theme'

export const readStoredTheme = (): ThemeMode => {
  const value = window.localStorage.getItem(key)
  if (value === 'system' || value === 'light' || value === 'dark') {
    return value
  }
  return 'system'
}

export const writeStoredTheme = (theme: ThemeMode): void => {
  window.localStorage.setItem(key, theme)
}
