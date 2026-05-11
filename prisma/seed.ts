import { PrismaClient } from '@prisma/client'
import { PrismaNeonHttp } from '@prisma/adapter-neon'
import { calculateRepoScore } from '../src/lib/scoring'

const url = process.env.DATABASE_URL
if (!url) throw new Error('DATABASE_URL is not set')

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const prisma = new PrismaClient({ adapter: new PrismaNeonHttp(url, undefined as any) })

function getCategory(lang: string, topics: string[]): string {
  const t = topics.join(' ').toLowerCase()
  if (t.includes('ai') || t.includes('llm') || t.includes('ml') || t.includes('neural')) return 'AI'
  if (t.includes('database') || t.includes('storage') || t.includes('db') || t.includes('query')) return 'Databases'
  if (t.includes('devtool') || t.includes('cli') || t.includes('toolchain') || t.includes('compiler')) return 'Dev tools'
  switch (lang) {
    case 'Rust': case 'C': case 'C++': case 'Zig': return 'Systems'
    case 'TypeScript': case 'JavaScript': return 'Web'
    case 'Python': return 'Data'
    case 'Go': return 'Cloud'
    case 'Elixir': case 'Erlang': return 'Distributed'
    default: return 'Other'
  }
}

const seeds = [
  {
    owner: 'helix-mind', repo: 'forge',
    desc: 'A modular query engine that compiles SQL to vectorized Rust.',
    lang: 'Rust', stars: 18400, forks: 1840, watchers: 920, openIssues: 48,
    topics: ['query-engine', 'rust', 'database', 'sql', 'compiler'],
    pushedDaysAgo: 3, createdDaysAgo: 730,
  },
  {
    owner: 'kestra-io', repo: 'orbit',
    desc: 'Distributed scheduler for data + AI pipelines, no DAG required.',
    lang: 'Go', stars: 9700, forks: 970, watchers: 485, openIssues: 32,
    topics: ['scheduler', 'data-pipeline', 'ai', 'orchestration', 'distributed'],
    pushedDaysAgo: 1, createdDaysAgo: 540,
  },
  {
    owner: 'soren-labs', repo: 'parable',
    desc: 'Local-first knowledge graph that lives next to your code.',
    lang: 'TypeScript', stars: 6100, forks: 380, watchers: 290, openIssues: 21,
    topics: ['knowledge-graph', 'local-first', 'devtool', 'typescript'],
    pushedDaysAgo: 5, createdDaysAgo: 365,
  },
  {
    owner: 'lattice-dev', repo: 'echo',
    desc: 'Realtime collaborative editor primitives in 14kb of Zig.',
    lang: 'Zig', stars: 4300, forks: 290, watchers: 200, openIssues: 17,
    topics: ['collaborative', 'editor', 'zig', 'realtime', 'crdt'],
    pushedDaysAgo: 2, createdDaysAgo: 280,
  },
  {
    owner: 'nimbus-os', repo: 'atlas',
    desc: 'Kubernetes-native vector database with hybrid search built in.',
    lang: 'Go', stars: 12200, forks: 1100, watchers: 600, openIssues: 55,
    topics: ['vector-database', 'kubernetes', 'database', 'search', 'ai'],
    pushedDaysAgo: 7, createdDaysAgo: 480,
  },
  {
    owner: 'monolith-co', repo: 'quill',
    desc: 'Type-safe form engine with offline replay and server actions.',
    lang: 'TypeScript', stars: 3800, forks: 230, watchers: 180, openIssues: 14,
    topics: ['forms', 'typescript', 'offline', 'react', 'server-actions'],
    pushedDaysAgo: 4, createdDaysAgo: 220,
  },
  {
    owner: 'oboe-rs', repo: 'sonata',
    desc: 'Audio DSP toolkit — zero-alloc filters, FFT, and resamplers.',
    lang: 'Rust', stars: 2100, forks: 140, watchers: 90, openIssues: 9,
    topics: ['audio', 'dsp', 'rust', 'fft', 'signal-processing'],
    pushedDaysAgo: 6, createdDaysAgo: 400,
  },
  {
    owner: 'briar-dev', repo: 'lantern',
    desc: 'A tiny, fully-typed feature flag service that fits in a single binary.',
    lang: 'Elixir', stars: 1700, forks: 95, watchers: 70, openIssues: 7,
    topics: ['feature-flags', 'elixir', 'devtool', 'configuration'],
    pushedDaysAgo: 8, createdDaysAgo: 310,
  },
  {
    owner: 'palette-xyz', repo: 'hue',
    desc: 'Design-token compiler with first-class OKLCH and motion tokens.',
    lang: 'TypeScript', stars: 5400, forks: 320, watchers: 240, openIssues: 19,
    topics: ['design-tokens', 'css', 'oklch', 'typescript', 'devtool'],
    pushedDaysAgo: 2, createdDaysAgo: 190,
  },
  {
    owner: 'kestra-io', repo: 'orbit-ui',
    desc: 'The slick web UI for orbit. Now with command palette and live runs.',
    lang: 'TypeScript', stars: 2900, forks: 190, watchers: 130, openIssues: 12,
    topics: ['dashboard', 'typescript', 'react', 'data-pipeline', 'ui'],
    pushedDaysAgo: 1, createdDaysAgo: 260,
  },
]

async function main() {
  console.log('Seeding projects…')

  for (const s of seeds) {
    const pushedAt = new Date(Date.now() - s.pushedDaysAgo * 86_400_000)
    const createdAt = new Date(Date.now() - s.createdDaysAgo * 86_400_000)
    const fullName = `${s.owner}/${s.repo}`

    const score = calculateRepoScore({
      stars: s.stars,
      forks: s.forks,
      watchers: s.watchers,
      openIssues: s.openIssues,
      pushedAt,
      topics: s.topics,
    })

    const data = {
      owner: s.owner,
      repo: s.repo,
      fullName,
      description: s.desc,
      language: s.lang,
      stars: s.stars,
      forks: s.forks,
      watchers: s.watchers,
      openIssues: s.openIssues,
      topics: s.topics,
      pushedAt,
      statsScore: score.total,
      category: getCategory(s.lang, s.topics),
    }

    await prisma.project.upsert({
      where: { fullName },
      create: { ...data, createdAt },
      update: data,
    })

    console.log(`  ✓ ${fullName.padEnd(26)} score=${score.total}`)
  }

  const count = await prisma.project.count()
  console.log(`\nDone — ${count} projects in Neon.`)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
