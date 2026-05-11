'use client'

import { useEffect, useRef } from 'react'
import { useQuery } from '@tanstack/react-query'
import type { Lang } from '@/lib/i18n'
import { STR } from '@/lib/i18n'
import { LANG_DOT } from '@/lib/data'
import { calculateRepoScore } from '@/lib/scoring'
import { useTRPC } from '@/lib/trpc/client'
import { Icons } from './icons'
import { Dot } from './ui/Dot'
import { PulseScore } from './ui/PulseScore'
import { Spark } from './ui/Spark'
import { Bookmark } from './Bookmark'

interface ProjectModalProps {
  projectId: string
  lang: Lang
  isBookmarked: boolean
  onBookmark: () => void
  onClose: () => void
}

function ScoreBar({ label, value, max, color = '#ededed' }: { label: string; value: number; max: number; color?: string }) {
  const pct = Math.round((value / max) * 100)
  return (
    <div className="flex items-center gap-3">
      <div className="w-20 text-[11px] text-fg-faint text-right">{label}</div>
      <div className="flex-1 h-1 bg-[#1a1a1a] rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: color }} />
      </div>
      <div className="w-6 text-[11px] text-fg-dim font-mono text-right">{value}</div>
    </div>
  )
}

export function ProjectModal({ projectId, lang, isBookmarked, onBookmark, onClose }: ProjectModalProps) {
  const trpc = useTRPC()
  const t = STR[lang]
  const ref = useRef<HTMLDivElement>(null)

  const { data: project, isLoading } = useQuery(
    trpc.project.byId.queryOptions({ id: projectId })
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const breakdown = project
    ? calculateRepoScore({
        stars: project.stars,
        forks: project.forks,
        openIssues: project.openIssues,
        pushedAt: project.pushedAt ?? undefined,
        topics: project.topics,
      })
    : null

  const sparkData = breakdown
    ? Array.from({ length: 12 }, (_, i) => {
        const progress = i / 11
        return Math.max(1, Math.round(breakdown.total * progress + Math.sin(i * 2.1) * 4))
      })
    : []

  const formatNum = (n: number) => n >= 1000 ? (n / 1000).toFixed(1) + 'k' : String(n)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 panel-in">
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />

      <div
        ref={ref}
        className="relative w-full max-w-[560px] max-h-[90vh] overflow-y-auto no-scrollbar rounded-2xl border border-line bg-ink-900"
        style={{ boxShadow: '0 30px 80px -20px rgba(0,0,0,.7)' }}
      >
        {/* header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 pt-4 pb-3 border-b border-line bg-ink-900/95 backdrop-blur-md">
          <div className="flex items-center gap-2 min-w-0">
            {project && (
              <Dot color={LANG_DOT[project.language ?? ''] ?? '#888'} />
            )}
            <span className="text-[13px] text-fg-dim font-mono truncate">
              {project?.fullName ?? '…'}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {project && (
              <Bookmark on={isBookmarked} onClick={onBookmark} />
            )}
            <button
              onClick={onClose}
              className="spring w-8 h-8 rounded-md border border-line bg-ink-850 text-fg-dim hover:text-fg flex items-center justify-center"
            >
              {Icons.close({ width: 14, height: 14 })}
            </button>
          </div>
        </div>

        {isLoading && (
          <div className="px-5 py-12 flex items-center justify-center">
            <div className="w-5 h-5 border border-line-strong border-t-fg rounded-full animate-spin" />
          </div>
        )}

        {project && (
          <div className="px-5 py-5 flex flex-col gap-6">
            {/* title */}
            <div>
              <h2 className="text-[22px] font-semibold tracking-tight">{project.repo}</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[12px] px-2 py-0.5 rounded-md border border-line bg-ink-850 text-fg-dim">
                  {project.language ?? 'Unknown'}
                </span>
                {project.category && (
                  <span className="text-[12px] px-2 py-0.5 rounded-md border border-line bg-ink-850 text-fg-dim">
                    {project.category}
                  </span>
                )}
              </div>
            </div>

            {/* description */}
            {project.description && (
              <p className="text-[13.5px] leading-relaxed text-fg-dim">{project.description}</p>
            )}

            {/* AI summary */}
            {project.aiSummary && (
              <div className="rounded-xl border border-line bg-ink-850 p-4">
                <div className="flex items-center gap-2 mb-2">
                  {Icons.bolt({ width: 12, height: 12, className: 'text-fg-dim' })}
                  <span className="text-[10.5px] uppercase tracking-[0.13em] text-fg-faint">AI Summary</span>
                </div>
                <p className="text-[13px] leading-relaxed text-fg-dim">{project.aiSummary}</p>
              </div>
            )}

            {/* stats row */}
            <div className="grid grid-cols-4 gap-3">
              {[
                { icon: '★', label: t.stars, value: formatNum(project.stars) },
                { icon: '⎇', label: 'Forks', value: formatNum(project.forks) },
                { icon: '👁', label: 'Watch', value: formatNum(project.watchers) },
                { icon: '⚠', label: 'Issues', value: formatNum(project.openIssues) },
              ].map((s) => (
                <div key={s.label} className="rounded-lg border border-line bg-ink-850 p-3 text-center">
                  <div className="text-[16px] font-semibold text-fg">{s.value}</div>
                  <div className="text-[10px] text-fg-faint mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>

            {/* score section */}
            {breakdown && (
              <div>
                <div className="text-[10.5px] uppercase tracking-[0.12em] text-fg-faint mb-3">
                  {t.pulse}
                </div>
                <div className="flex items-end gap-5 mb-4">
                  <PulseScore score={breakdown.total} />
                  <Spark points={sparkData} />
                </div>
                <div className="flex flex-col gap-2.5">
                  <ScoreBar label="Stars"    value={breakdown.stars}      max={40} />
                  <ScoreBar label="Forks"    value={breakdown.forks}      max={25} />
                  <ScoreBar label="Recency"  value={breakdown.recency}    max={20} color="#6e6e6e" />
                  <ScoreBar label="Engage"   value={breakdown.engagement} max={10} color="#4e4e4e" />
                  <ScoreBar label="Topics"   value={breakdown.community}  max={5}  color="#3e3e3e" />
                </div>
              </div>
            )}

            {/* topics */}
            {project.topics.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {project.topics.map((topic) => (
                  <span
                    key={topic}
                    className="text-[11px] px-2 py-0.5 rounded-md border border-line bg-ink-850 text-fg-faint"
                    style={{ fontFamily: 'var(--font-jetbrains), ui-monospace, monospace' }}
                  >
                    {topic}
                  </span>
                ))}
              </div>
            )}

            {/* actions */}
            <div className="flex gap-3 pt-1 border-t border-line">
              <a
                href={`https://github.com/${project.fullName}`}
                target="_blank"
                rel="noopener noreferrer"
                className="spring flex-1 h-9 rounded-md bg-fg text-ink-950 text-[13px] font-medium flex items-center justify-center gap-2 hover:bg-white"
              >
                {Icons.github({ width: 14, height: 14 })}
                View on GitHub
                {Icons.arrow({ width: 12, height: 12 })}
              </a>
              {project.homepage && (
                <a
                  href={project.homepage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="spring h-9 px-4 rounded-md border border-line bg-ink-850 hover:bg-[#141414] text-[13px] text-fg flex items-center gap-1.5"
                >
                  {Icons.globe({ width: 13, height: 13 })}
                  Website
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
