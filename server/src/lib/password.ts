import { hash, verify } from "@node-rs/argon2";

// パスワードを、元に戻せない文字に変える（保存用）。
export async function hashPassword(password: string): Promise<string> {
  return hash(password);
}

// 入力されたパスワードが、保存してある文字と合っているか確かめる。
export async function verifyPassword(
  passwordHash: string,
  password: string,
): Promise<boolean> {
  return verify(passwordHash, password);
}
