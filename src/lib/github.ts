import { calculateRepoScore } from './scoring'
import { prisma } from './db'

interface GitHubRepo {
  id: number
  full_name: string
  name: string
  owner: { login: string }
  description: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  watchers_count: number
  open_issues_count: number
  topics: string[]
  homepage: string | null
  pushed_at: string
  created_at: string
}

interface GitHubSearchResponse {
  items: GitHubRepo[]
  total_count: number
}

function inferCategory(lang: string | null, topics: string[]): string {
  const t = topics.join(' ').toLowerCase()
  if (t.includes('ai') || t.includes('llm') || t.includes('ml') || t.includes('machine-learning')) return 'AI'
  if (t.includes('database') || t.includes('storage') || t.includes('db')) return 'Databases'
  if (t.includes('devtool') || t.includes('cli') || t.includes('toolchain')) return 'Dev tools'
  switch (lang) {
    case 'Rust': case 'C': case 'C++': case 'Zig': return 'Systems'
    case 'TypeScript': case 'JavaScript': return 'Web'
    case 'Python': return 'Data'
    case 'Go': return 'Cloud'
    case 'Elixir': case 'Erlang': return 'Distributed'
    default: return 'Other'
  }
}

async function fetchRepos(query: string): Promise<GitHubRepo[]> {
  const token = process.env.GITHUB_TOKEN
  const headers: HeadersInit = {
    Accept: 'application/vnd.github.v3+json',
    'User-Agent': 'pulse-oss-radar',
  }
  if (token) headers.Authorization = `Bearer ${token}`

  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=30`
  const res = await fetch(url, { headers, next: { revalidate: 0 } })

  if (!res.ok) {
    console.error(`GitHub API error ${res.status} for query: ${query}`)
    return []
  }

  const data: GitHubSearchResponse = await res.json()
  return data.items ?? []
}

async function upsertRepo(r: GitHubRepo): Promise<void> {
  const score = calculateRepoScore({
    stars: r.stargazers_count,
    forks: r.forks_count,
    watchers: r.watchers_count,
    openIssues: r.open_issues_count,
    pushedAt: r.pushed_at,
    createdAt: r.created_at,
    topics: r.topics,
  })

  await prisma.project.upsert({
    where: { fullName: r.full_name },
    create: {
      owner: r.owner.login,
      repo: r.name,
      fullName: r.full_name,
      description: r.description,
      language: r.language,
      stars: r.stargazers_count,
      forks: r.forks_count,
      watchers: r.watchers_count,
      openIssues: r.open_issues_count,
      topics: r.topics,
      homepage: r.homepage,
      pushedAt: new Date(r.pushed_at),
      statsScore: score.total,
      category: inferCategory(r.language, r.topics),
    },
    update: {
      description: r.description,
      language: r.language,
      stars: r.stargazers_count,
      forks: r.forks_count,
      watchers: r.watchers_count,
      openIssues: r.open_issues_count,
      topics: r.topics,
      homepage: r.homepage,
      pushedAt: new Date(r.pushed_at),
      statsScore: score.total,
      category: inferCategory(r.language, r.topics),
    },
  })
}

export async function syncGitHub(): Promise<{ synced: number; errors: number }> {
  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
  const since = thirtyDaysAgo.toISOString().split('T')[0]

  const queries = [
    `stars:>500 pushed:>${since} language:Rust`,
    `stars:>500 pushed:>${since} language:TypeScript`,
    `stars:>500 pushed:>${since} language:Go`,
    `stars:>500 pushed:>${since} language:Python`,
    `stars:>200 pushed:>${since} language:Zig`,
    `stars:>200 pushed:>${since} language:Elixir`,
    `stars:>1000 pushed:>${since} topic:ai`,
    `stars:>1000 pushed:>${since} topic:database`,
  ]

  let synced = 0
  let errors = 0

  for (const q of queries) {
    try {
      const repos = await fetchRepos(q)
      for (const repo of repos) {
        try {
          await upsertRepo(repo)
          synced++
        } catch {
          errors++
        }
      }
      // Respect rate limit: 30 requests/min without token, 5000/hr with token
      await new Promise((r) => setTimeout(r, 500))
    } catch {
      errors++
    }
  }

  return { synced, errors }
}
