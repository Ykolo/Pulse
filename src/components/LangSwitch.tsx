'use client'

import { useEffect, useRef, useState } from 'react'
import type { Lang } from '@/lib/i18n'
import { Icons } from './icons'

interface LangSwitchProps {
  lang: Lang
  setLang: (lang: Lang) => void
}

const OPTIONS: { code: Lang; label: string }[] = [
  { code: 'FR', label: 'Français' },
  { code: 'ZH', label: '中文' },
]

export function LangSwitch({ lang, setLang }: LangSwitchProps) {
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

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className={`spring w-9 h-9 rounded-md border border-line bg-ink-900 hover:border-line-strong flex items-center justify-center ${open ? 'text-fg border-line-strong' : 'text-fg-dim hover:text-fg'}`}
        aria-label="Language"
      >
        {Icons.globe({ width: 15, height: 15 })}
      </button>

      {open && (
        <div
          className="absolute right-0 top-[calc(100%+6px)] z-50 w-[200px] rounded-lg border border-line bg-ink-900 panel-in overflow-hidden"
          style={{ boxShadow: '0 20px 50px -16px rgba(0,0,0,.6)' }}
        >
          <div className="px-3 py-2 text-[10px] uppercase tracking-[0.13em] text-fg-faint border-b border-line">
            Language
          </div>
          <div className="p-1">
            {OPTIONS.map((o) => {
              const active = lang === o.code
              return (
                <button
                  key={o.code}
                  onClick={() => { setLang(o.code); setOpen(false) }}
                  className={`spring w-full flex items-center gap-2.5 px-2.5 h-9 rounded-md text-left text-[13px] ${active ? 'bg-[#141414] text-fg' : 'text-fg hover:bg-[#101010]'}`}
                >
                  <span
                    className="text-[10.5px] w-7 text-fg-faint"
                    style={{ fontFamily: 'var(--font-jetbrains), ui-monospace, monospace' }}
                  >
                    {o.code}
                  </span>
                  <span className="flex-1 truncate">{o.label}</span>
                  {active && <span className="text-fg">{Icons.check({ width: 13, height: 13 })}</span>}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
