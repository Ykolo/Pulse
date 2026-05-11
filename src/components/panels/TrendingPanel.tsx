'use client'

import { useQuery } from '@tanstack/react-query'
import type { Lang } from '@/lib/i18n'
import { STR } from '@/lib/i18n'
import { REPOS, SPAN } from '@/lib/data'
import type { Range, Filter } from '@/lib/store'
import { projectToRepo } from '@/lib/mapper'
import { useTRPC } from '@/lib/trpc/client'
import { FadeUp } from '../ui/FadeUp'
import { SkeletonGrid } from '../ui/CardSkeleton'
import { RepoCard } from '../RepoCard'
import { DigestCard } from '../DigestCard'

interface TrendingPanelProps {
  lang: Lang
  range: Range
  filter: Filter
  bookmarks: Set<string>
  toggleBookmark: (id: string) => void
  onCardClick: (id: string) => void
}

export function TrendingPanel({ lang, range, filter, bookmarks, toggleBookmark, onCardClick }: TrendingPanelProps) {
  const t = STR[lang]
  const trpc = useTRPC()
  const { data, isLoading } = useQuery(
    trpc.project.list.queryOptions({ limit: 20, range, filter })
  )

  if (isLoading) return <SkeletonGrid />

  const repos =
    data?.projects && data.projects.length > 0
      ? data.projects.map(projectToRepo)
      : REPOS

  return (
    <div className="grid md:grid-cols-6 lg:grid-cols-12 gap-3 md:gap-4">
      <DigestCard t={t} delay={0} />
      {repos.map((r, i) => (
        <FadeUp key={r.id} delay={80 + i * 55} className={SPAN[r.size]}>
          <RepoCard
            repo={r}
            lang={lang}
            isBookmarked={bookmarks.has(r.id)}
            onBookmark={() => toggleBookmark(r.id)}
            onCardClick={() => onCardClick(r.id)}
          />
        </FadeUp>
      ))}
    </div>
  )
}
