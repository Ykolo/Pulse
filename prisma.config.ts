import { config } from "dotenv";
import { defineConfig } from "prisma/config";

// Load .env.local first (dev), then .env as fallback so the CLI finds DATABASE_URL
config({ path: ".env.local" });
config({ path: ".env" });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env.DATABASE_URL!,
  },
});
