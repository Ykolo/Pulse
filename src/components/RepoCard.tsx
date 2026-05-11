'use client'

import type { Lang } from '@/lib/i18n'
import { STR } from '@/lib/i18n'
import type { Repo } from '@/lib/data'
import { LANG_DOT } from '@/lib/data'
import { Dot } from './ui/Dot'
import { Spark } from './ui/Spark'
import { PulseScore } from './ui/PulseScore'
import { Bookmark } from './Bookmark'

interface RepoCardProps {
  repo: Repo
  lang: Lang
  isBookmarked: boolean
  onBookmark: () => void
  onCardClick?: () => void
  className?: string
}

export function RepoCard({ repo, lang, isBookmarked, onBookmark, onCardClick, className = '' }: RepoCardProps) {
  const desc = (repo.desc as Record<string, string>)[lang] ?? repo.desc.EN
  const t = STR[lang]
  const [owner, name] = repo.name.split('/')

  return (
    <div
      onClick={onCardClick}
      className={`card relative rounded-xl border border-line bg-ink-900 p-5 flex flex-col gap-4 h-full ${onCardClick ? 'cursor-pointer' : ''} ${className}`}
    >
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <div
            className="flex items-center gap-2 text-[11.5px] text-fg-faint"
            style={{ fontFamily: 'var(--font-jetbrains), ui-monospace, monospace' }}
          >
            <Dot color={LANG_DOT[repo.lang] ?? '#888'} />
            <span>{repo.lang}</span>
            <span className="text-fg-faint">·</span>
            <span>{owner}</span>
          </div>
          <div className="mt-1.5 text-[15.5px] font-semibold tracking-tight text-fg truncate">
            {name}
          </div>
        </div>
        <Bookmark on={isBookmarked} onClick={onBookmark} />
      </div>

      <p className="text-[13px] leading-[1.5] text-fg-dim">{desc}</p>

      <div className="mt-auto flex items-end justify-between gap-3">
        <div>
          <div className="text-[10.5px] uppercase tracking-[0.12em] text-fg-faint mb-1.5">
            {t.pulse}
          </div>
          <PulseScore score={repo.score} />
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <Spark points={repo.spark} />
          <div
            className="text-[11px] text-fg-dim flex items-center gap-2"
            style={{ fontFamily: 'var(--font-jetbrains), ui-monospace, monospace' }}
          >
            <span>{repo.stars}</span>
            <span className="text-fg-faint">·</span>
            <span className="text-fg">{repo.delta}</span>
            <span className="text-fg-faint">{t.delta_today}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
