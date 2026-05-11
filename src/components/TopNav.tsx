'use client'

import type { Lang, Strings } from '@/lib/i18n'
import type { Tab } from '@/lib/store'
import { Icons } from './icons'
import { LangSwitch } from './LangSwitch'

interface TopNavLinkProps {
  label: string
  active?: boolean
  badge?: string | null
  onClick?: () => void
}

function TopNavLink({ label, active, badge, onClick }: TopNavLinkProps) {
  return (
    <button
      onClick={onClick}
      className={`spring relative h-7 px-2.5 rounded-md text-[12.5px] whitespace-nowrap flex items-center gap-1.5 ${active === true ? 'text-fg' : 'text-fg-dim hover:text-fg'}`}
    >
      <span>{label}</span>
      {badge ? (
        <span
          className="text-[10px] px-1 h-[15px] leading-[14px] rounded-[3px] bg-[#141414] text-fg-dim border border-line"
          style={{ fontFamily: 'var(--font-jetbrains), ui-monospace, monospace' }}
        >
          {badge}
        </span>
      ) : null}
    </button>
  )
}

interface SearchTriggerProps {
  t: Strings
  onClick: () => void
  compact?: boolean
}

function SearchTrigger({ t, onClick, compact = false }: SearchTriggerProps) {
  return (
    <button
      onClick={onClick}
      className={`spring group flex items-center gap-2 h-8 rounded-md border border-line bg-ink-900 hover:border-line-strong hover:bg-[#0c0c0c] text-fg-dim text-[12.5px] ${compact ? 'px-2 w-8 justify-center' : 'px-2.5 min-w-[220px]'}`}
    >
      {Icons.search({ width: 13, height: 13, className: 'text-fg-faint group-hover:text-fg-dim' })}
      {!compact && <span className="flex-1 text-left text-fg-faint">{t.search}</span>}
      {!compact && (
        <span
          className="text-[10px] text-fg-faint border border-line rounded-[3px] px-1 leading-[14px]"
          style={{ fontFamily: 'var(--font-jetbrains), ui-monospace, monospace' }}
        >
          ⌘K
        </span>
      )}
    </button>
  )
}

interface TopNavProps {
  t: Strings
  lang: Lang
  setLang: (l: Lang) => void
  tab: Tab
  setTab: (t: Tab) => void
  bookmarkCount: number
  openLogin: () => void
  openCmdK: () => void
}

export function TopNav({ t, lang, setLang, tab, setTab, bookmarkCount, openLogin, openCmdK }: TopNavProps) {
  return (
    <header className="sticky top-0 z-40 bg-ink-950/85 backdrop-blur-md border-b border-line">
      <div className="h-14 px-4 md:px-6 flex items-center gap-3 max-w-[1440px] mx-auto">
        {/* brand */}
        <a className="flex items-center gap-2 shrink-0 cursor-pointer">
          <div className="relative w-7 h-7 rounded-md bg-ink-800 border border-line flex items-center justify-center">
            <span className="absolute inset-0 rounded-md" style={{ boxShadow: 'inset 0 0 12px rgba(255,255,255,0.06)' }} />
            {Icons.pulse({ width: 15, height: 15, className: 'text-fg' })}
          </div>
          <span className="text-[14px] font-semibold tracking-tight">{t.brand}</span>
        </a>

        {/* slash + workspace (lg) */}
        <div className="hidden lg:flex items-center gap-2 text-fg-faint">
          <span className="text-[14px] select-none">/</span>
          <button className="spring h-7 px-2 rounded-md border border-line bg-ink-900 hover:border-line-strong text-[12px] text-fg-dim flex items-center gap-1.5">
            <span className="w-4 h-4 rounded-full bg-gradient-to-br from-[#3a3a3a] to-[#0a0a0a] border border-line" />
            <span>personal</span>
            {Icons.chevronDown({ width: 10, height: 10, className: 'text-fg-faint' })}
          </button>
          <span
            className="text-[10px] text-fg-faint border border-line rounded-[4px] px-1.5 py-[1px]"
            style={{ fontFamily: 'var(--font-jetbrains), ui-monospace, monospace' }}
          >
            v0.4
          </span>
        </div>

        {/* primary nav */}
        <nav className="hidden md:flex items-center gap-0.5 md:ml-1 lg:ml-3">
          <TopNavLink label={t.nav_trending}  active={tab === 'trending'}  onClick={() => setTab('trending')}  badge="328" />
          <TopNavLink label={t.nav_bookmarks} active={tab === 'bookmarks'} onClick={() => setTab('bookmarks')} badge={bookmarkCount > 0 ? String(bookmarkCount) : null} />
          <TopNavLink label={t.nav_discover}  active={tab === 'discover'}  onClick={() => setTab('discover')} />
          <span className="hidden lg:contents">
            <TopNavLink label={t.nav_releases} badge="12" />
            <TopNavLink label={t.nav_digest} />
          </span>
        </nav>

        {/* right cluster */}
        <div className="ml-auto flex items-center gap-2">
          <div className="hidden lg:block">
            <SearchTrigger t={t} onClick={openCmdK} />
          </div>
          <div className="lg:hidden">
            <SearchTrigger t={t} onClick={openCmdK} compact />
          </div>
          <div className="hidden lg:block">
            <LangSwitch lang={lang} setLang={setLang} />
          </div>
          <button
            onClick={openLogin}
            className="spring h-9 px-5 rounded-md bg-fg text-ink-950 text-[13px] font-medium hover:bg-white"
          >
            {t.login}
          </button>
        </div>
      </div>
    </header>
  )
}
