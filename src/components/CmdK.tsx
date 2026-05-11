'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import type { Lang, Strings } from '@/lib/i18n'
import type { Tab } from '@/lib/store'
import { LANG_DOT, REPOS } from '@/lib/data'
import { Icons } from './icons'
import { Dot } from './ui/Dot'

interface CmdKProps {
  open: boolean
  onClose: () => void
  t: Strings
  lang: Lang
  setTab: (t: Tab) => void
  setLang: (l: Lang) => void
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="px-3 pt-2 pb-1 text-[10px] uppercase tracking-[0.13em] text-fg-faint">{label}</div>
      <div className="px-1.5">{children}</div>
    </div>
  )
}

interface CmdRowProps {
  active: boolean
  onClick: () => void
  onMouseEnter: () => void
  icon: React.ReactNode
  label: string
  sub?: string
  right?: React.ReactNode
}

function CmdRow({ active, onClick, onMouseEnter, icon, label, sub, right }: CmdRowProps) {
  return (
    <button
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      className={`spring w-full flex items-center gap-3 px-2.5 h-10 rounded-md text-left ${active ? 'bg-[#141414] text-fg' : 'text-fg hover:bg-[#101010]'}`}
    >
      <span className="w-5 flex items-center justify-center text-fg-dim">{icon}</span>
      <span className="flex-1 min-w-0">
        <div className="text-[13px] truncate">{label}</div>
        {sub && <div className="text-[11.5px] text-fg-dim truncate">{sub}</div>}
      </span>
      <span className="shrink-0 whitespace-nowrap">{right}</span>
    </button>
  )
}

export function CmdK({ open, onClose, t, lang, setTab, setLang }: CmdKProps) {
  const [q, setQ] = useState('')
  const [hi, setHi] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setQ('')
      setHi(0)
      setTimeout(() => inputRef.current?.focus(), 30)
    }
  }, [open])

  const commands = useMemo(() => [
    { id: 'go-trending',  label: t.nav_trending,  hint: 'Go to', icon: Icons.trending({ width: 14, height: 14 }), run: () => setTab('trending') },
    { id: 'go-bookmarks', label: t.nav_bookmarks, hint: 'Go to', icon: Icons.bookmark({ width: 14, height: 14 }), run: () => setTab('bookmarks') },
    { id: 'go-discover',  label: t.nav_discover,  hint: 'Go to', icon: Icons.compass({ width: 14, height: 14 }),  run: () => setTab('discover') },
    { id: 'lang-fr', label: 'Français (FR)', hint: 'Language', icon: Icons.layers({ width: 14, height: 14 }), run: () => setLang('FR') },
    { id: 'lang-zh', label: '中文 (ZH)',     hint: 'Language', icon: Icons.layers({ width: 14, height: 14 }), run: () => setLang('ZH') },
  ], [t, setTab, setLang])

  const repoCmds = REPOS.map((r) => ({
    kind: 'repo',
    id: r.id,
    label: r.name,
    desc: (r.desc as Record<string, string>)[lang] ?? r.desc.EN,
    lang: r.lang,
    score: r.score,
    run: () => {},
  }))

  const ql = q.trim().toLowerCase()
  const filteredRepos = ql
    ? repoCmds.filter((r) => r.label.toLowerCase().includes(ql) || r.desc.toLowerCase().includes(ql) || r.lang.toLowerCase().includes(ql)).slice(0, 8)
    : repoCmds.slice(0, 4)
  const filteredCmds = ql ? commands.filter((c) => c.label.toLowerCase().includes(ql)) : commands
  const flat = [...filteredCmds, ...filteredRepos]

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowDown') { e.preventDefault(); setHi((h) => Math.min(flat.length - 1, h + 1)) }
      else if (e.key === 'ArrowUp')   { e.preventDefault(); setHi((h) => Math.max(0, h - 1)) }
      else if (e.key === 'Enter')     { e.preventDefault(); const it = flat[hi]; if (it) { it.run?.(); onClose() } }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, flat, hi, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 panel-in">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div
        className="relative w-full max-w-[560px] rounded-xl border border-line bg-ink-900 overflow-hidden"
        style={{ boxShadow: '0 30px 80px -20px rgba(0,0,0,.6)' }}
      >
        <div className="flex items-center gap-3 h-12 px-3 border-b border-line">
          {Icons.search({ width: 15, height: 15, className: 'text-fg-faint' })}
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => { setQ(e.target.value); setHi(0) }}
            placeholder={t.search}
            className="flex-1 bg-transparent outline-none text-[13.5px] text-fg placeholder:text-fg-faint"
          />
          <span
            className="text-[10px] text-fg-faint border border-line rounded-[3px] px-1.5 py-[1px]"
            style={{ fontFamily: 'var(--font-jetbrains), ui-monospace, monospace' }}
          >
            ESC
          </span>
        </div>

        <div className="max-h-[420px] overflow-auto py-1.5 no-scrollbar">
          {filteredCmds.length > 0 && (
            <Group label="Commands">
              {filteredCmds.map((c, i) => (
                <CmdRow
                  key={c.id}
                  active={hi === i}
                  onMouseEnter={() => setHi(i)}
                  onClick={() => { c.run(); onClose() }}
                  icon={c.icon}
                  label={c.label}
                  right={<span className="text-[11px] text-fg-faint">{c.hint}</span>}
                />
              ))}
            </Group>
          )}
          {filteredRepos.length > 0 && (
            <Group label="Repositories">
              {filteredRepos.map((r, i) => {
                const idx = filteredCmds.length + i
                return (
                  <CmdRow
                    key={r.id}
                    active={hi === idx}
                    onMouseEnter={() => setHi(idx)}
                    onClick={() => { r.run(); onClose() }}
                    icon={<Dot color={LANG_DOT[r.lang] ?? '#888'} />}
                    label={r.label}
                    sub={r.desc}
                    right={
                      <span
                        className="text-[11px] text-fg-dim"
                        style={{ fontFamily: 'var(--font-jetbrains), ui-monospace, monospace' }}
                      >
                        {r.score}
                      </span>
                    }
                  />
                )
              })}
            </Group>
          )}
          {flat.length === 0 && (
            <div className="px-4 py-10 text-center text-[12.5px] text-fg-faint">
              No results for &quot;{q}&quot;
            </div>
          )}
        </div>

        <div className="h-9 px-3 border-t border-line flex items-center justify-between text-fg-faint">
          <div
            className="flex items-center gap-3 text-[10.5px]"
            style={{ fontFamily: 'var(--font-jetbrains), ui-monospace, monospace' }}
          >
            <span>
              <kbd className="px-1 border border-line rounded-[3px]">↑</kbd>{' '}
              <kbd className="px-1 border border-line rounded-[3px]">↓</kbd>{' '}
              navigate
            </span>
            <span><kbd className="px-1 border border-line rounded-[3px]">↵</kbd> select</span>
          </div>
          <span
            className="text-[10.5px]"
            style={{ fontFamily: 'var(--font-jetbrains), ui-monospace, monospace' }}
          >
            {flat.length} result{flat.length === 1 ? '' : 's'}
          </span>
        </div>
      </div>
    </div>
  )
}
