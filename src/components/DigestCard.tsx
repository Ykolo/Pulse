'use client'

import type { Strings } from '@/lib/i18n'
import { Icons } from './icons'
import { FadeUp } from './ui/FadeUp'

interface DigestCardProps {
  t: Strings
  delay?: number
}

export function DigestCard({ t, delay = 0 }: DigestCardProps) {
  return (
    <FadeUp delay={delay} className="md:col-span-6 lg:col-span-12">
      <div className="card relative overflow-hidden rounded-xl border border-line bg-ink-900 p-5 md:p-6 flex items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-md border border-line bg-ink-850 flex items-center justify-center text-fg">
            {Icons.bolt({ width: 16, height: 16 })}
          </div>
          <div>
            <div className="text-[14.5px] font-semibold tracking-tight text-fg">{t.digest_t}</div>
            <div className="text-[12.5px] text-fg-dim mt-0.5">{t.digest_s}</div>
          </div>
        </div>
        <button className="spring shrink-0 h-9 px-3.5 rounded-md border border-line bg-ink-850 hover:bg-[#141414] text-[12.5px] text-fg flex items-center gap-2">
          {t.digest_cta}
          {Icons.arrow({ width: 13, height: 13 })}
        </button>
        <svg
          className="absolute -right-10 -bottom-6 opacity-[0.06] pointer-events-none"
          width="320"
          height="120"
          viewBox="0 0 320 120"
        >
          <path d="M0 60 Q40 10 80 60 T160 60 T240 60 T320 60" stroke="#fff" strokeWidth="1" fill="none" />
          <path d="M0 60 Q40 30 80 60 T160 60 T240 60 T320 60" stroke="#fff" strokeWidth="1" fill="none" />
        </svg>
      </div>
    </FadeUp>
  )
}
