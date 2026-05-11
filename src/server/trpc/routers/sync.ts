import { router, publicProcedure } from '../init'
import { syncGitHub } from '@/lib/github'
import { enrichProjectsWithAI } from '@/lib/gemini'
import { prisma } from '@/lib/db'

export const syncRouter = router({
  run: publicProcedure.mutation(async () => {
    const result = await syncGitHub()

    // Enrich top new/updated projects with AI summaries
    const topProjects = await prisma.project.findMany({
      where: { statsScore: { gte: 60 }, aiSummary: null },
      orderBy: { statsScore: 'desc' },
      take: 20,
      select: { id: true },
    })

    if (topProjects.length > 0) {
      await enrichProjectsWithAI(topProjects.map((p) => p.id))
    }

    return { ...result, aiEnriched: topProjects.length }
  }),
})
