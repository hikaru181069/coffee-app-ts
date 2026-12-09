import { Hono } from "hono";
import type { Context } from "hono";
import { findAllOptions } from "./repository.ts";

export const optionsRoutes = new Hono();

async function getOptions(context: Context): Promise<Response> {
  const options = await findAllOptions();
  return context.json(options);
}

optionsRoutes.get("/", getOptions);
