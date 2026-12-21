import { randomBytes } from "node:crypto";
// 入館証の合言葉（ランダムな文字）を作る。
export function createSessionId(): string {
  return randomBytes(32).toString("base64url");
}
