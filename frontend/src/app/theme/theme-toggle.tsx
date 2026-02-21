import { useTheme } from './use-theme'

export const ThemeToggle = () => {
  const { mode, setMode } = useTheme()

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="theme-mode" className="text-sm font-medium text-[var(--color-text)]">
        Theme
      </label>
      <select
        id="theme-mode"
        className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-1 text-sm text-[var(--color-text)]"
        value={mode}
        onChange={(event) => {
          setMode(event.target.value as 'system' | 'light' | 'dark')
        }}
      >
        <option value="system">system</option>
        <option value="light">light</option>
        <option value="dark">dark</option>
      </select>
    </div>
  )
}
