import { syncGitHub } from '@/lib/github'
import { enrichProjectsWithAI } from '@/lib/gemini'
import { prisma } from '@/lib/db'

export const maxDuration = 60

export async function GET(request: Request) {
  const auth = request.headers.get('authorization')
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const result = await syncGitHub()

    const topProjects = await prisma.project.findMany({
      where: { statsScore: { gte: 60 }, aiSummary: null },
      orderBy: { statsScore: 'desc' },
      take: 20,
      select: { id: true },
    })

    if (topProjects.length > 0) {
      await enrichProjectsWithAI(topProjects.map((p) => p.id))
    }

    return Response.json({
      ok: true,
      synced: result.synced,
      errors: result.errors,
      aiEnriched: topProjects.length,
      timestamp: new Date().toISOString(),
    })
  } catch (err) {
    console.error('[cron/sync]', err)
    return Response.json({ ok: false, error: String(err) }, { status: 500 })
  }
}
