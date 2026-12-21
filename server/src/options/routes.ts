import { Hono } from "hono";
import type { Context } from "hono";
import { findAllOptions } from "./repository.ts";

export const optionsRoutes = new Hono();

// 選択肢の一覧を、画面に返す。
async function getOptions(context: Context): Promise<Response> {
  const options = await findAllOptions();
  return context.json(options);
}

optionsRoutes.get("/", getOptions);
