import type { Context } from "hono";
import { z } from "zod";
import type { ValidationTargets } from "hono";
import { zValidator } from "@hono/zod-validator";

z.config(z.locales.ja());

type CheckResult = {
  success: boolean;
  error?: { issues: { path: PropertyKey[]; message: string }[] };
};

// 入力の確かめ結果がだめだったとき、400 と欄ごとのまちがいを返す。合格なら何もしない。
function onInvalid(result: CheckResult, c: Context): Response | undefined {
  if (result.success === true || result.error === undefined) {
    return undefined;
  }

  const fields: Record<string, string> = {};

  for (const issue of result.error.issues) {
    const key = issue.path.join(".");
    if (fields[key] === undefined) {
      fields[key] = issue.message;
    }
  }

  return c.json(
    {
      error: {
        code: "validation_error",
        message: "入力に間違いがあります",
        fields: fields,
      },
    },
    400,
  );
}

// 窓口の前で、届いた入力を zod の決まりで確かめる受付を作る。
export function validate<
  T extends z.ZodType,
  Target extends keyof ValidationTargets,
>(target: Target, schema: T) {
  return zValidator(target, schema, onInvalid);
}
