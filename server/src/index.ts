import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { requireClientSecret } from "@/middleware/auth";
import interview from "@/routes/interview";
import transcribe from "@/routes/transcribe";
import type { AppEnv } from "@/env";

const app = new Hono<AppEnv>();

app.use("*", logger());
app.use(
  "*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "OPTIONS"],
    maxAge: 86400,
  }),
);

app.get("/", (c) => c.json({ ok: true, service: "sparked-api" }));
app.get("/health", (c) => c.json({ ok: true, ts: Date.now() }));

const v1 = new Hono<AppEnv>();
v1.use("*", requireClientSecret);
v1.route("/interview", interview);
v1.route("/transcribe", transcribe);

app.route("/v1", v1);

app.onError((err, c) => {
  console.error("unhandled", err);
  return c.json({ error: "internal_error" }, 500);
});

app.notFound((c) => c.json({ error: "not_found" }, 404));

export default app;
