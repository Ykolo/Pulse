'use client'

import type { Strings } from '@/lib/i18n'
import { Icons } from './icons'

interface LoginSheetProps {
  open: boolean
  onClose: () => void
  t: Strings
}

export function LoginSheet({ open, onClose, t }: LoginSheetProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 panel-in">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <div className="relative w-full max-w-[380px] rounded-2xl border border-line bg-ink-900 p-6">
        <button
          onClick={onClose}
          className="spring absolute top-3 right-3 w-8 h-8 rounded-md border border-line bg-ink-850 text-fg-dim flex items-center justify-center"
        >
          {Icons.close({ width: 14, height: 14 })}
        </button>

        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-7 h-7 rounded-md bg-ink-850 border border-line flex items-center justify-center">
            {Icons.pulse({ width: 14, height: 14 })}
          </div>
          <div className="text-[14px] font-semibold tracking-tight">{t.brand}</div>
        </div>

        <div className="text-[18px] font-semibold tracking-tight">{t.login}</div>
        <div className="text-[12.5px] text-fg-dim mt-1">{t.login_sub}</div>

        <div className="mt-5 flex flex-col gap-2">
          <button className="spring h-10 rounded-md bg-fg text-ink-950 text-[13px] font-medium flex items-center justify-center gap-2 hover:bg-white">
            {Icons.github({ width: 14, height: 14 })}
            <span>{t.login} · GitHub</span>
          </button>

          <div className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.15em] text-fg-faint my-1">
            <span className="flex-1 h-px bg-line" />
            <span>or</span>
            <span className="flex-1 h-px bg-line" />
          </div>

          <input
            type="email"
            placeholder="you@domain.com"
            className="h-10 px-3 rounded-md bg-ink-850 border border-line text-[13px] outline-none focus:border-line-strong text-fg placeholder:text-fg-faint"
          />
          <button className="spring h-10 rounded-md border border-line bg-ink-850 hover:bg-[#141414] text-[13px] text-fg">
            Send magic link
          </button>
        </div>

        <div className="text-[10.5px] text-fg-faint mt-5 leading-[1.5]">
          Secured by an open-source auth layer. No tracking, no third-party cookies.
        </div>
      </div>
    </div>
  )
}
