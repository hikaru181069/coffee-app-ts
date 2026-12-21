import { createMiddleware } from "hono/factory";
import { getCookie } from "hono/cookie";
import type { Context, Next } from "hono";
import { getCurrentUser } from "./service.ts";
import type { CurrentUser } from "./service.ts";

type AuthEnv = { Variables: { user: CurrentUser } };

// ログイン中か確かめる。だめなら 401 を返し、よければ会員を渡して窓口に通す。
async function checkLogin(
  c: Context<AuthEnv>,
  next: Next,
): Promise<Response | undefined> {
  const sessionId = getCookie(c, "session");
  if (sessionId === undefined) {
    return c.json(
      { error: { code: "unauthorized", message: "ログインしてください" } },
      401,
    );
  }

  const user = await getCurrentUser(sessionId);
  if (user === null) {
    return c.json(
      {
        error: { code: "unauthorized", message: "ログインしてください" },
      },
      401,
    );
  }

  c.set("user", user);
  await next();
}

export const requireAuth = createMiddleware<AuthEnv>(checkLogin);
