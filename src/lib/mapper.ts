import type { Repo, RepoSize } from './data'

// Subset of Project fields needed for UI — works with both Prisma and tRPC-serialized types
export interface ProjectLike {
  id: string
  fullName: string
  description: string | null
  language: string | null
  stars: number
  statsScore: number
}

function formatStars(n: number): string {
  if (n >= 1000) return (n / 1000).toFixed(1) + 'k'
  return String(n)
}

function generateSpark(score: number): number[] {
  return Array.from({ length: 12 }, (_, i) => {
    const progress = i / 11
    const base = score * progress
    const wave = Math.sin(i * 2.1 + score * 0.05) * 4
    return Math.max(1, Math.round(base + wave))
  })
}

function getSize(stars: number): RepoSize {
  if (stars >= 10_000) return 'lg'
  if (stars >= 3_000) return 'md'
  return 'sm'
}

export function projectToRepo(p: ProjectLike): Repo {
  return {
    id: p.id,
    name: p.fullName,
    desc: {
      EN: p.description ?? 'No description available.',
      FR: p.description ?? 'Aucune description disponible.',
    },
    lang: p.language ?? 'Unknown',
    score: p.statsScore,
    stars: formatStars(p.stars),
    delta: '+0',
    spark: generateSpark(p.statsScore),
    size: getSize(p.stars),
  }
}
