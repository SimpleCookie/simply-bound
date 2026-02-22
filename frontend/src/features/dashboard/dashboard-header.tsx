import { ThemeToggle } from '@/app/theme/theme-toggle'
import type { Tab } from './bottom-nav'

const TAB_TITLES: Record<Tab, string> = {
  events: 'Events',
  discover: 'Discover',
  matches: 'Matches',
  messages: 'Messages',
  profile: 'My Profile',
}

type DashboardHeaderProps = {
  readonly activeTab: Tab
}

export const DashboardHeader = ({ activeTab }: DashboardHeaderProps) => (
  <header
    className="sticky top-0 z-30 flex items-center justify-between border-b bg-[var(--color-nav)] px-4 py-3"
    style={{ borderColor: 'var(--color-nav-border)' }}
  >
    <div className="flex items-center gap-2">
      <span className="text-xl">🐾</span>
      <h1
        className="text-lg font-bold"
        style={{
          background: 'var(--gradient-brand)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        Simply Bound
      </h1>
    </div>

    <div className="flex items-center gap-3">
      <span className="hidden text-sm font-medium text-[var(--color-text-muted)] sm:block">
        {TAB_TITLES[activeTab]}
      </span>
      <ThemeToggle />
    </div>
  </header>
)
