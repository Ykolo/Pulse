'use client'

import { useQuery } from '@tanstack/react-query'
import type { Lang } from '@/lib/i18n'
import { STR } from '@/lib/i18n'
import { REPOS, SPAN } from '@/lib/data'
import { projectToRepo } from '@/lib/mapper'
import { useTRPC } from '@/lib/trpc/client'
import { Icons } from '../icons'
import { FadeUp } from '../ui/FadeUp'
import { RepoCard } from '../RepoCard'

interface BookmarksPanelProps {
  lang: Lang
  bookmarks: Set<string>
  toggleBookmark: (id: string) => void
  onCardClick: (id: string) => void
}

export function BookmarksPanel({ lang, bookmarks, toggleBookmark, onCardClick }: BookmarksPanelProps) {
  const t = STR[lang]
  const trpc = useTRPC()
  const { data } = useQuery(trpc.project.list.queryOptions({ limit: 50 }))

  const allRepos =
    data?.projects && data.projects.length > 0
      ? data.projects.map(projectToRepo)
      : REPOS

  const items = allRepos.filter((r) => bookmarks.has(r.id))

  if (!items.length) {
    return (
      <FadeUp className="border border-line rounded-xl bg-ink-900 px-8 py-14 flex flex-col items-center text-center">
        <div className="w-12 h-12 rounded-lg border border-line bg-ink-850 flex items-center justify-center text-fg-dim mb-4">
          {Icons.bookmark({ width: 18, height: 18 })}
        </div>
        <div className="text-[15.5px] font-semibold tracking-tight">{t.bm_empty_t}</div>
        <div className="text-[12.5px] text-fg-dim mt-1 max-w-[360px]">{t.bm_empty_s}</div>
      </FadeUp>
    )
  }

  return (
    <div className="grid md:grid-cols-6 lg:grid-cols-12 gap-3 md:gap-4">
      {items.map((r, i) => (
        <FadeUp key={r.id} delay={i * 55} className={SPAN[r.size]}>
          <RepoCard
            repo={r}
            lang={lang}
            isBookmarked
            onBookmark={() => toggleBookmark(r.id)}
            onCardClick={() => onCardClick(r.id)}
          />
        </FadeUp>
      ))}
    </div>
  )
}
