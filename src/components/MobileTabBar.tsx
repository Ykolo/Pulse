'use client'

import type { Strings } from '@/lib/i18n'
import type { Tab } from '@/lib/store'
import { Icons } from './icons'

interface MobileTabBarProps {
  t: Strings
  tab: Tab
  setTab: (t: Tab) => void
  bookmarkCount: number
  openCmdK: () => void
}

export function MobileTabBar({ t, tab, setTab, bookmarkCount, openCmdK }: MobileTabBarProps) {
  const items = [
    { id: 'trending' as Tab,  label: t.nav_trending,  icon: Icons.trending({ width: 18, height: 18 }) },
    { id: 'discover' as Tab,  label: t.nav_discover,  icon: Icons.compass({ width: 18, height: 18 }) },
    { id: 'bookmarks' as Tab, label: t.nav_bookmarks, icon: Icons.bookmark({ width: 18, height: 18 }), count: bookmarkCount },
    { id: 'search' as const,  label: 'Search',        icon: Icons.search({ width: 18, height: 18 }) },
  ]

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-line bg-ink-950/95 backdrop-blur">
      <div className="grid grid-cols-4">
        {items.map((it) => {
          const active = tab === it.id
          return (
            <button
              key={it.id}
              onClick={() => it.id === 'search' ? openCmdK() : setTab(it.id)}
              className="spring relative flex flex-col items-center gap-1 py-2.5"
            >
              <span className={active ? 'text-fg' : 'text-fg-faint'}>{it.icon}</span>
              <span className={`text-[10.5px] tracking-tight ${active ? 'text-fg' : 'text-fg-faint'}`}>
                {it.label}
              </span>
              {'count' in it && it.count != null && it.count > 0 && (
                <span
                  className="absolute top-1 right-[26%] min-w-[14px] h-[14px] px-1 leading-[14px] text-[9px] text-center rounded-full bg-fg text-ink-950"
                  style={{ fontFamily: 'var(--font-jetbrains), ui-monospace, monospace' }}
                >
                  {it.count}
                </span>
              )}
              {active && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-7 h-px bg-fg" />
              )}
            </button>
          )
        })}
      </div>
      <div style={{ height: 'env(safe-area-inset-bottom)' }} />
    </nav>
  )
}
