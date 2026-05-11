'use client'

import { useQuery } from '@tanstack/react-query'
import type { Lang } from '@/lib/i18n'
import { REPOS, SPAN, DISCOVER_TRACKS } from '@/lib/data'
import { projectToRepo } from '@/lib/mapper'
import { useTRPC } from '@/lib/trpc/client'
import { Icons } from '../icons'
import { Dot } from '../ui/Dot'
import { FadeUp } from '../ui/FadeUp'
import { RepoCard } from '../RepoCard'

interface DiscoverPanelProps {
  lang: Lang
  bookmarks: Set<string>
  toggleBookmark: (id: string) => void
  onCardClick: (id: string) => void
}

export function DiscoverPanel({ lang, bookmarks, toggleBookmark, onCardClick }: DiscoverPanelProps) {
  const trpc = useTRPC()
  const { data } = useQuery(trpc.project.list.queryOptions({ limit: 50 }))

  const allRepos =
    data?.projects && data.projects.length > 0
      ? data.projects.map(projectToRepo)
      : REPOS

  const featured = allRepos.slice(0, 3)

  return (
    <div className="grid md:grid-cols-6 lg:grid-cols-12 gap-3 md:gap-4">
      <FadeUp className="md:col-span-6 lg:col-span-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {DISCOVER_TRACKS.map((tr, i) => (
            <FadeUp delay={i * 40} key={tr.label}>
              <button className="card w-full text-left rounded-xl border border-line bg-ink-900 p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <Dot color={tr.accent} />
                  {Icons.arrow({ width: 13, height: 13, className: 'text-fg-faint' })}
                </div>
                <div>
                  <div className="text-[14px] font-semibold tracking-tight">{tr.label}</div>
                  <div
                    className="text-[11.5px] text-fg-dim mt-1"
                    style={{ fontFamily: 'var(--font-jetbrains), ui-monospace, monospace' }}
                  >
                    {tr.count}
                  </div>
                </div>
              </button>
            </FadeUp>
          ))}
        </div>
      </FadeUp>

      {featured.map((r, i) => (
        <FadeUp key={r.id} delay={200 + i * 60} className={SPAN[r.size]}>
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
