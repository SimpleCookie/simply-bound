import type { ReactNode } from 'react'

export type Tab = 'discover' | 'matches' | 'messages' | 'walks' | 'profile'

type BottomNavProps = {
  readonly activeTab: Tab
  readonly onTabChange: (tab: Tab) => void
}

const tabs: { id: Tab; label: string; icon: (active: boolean) => ReactNode }[] = [
  {
    id: 'discover',
    label: 'Discover',
    icon: (active) => (
      <svg viewBox="0 0 24 24" className={`h-6 w-6 ${active ? 'fill-current' : 'fill-none stroke-current'}`} strokeWidth={active ? 0 : 1.8}>
        {active ? (
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        ) : (
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        )}
      </svg>
    ),
  },
  {
    id: 'matches',
    label: 'Matches',
    icon: (active) => (
      <svg viewBox="0 0 24 24" className={`h-6 w-6 ${active ? 'fill-current' : 'fill-none stroke-current'}`} strokeWidth={active ? 0 : 1.8}>
        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
      </svg>
    ),
  },
  {
    id: 'messages',
    label: 'Messages',
    icon: (active) => (
      <svg viewBox="0 0 24 24" className={`h-6 w-6 ${active ? 'fill-current' : 'fill-none stroke-current'}`} strokeWidth={active ? 0 : 1.8}>
        {active ? (
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
        ) : (
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" />
        )}
      </svg>
    ),
  },
  {
    id: 'walks',
    label: 'Walks',
    icon: (active) => (
      <svg viewBox="0 0 24 24" className={`h-6 w-6 ${active ? 'fill-current' : 'fill-none stroke-current'}`} strokeWidth={active ? 0 : 1.8}>
        <path d="M13.49 5.48c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm-3.6 13.9l1-4.4 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1l-5.2 2.2v4.7h2v-3.4l1.8-.7-1.6 8.1-4.9-1-.4 2 7 1.4z" />
      </svg>
    ),
  },
  {
    id: 'profile',
    label: 'Profile',
    icon: (active) => (
      <svg viewBox="0 0 24 24" className={`h-6 w-6 ${active ? 'fill-current' : 'fill-none stroke-current'}`} strokeWidth={active ? 0 : 1.8}>
        {active ? (
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
        ) : (
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0-6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2 2zm0 7c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4zm6 4H6v-.99c.2-.72 3.3-2.01 6-2.01s5.8 1.29 6 2v1z" />
        )}
      </svg>
    ),
  },
]

export const BottomNav = ({ activeTab, onTabChange }: BottomNavProps) => (
  <nav
    className="fixed bottom-0 left-0 right-0 z-40 border-t bg-[var(--color-nav)]"
    style={{
      borderColor: 'var(--color-nav-border)',
      paddingBottom: 'env(safe-area-inset-bottom, 0px)',
    }}
  >
    <div className="mx-auto flex max-w-lg">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id
        return (
          <button
            key={tab.id}
            type="button"
            className="flex flex-1 flex-col items-center gap-0.5 py-2 transition-colors"
            style={{ color: isActive ? 'var(--color-accent)' : 'var(--color-text-muted)' }}
            onClick={() => { onTabChange(tab.id) }}
          >
            {tab.icon(isActive)}
            <span className={`text-[10px] font-medium ${isActive ? 'font-semibold' : ''}`}>{tab.label}</span>
          </button>
        )
      })}
    </div>
  </nav>
)
