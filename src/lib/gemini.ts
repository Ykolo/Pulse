const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent'

const SCORE_THRESHOLD = 60

interface ProjectInput {
  fullName: string
  description: string | null
  language: string | null
  stars: number
  topics: string[]
  statsScore: number
}

export async function generateSummary(project: ProjectInput): Promise<string | null> {
  if (project.statsScore < SCORE_THRESHOLD) return null

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) return null

  const prompt = `Summarize this open-source project for a developer in exactly 2 sentences. Be specific and technical. Focus on what makes it interesting.

Project: ${project.fullName}
Language: ${project.language ?? 'Unknown'}
Stars: ${project.stars}
Topics: ${project.topics.join(', ')}
Description: ${project.description ?? 'No description'}

Return only the 2-sentence summary, nothing else.`

  try {
    const res = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 150, temperature: 0.4 },
      }),
    })

    if (!res.ok) return null
    const data = await res.json()
    return data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? null
  } catch {
    return null
  }
}

export async function enrichProjectsWithAI(projectIds: string[]): Promise<void> {
  const { prisma } = await import('./db')

  const projects = await prisma.project.findMany({
    where: {
      id: { in: projectIds },
      statsScore: { gte: SCORE_THRESHOLD },
      aiSummary: null,
    },
    take: 20,
  })

  for (const p of projects) {
    const summary = await generateSummary(p)
    if (summary) {
      await prisma.project.update({
        where: { id: p.id },
        data: { aiSummary: summary },
      })
    }
    await new Promise((r) => setTimeout(r, 200))
  }
}
