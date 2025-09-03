'use client'

import { TopNavigation } from '@/components/layout/top-navigation'
import { Sidebar } from '@/components/layout/sidebar'
import { MainContent } from '@/components/content/main-content'
import { useKnowledgeBase } from '@/hooks/use-knowledge-base'

export default function Home() {
  const {
    selectedShow,
    selectedItem,
    sidebarOpen,
    searchQuery,
    selectShow,
    selectItem,
    toggleSidebar,
    setSearchQuery,
    getBreadcrumb,
    getRelatedArticles
  } = useKnowledgeBase()

  return (
    <div className="bg-background text-foreground font-sans">
      <TopNavigation
        onShowSelect={selectShow}
        onToggleSidebar={toggleSidebar}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onItemSelect={(showId, itemId) => {
          selectShow(showId)
          selectItem(itemId)
        }}
      />

      <div className="flex pt-14 max-w-screen-2xl mx-auto">
        <Sidebar
          show={selectedShow}
          selectedItem={selectedItem}
          isOpen={sidebarOpen}
          breadcrumb={getBreadcrumb()}
          onItemSelect={selectItem}
        />

        <MainContent
          item={selectedItem}
          relatedArticles={getRelatedArticles()}
        />
      </div>
    </div>
  )
}