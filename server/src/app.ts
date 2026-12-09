import { Hono } from "hono";
import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { optionsRoutes } from "./options/routes.ts";

export const app = new Hono();

app.route("/api/options", optionsRoutes);

function notFoundHandler(context: Context): Response {
  return context.json(
    { error: { code: "not_found", message: "見つかりません" } },
    404,
  );
}

app.notFound(notFoundHandler);

function errorHandler(error: Error, context: Context): Response {
  if (error instanceof HTTPException && error.status === 400) {
    return context.json(
      {
        error: {
          code: "invalid_json",
          message: "送られたデータの形が正しくありません",
        },
      },
      400,
    );
  }
  console.error(error);
  return context.json(
    {
      error: {
        code: "internal_error",
        message:
          "サーバーでエラーが起きました。時間をおいてもう一度試してください",
      },
    },
    500,
  );
}

app.onError(errorHandler);
