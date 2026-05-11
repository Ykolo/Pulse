import { z } from "zod";
import { router, publicProcedure, protectedProcedure } from "../init";
import { prisma } from "@/lib/db";

export const projectRouter = router({
  list: publicProcedure
    .input(
      z.object({
        language: z.string().optional(),
        limit: z.number().min(1).max(100).default(20),
        cursor: z.string().optional(),
      })
    )
    .query(async ({ input }) => {
      const projects = await prisma.project.findMany({
        take: input.limit + 1,
        cursor: input.cursor ? { id: input.cursor } : undefined,
        where: input.language ? { language: input.language } : undefined,
        orderBy: { statsScore: "desc" },
      });

      let nextCursor: string | undefined;
      if (projects.length > input.limit) {
        nextCursor = projects.pop()!.id;
      }

      return { projects, nextCursor };
    }),

  byId: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(({ input }) =>
      prisma.project.findUnique({ where: { id: input.id } })
    ),

  bookmark: protectedProcedure
    .input(z.object({ projectId: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const userId = ctx.session.user.id;
      const existing = await prisma.bookmark.findUnique({
        where: { userId_projectId: { userId, projectId: input.projectId } },
      });

      if (existing) {
        await prisma.bookmark.delete({ where: { id: existing.id } });
        return { bookmarked: false };
      }

      await prisma.bookmark.create({ data: { userId, projectId: input.projectId } });
      return { bookmarked: true };
    }),

  myBookmarks: protectedProcedure.query(({ ctx }) =>
    prisma.bookmark.findMany({
      where: { userId: ctx.session.user.id },
      include: { project: true },
      orderBy: { createdAt: "desc" },
    })
  ),
});
