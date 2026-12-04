import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";
import { authRoutes } from "./auth/routes.ts";
import { optionsRoutes } from "./options/routes.ts";
import { recordsRoutes } from "./records/routes.ts";
import { serveStatic } from "@hono/node-server/serve-static";

export const app = new Hono();

app.get("/api/health", (c) => {
  return c.json({ ok: true });
});

app.route("/api/auth", authRoutes);
app.route("/api/options", optionsRoutes);
app.route("/api/records", recordsRoutes);

app.all("/api/*", (c) => c.notFound());

app.use("*", serveStatic({ root: "../client/dist" }));

app.get("*", serveStatic({ path: "../client/dist/index.html" }));

app.notFound((c) => {
  return c.json(
    { error: { code: "not_found", message: "見つかりません" } },
    404,
  );
});

app.onError((err, c) => {
  if (err instanceof HTTPException && err.status === 400) {
    return c.json(
      {
        error: {
          code: "invalid_json",
          message: "送られてきたデータの形が正しくありません",
        },
      },
      400,
    );
  }
  console.error(err);
  return c.json(
    {
      error: {
        code: "internal_error",
        message:
          "サーバーでエラーが起きました。時間をおいてもう一度試してください",
      },
    },
    500,
  );
});
