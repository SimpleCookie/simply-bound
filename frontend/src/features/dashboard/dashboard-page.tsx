import { useQuery } from '@tanstack/react-query'
import { useNavigate, useSearch } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { apiClient } from '@/app/api/client'
import { BottomNav } from './bottom-nav'
import { DashboardHeader } from './dashboard-header'
import { DashboardMainContent } from './dashboard-main-content'
import type { Tab } from './bottom-nav'

const staticConversationId: string | null = null

export const DashboardPage = () => {
  const navigate = useNavigate()
  const search = useSearch({ from: '/' })
  const [activeTab, setActiveTab] = useState<Tab>((search.tab as Tab | undefined) ?? 'events')

  const meQuery = useQuery({
    queryKey: ['users', 'me'],
    queryFn: () => apiClient.users.me(),
  })

  useEffect(() => {
    setActiveTab((search.tab as Tab | undefined) ?? 'events')
  }, [search.tab])

  const onTabChange = (tab: Tab) => {
    setActiveTab(tab)
    void navigate({
      to: '/',
      search: { tab: tab === 'events' ? undefined : tab },
    })
  }

  return (
    <div className="flex h-full flex-col bg-[var(--color-bg)]">
      <DashboardHeader activeTab={activeTab} />

      <DashboardMainContent
        activeTab={activeTab}
        currentUserId={meQuery.data?.id}
        conversationId={staticConversationId}
      />

      {/* Bottom navigation */}
      <BottomNav activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  )
}

