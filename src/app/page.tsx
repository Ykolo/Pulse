'use client'

import { useEffect } from 'react'
import { STR } from '@/lib/i18n'
import { usePulseStore } from '@/lib/store'
import { TopNav } from '@/components/TopNav'
import { MobileTabBar } from '@/components/MobileTabBar'
import { FilterStrip } from '@/components/FilterStrip'
import { LoginSheet } from '@/components/LoginSheet'
import { CmdK } from '@/components/CmdK'
import { ProjectModal } from '@/components/ProjectModal'
import { TrendingPanel } from '@/components/panels/TrendingPanel'
import { BookmarksPanel } from '@/components/panels/BookmarksPanel'
import { DiscoverPanel } from '@/components/panels/DiscoverPanel'

export default function Home() {
  const {
    lang, setLang,
    tab, setTab,
    range, setRange,
    filter, setFilter,
    bookmarks, toggleBookmark,
    loginOpen, setLoginOpen,
    cmdkOpen, setCmdkOpen,
    selectedProjectId, setSelectedProject,
  } = usePulseStore()

  const t = STR[lang]
  const panelKey = tab + ':' + lang + ':' + range + ':' + filter

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault()
        setCmdkOpen(!cmdkOpen)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cmdkOpen, setCmdkOpen])

  const today = new Date().toLocaleDateString(
    lang === 'FR' ? 'fr-FR' : 'en-US',
    { weekday: 'long', day: 'numeric', month: 'short' },
  )

  return (
    <>
      <TopNav
        t={t}
        lang={lang}
        setLang={setLang}
        tab={tab}
        setTab={setTab}
        bookmarkCount={bookmarks.size}
        openLogin={() => setLoginOpen(true)}
        openCmdK={() => setCmdkOpen(true)}
      />

      <main className="flex-1 min-w-0 relative z-10">
        <div className="px-4 md:px-6 py-6 md:py-10 pb-28 md:pb-16 max-w-[1440px] mx-auto">

          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-[640px]">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.15em] text-fg-faint">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-fg animate-pulse" />
                Live · {today}
              </div>
              <h1 className="mt-2 text-[28px] md:text-[34px] leading-[1.1] tracking-[-0.02em] font-semibold">
                {t.header_t}
              </h1>
              <p className="mt-2 text-[13.5px] text-fg-dim">{t.header_s}</p>
            </div>
            <FilterStrip
              t={t}
              range={range}
              setRange={setRange}
              filter={filter}
              setFilter={setFilter}
            />
          </div>

          <div key={panelKey} className="mt-7 md:mt-9 panel-in">
            {tab === 'trending' && (
              <TrendingPanel
                lang={lang}
                range={range}
                filter={filter}
                bookmarks={bookmarks}
                toggleBookmark={toggleBookmark}
                onCardClick={setSelectedProject}
              />
            )}
            {tab === 'bookmarks' && (
              <BookmarksPanel
                lang={lang}
                bookmarks={bookmarks}
                toggleBookmark={toggleBookmark}
                onCardClick={setSelectedProject}
              />
            )}
            {tab === 'discover' && (
              <DiscoverPanel
                lang={lang}
                bookmarks={bookmarks}
                toggleBookmark={toggleBookmark}
                onCardClick={setSelectedProject}
              />
            )}
          </div>

          <div
            className="mt-12 pt-6 border-t border-line flex items-center justify-between text-[11px] text-fg-faint"
            style={{ fontFamily: 'var(--font-jetbrains), ui-monospace, monospace' }}
          >
            <span>pulse · open-source watch</span>
            <span>neon · eu-west-2</span>
          </div>
        </div>
      </main>

      <MobileTabBar
        t={t}
        tab={tab}
        setTab={setTab}
        bookmarkCount={bookmarks.size}
        openCmdK={() => setCmdkOpen(true)}
      />

      <LoginSheet open={loginOpen} onClose={() => setLoginOpen(false)} t={t} />

      <CmdK
        open={cmdkOpen}
        onClose={() => setCmdkOpen(false)}
        t={t}
        lang={lang}
        setTab={setTab}
        setLang={setLang}
        onSelectProject={(id) => { setSelectedProject(id); setCmdkOpen(false) }}
      />

      {selectedProjectId && (
        <ProjectModal
          projectId={selectedProjectId}
          lang={lang}
          isBookmarked={bookmarks.has(selectedProjectId)}
          onBookmark={() => toggleBookmark(selectedProjectId)}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  )
}
