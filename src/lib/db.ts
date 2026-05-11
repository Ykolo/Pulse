import { PrismaClient } from "@prisma/client";

const g = globalThis as unknown as { prisma?: PrismaClient };

function getClient(): PrismaClient {
  if (!g.prisma) {
    g.prisma = new PrismaClient();
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.log("[db] PrismaClient instantiated");
    }
  }
  return g.prisma;
}

// Lazy proxy — PrismaClient only instantiates on first actual use (not at module load)
export const prisma = new Proxy({} as PrismaClient, {
  get(_, prop: string | symbol) {
    const client = getClient();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const val = (client as unknown as Record<string | symbol, unknown>)[prop];
    return typeof val === "function" ? (val as Function).bind(client) : val;
  },
});
