import { z } from "zod";
import { router, publicProcedure, protectedProcedure } from "../init";
import { prisma } from "@/lib/db";

const rangeFilter = z.enum(["today", "week", "month"]).optional();
const filterBy = z.enum(["all", "rising", "new", "starred"]).optional();

export const projectRouter = router({
  list: publicProcedure
    .input(
      z.object({
        language: z.string().optional(),
        category: z.string().optional(),
        range: rangeFilter,
        filter: filterBy,
        limit: z.number().min(1).max(100).default(20),
        cursor: z.string().optional(),
      })
    )
    .query(async ({ input }) => {
      const rangeDays: Record<string, number> = { today: 1, week: 7, month: 30 };
      const rangeMs = input.range ? (rangeDays[input.range] ?? 0) : 0;
      const rangeDate = rangeMs
        ? new Date(Date.now() - rangeMs * 86_400_000)
        : undefined;

      const where = {
        ...(input.language && { language: input.language }),
        ...(input.category && { category: input.category }),
        ...(rangeDate && { pushedAt: { gte: rangeDate } }),
        ...(input.filter === "new" && {
          createdAt: { gte: new Date(Date.now() - 30 * 86_400_000) },
        }),
      };

      const orderBy =
        input.filter === "starred"
          ? { stars: "desc" as const }
          : input.filter === "rising"
          ? { updatedAt: "desc" as const }
          : { statsScore: "desc" as const };

      const projects = await prisma.project.findMany({
        take: input.limit + 1,
        cursor: input.cursor ? { id: input.cursor } : undefined,
        where,
        orderBy,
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

  search: publicProcedure
    .input(z.object({ q: z.string().min(1), limit: z.number().default(8) }))
    .query(async ({ input }) => {
      return prisma.project.findMany({
        where: {
          OR: [
            { fullName: { contains: input.q, mode: "insensitive" } },
            { description: { contains: input.q, mode: "insensitive" } },
            { language: { contains: input.q, mode: "insensitive" } },
            { category: { contains: input.q, mode: "insensitive" } },
          ],
        },
        orderBy: { statsScore: "desc" },
        take: input.limit,
      });
    }),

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
