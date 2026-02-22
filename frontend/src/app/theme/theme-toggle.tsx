import { useTheme } from './use-theme'

export const ThemeToggle = () => {
  const { mode, setMode } = useTheme()

  const cycle = () => {
    if (mode === 'system') setMode('light')
    else if (mode === 'light') setMode('dark')
    else setMode('system')
  }

  const icon = mode === 'dark' ? '🌙' : mode === 'light' ? '☀️' : '⚙️'
  const label = mode === 'dark' ? 'Dark' : mode === 'light' ? 'Light' : 'System'

  return (
    <button
      type="button"
      onClick={cycle}
      title={`Theme: ${label} (click to cycle)`}
      className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-base transition-colors hover:bg-[var(--color-border)]"
      aria-label={`Switch theme (current: ${label})`}
    >
      {icon}
    </button>
  )
}

