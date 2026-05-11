'use client'

import { useEffect, useRef, useState } from 'react'
import type { Lang, Strings } from '@/lib/i18n'
import type { Tab } from '@/lib/store'
import { useSession, signOut } from '@/lib/auth-client'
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

function UserAvatar({ name, image }: { name?: string | null; image?: string | null }) {
  if (image) {
    return (
      <img
        src={image}
        alt={name ?? 'User'}
        className="w-7 h-7 rounded-full object-cover border border-line"
      />
    )
  }
  const initials = (name ?? '?').slice(0, 2).toUpperCase()
  return (
    <span className="w-7 h-7 rounded-full bg-[#1f1f1f] border border-line flex items-center justify-center text-[11px] font-semibold text-fg">
      {initials}
    </span>
  )
}

function UserMenu({ openLogin }: { openLogin: () => void }) {
  const { data: session, isPending } = useSession()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('mousedown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (isPending) {
    return <div className="w-9 h-9 rounded-md bg-ink-900 border border-line animate-pulse" />
  }

  if (!session) {
    return (
      <button
        onClick={openLogin}
        className="spring h-9 px-5 rounded-md bg-fg text-ink-950 text-[13px] font-medium hover:bg-white"
      >
        Sign in
      </button>
    )
  }

  const user = session.user

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="spring flex items-center gap-2 h-9 px-2 rounded-md border border-line bg-ink-900 hover:border-line-strong"
      >
        <UserAvatar name={user.name} image={user.image} />
        <span className="hidden lg:block text-[12.5px] text-fg-dim max-w-[120px] truncate">
          {user.name ?? user.email}
        </span>
        {Icons.chevronDown({ width: 10, height: 10, className: 'text-fg-faint hidden lg:block' })}
      </button>

      {open && (
        <div
          className="absolute right-0 top-[calc(100%+6px)] z-50 w-[220px] rounded-lg border border-line bg-ink-900 panel-in overflow-hidden"
          style={{ boxShadow: '0 20px 50px -16px rgba(0,0,0,.6)' }}
        >
          {/* User info header */}
          <div className="px-3 py-3 border-b border-line">
            <div className="flex items-center gap-2.5">
              <UserAvatar name={user.name} image={user.image} />
              <div className="min-w-0">
                {user.name && (
                  <div className="text-[13px] font-medium text-fg truncate">{user.name}</div>
                )}
                <div className="text-[11px] text-fg-faint truncate">{user.email}</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="p-1">
            <button
              onClick={async () => {
                setOpen(false)
                await signOut({ fetchOptions: { onSuccess: () => window.location.reload() } })
              }}
              className="spring w-full flex items-center gap-2.5 px-2.5 h-9 rounded-md text-left text-[13px] text-fg hover:bg-[#101010]"
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-fg-dim">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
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
          <UserMenu openLogin={openLogin} />
        </div>
      </div>
    </header>
  )
}
