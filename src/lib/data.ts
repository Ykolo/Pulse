export type RepoSize = 'lg' | 'md' | 'sm'

export interface Repo {
  id: string
  name: string
  desc: { EN: string; FR: string; ZH?: string }
  lang: string
  score: number
  stars: string
  delta: string
  spark: number[]
  size: RepoSize
}

export const LANG_DOT: Record<string, string> = {
  Rust: '#dea584',
  TypeScript: '#3178c6',
  Go: '#00add8',
  Python: '#3572A5',
  Zig: '#ec915c',
  C: '#555555',
  'C++': '#f34b7d',
  Swift: '#F05138',
  Elixir: '#6e4a7e',
  Kotlin: '#A97BFF',
  Ruby: '#cc342d',
  Lua: '#000080',
}

export const REPOS: Repo[] = [
  { id: 'r1',  name: 'helix-mind/forge',    desc: { EN: 'A modular query engine that compiles SQL to vectorized Rust.', FR: 'Un moteur de requêtes modulaire qui compile SQL en Rust vectorisé.' },        lang: 'Rust',       score: 96, stars: '18.4k', delta: '+612', spark: [12,18,16,22,28,34,41,52,60,72,84,96], size: 'lg' },
  { id: 'r2',  name: 'kestra-io/orbit',     desc: { EN: 'Distributed scheduler for data + AI pipelines, no DAG required.', FR: 'Ordonnanceur distribué pour pipelines data & IA, sans DAG.' },           lang: 'Go',         score: 88, stars: '9.7k',  delta: '+248', spark: [20,22,30,28,36,40,48,55,62,70,78,88], size: 'md' },
  { id: 'r3',  name: 'soren-labs/parable',  desc: { EN: 'Local-first knowledge graph that lives next to your code.', FR: "Graphe de connaissances local qui vit à côté de ton code." },                  lang: 'TypeScript', score: 82, stars: '6.1k',  delta: '+184', spark: [10,14,18,22,28,30,38,42,52,60,70,82], size: 'sm' },
  { id: 'r4',  name: 'lattice-dev/echo',    desc: { EN: 'Realtime collaborative editor primitives in 14kb of Zig.', FR: "Briques d'édition collaborative temps-réel en 14ko de Zig." },                  lang: 'Zig',        score: 79, stars: '4.3k',  delta: '+302', spark: [8,12,16,20,24,30,36,44,52,60,68,79],  size: 'sm' },
  { id: 'r5',  name: 'nimbus-os/atlas',     desc: { EN: 'Kubernetes-native vector database with hybrid search built in.', FR: 'Base vectorielle Kubernetes-native avec recherche hybride intégrée.' },   lang: 'Go',         score: 74, stars: '12.2k', delta: '+91',  spark: [30,32,36,40,44,48,52,58,62,66,70,74],  size: 'md' },
  { id: 'r6',  name: 'monolith-co/quill',   desc: { EN: 'Type-safe form engine with offline replay and server actions.', FR: 'Moteur de formulaires typés avec rejeu hors-ligne et server actions.' },   lang: 'TypeScript', score: 71, stars: '3.8k',  delta: '+156', spark: [8,10,14,18,22,28,34,42,50,58,64,71],  size: 'sm' },
  { id: 'r7',  name: 'oboe-rs/sonata',      desc: { EN: 'Audio DSP toolkit — zero-alloc filters, FFT, and resamplers.', FR: 'Boîte à outils DSP audio — filtres, FFT et resamplers zéro-alloc.' },     lang: 'Rust',       score: 68, stars: '2.1k',  delta: '+88',  spark: [6,10,14,16,22,28,32,40,46,54,62,68],  size: 'sm' },
  { id: 'r8',  name: 'briar-dev/lantern',   desc: { EN: 'A tiny, fully-typed feature flag service that fits in a single binary.', FR: 'Un service de feature flags typé qui tient dans un seul binaire.' }, lang: 'Elixir', score: 64, stars: '1.7k',  delta: '+74',  spark: [4,8,10,14,18,22,28,36,44,52,58,64],  size: 'sm' },
  { id: 'r9',  name: 'palette-xyz/hue',     desc: { EN: 'Design-token compiler with first-class OKLCH and motion tokens.', FR: "Compilateur de tokens design avec OKLCH et tokens d'animation natifs." }, lang: 'TypeScript', score: 61, stars: '5.4k', delta: '+42', spark: [18,20,22,26,30,34,38,44,48,54,58,61], size: 'md' },
  { id: 'r10', name: 'kestra-io/orbit-ui',  desc: { EN: 'The slick web UI for orbit. Now with command palette and live runs.', FR: "L'UI web d'orbit. Avec palette de commandes et exécutions live." }, lang: 'TypeScript', score: 58, stars: '2.9k', delta: '+38', spark: [12,14,18,22,24,30,34,38,44,48,54,58], size: 'sm' },
]

export const SPAN: Record<RepoSize, string> = {
  lg: 'md:col-span-6 lg:col-span-8',
  md: 'md:col-span-3 lg:col-span-4',
  sm: 'md:col-span-3 lg:col-span-4',
}

export const DISCOVER_TRACKS = [
  { label: 'Rust',       count: '128 repos', accent: '#dea584' },
  { label: 'TypeScript', count: '201 repos', accent: '#3178c6' },
  { label: 'Go',         count: '94 repos',  accent: '#00add8' },
  { label: 'Zig',        count: '17 repos',  accent: '#ec915c' },
  { label: 'Elixir',     count: '31 repos',  accent: '#6e4a7e' },
  { label: 'AI infra',   count: '58 repos',  accent: '#ededed' },
  { label: 'Databases',  count: '42 repos',  accent: '#ededed' },
  { label: 'Dev tools',  count: '76 repos',  accent: '#ededed' },
]
