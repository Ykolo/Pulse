export interface RepoStats {
  stars: number;
  forks: number;
  watchers?: number;
  openIssues?: number;
  pushedAt?: string | Date;
  createdAt?: string | Date;
  topics?: string[];
}

export interface ScoreBreakdown {
  total: number;
  stars: number;
  forks: number;
  recency: number;
  engagement: number;
  community: number;
}

/**
 * Maps a raw value onto [0, maxPoints] using a log scale.
 * log1p avoids -∞ at 0 and compresses large ranges.
 */
function logScore(value: number, threshold: number, maxPoints: number): number {
  if (value <= 0) return 0;
  const ratio = Math.log1p(value) / Math.log1p(threshold);
  return Math.min(ratio, 1) * maxPoints;
}

/**
 * Returns a recency score based on days since last push.
 * Active (< 30 days)  → full points
 * Stale (> 730 days)  → 0 points
 */
function recencyScore(pushedAt: string | Date | undefined, maxPoints: number): number {
  if (!pushedAt) return 0;
  const days = (Date.now() - new Date(pushedAt).getTime()) / 86_400_000;
  if (days < 30) return maxPoints;
  if (days > 730) return 0;
  return maxPoints * (1 - (days - 30) / 700);
}

/**
 * Calculates a 0–100 hype score for a GitHub repo using only public metadata.
 * No paid API required — works with the free GitHub REST API response.
 *
 * Weights:
 *   Stars    40 pts  (log scale, saturates at 10 000)
 *   Forks    25 pts  (log scale, saturates at 2 000)
 *   Recency  20 pts  (linear decay from 30 to 730 days since last push)
 *   Engage   10 pts  (open issues as proxy for community interest, log)
 *   Topics    5 pts  (1 pt per topic up to 5)
 */
export function calculateRepoScore(stats: RepoStats): ScoreBreakdown {
  const starsScore    = logScore(stats.stars, 10_000, 40);
  const forksScore    = logScore(stats.forks, 2_000, 25);
  const recency       = recencyScore(stats.pushedAt, 20);
  const engagementScore = logScore(stats.openIssues ?? 0, 500, 10);
  const communityScore  = Math.min((stats.topics?.length ?? 0), 5);

  const total = Math.round(
    starsScore + forksScore + recency + engagementScore + communityScore
  );

  return {
    total: Math.min(Math.max(total, 0), 100),
    stars: Math.round(starsScore),
    forks: Math.round(forksScore),
    recency: Math.round(recency),
    engagement: Math.round(engagementScore),
    community: Math.round(communityScore),
  };
}
