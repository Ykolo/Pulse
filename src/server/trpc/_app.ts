import { router } from "./init";
import { projectRouter } from "./routers/project";
import { syncRouter } from "./routers/sync";

export const appRouter = router({
  project: projectRouter,
  sync: syncRouter,
});

export type AppRouter = typeof appRouter;
