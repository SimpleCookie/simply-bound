import { useEffect, useMemo, useState, type PropsWithChildren } from 'react'
import { themeContext } from './theme-context'
import { readStoredTheme, writeStoredTheme } from './theme-storage'
import type { ThemeMode } from './theme-types'

const resolveTheme = (mode: ThemeMode): 'light' | 'dark' => {
  if (mode !== 'system') {
    return mode
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export const ThemeProvider = ({ children }: PropsWithChildren) => {
  const [mode, setMode] = useState<ThemeMode>(() => readStoredTheme())

  useEffect(() => {
    writeStoredTheme(mode)
    const resolved = resolveTheme(mode)
    document.documentElement.setAttribute('data-theme', resolved)
  }, [mode])

  const value = useMemo(
    () => ({
      mode,
      setMode,
    }),
    [mode],
  )

  return <themeContext.Provider value={value}>{children}</themeContext.Provider>
}
