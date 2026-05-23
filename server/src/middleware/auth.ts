import { createMiddleware } from "hono/factory";
import type { AppEnv } from "@/env";

export const requireClientSecret = createMiddleware<AppEnv>(async (c, next) => {
  const header = c.req.header("Authorization");
  const expected = `Bearer ${c.env.CLIENT_SHARED_SECRET}`;

  if (!header || header !== expected) {
    return c.json({ error: "unauthorized" }, 401);
  }

  await next();
});
