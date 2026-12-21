// 会員名簿（users の表）を扱うファイル。どの関数も「たまに」使う。
// - findUserByEmail：ログインするとき、登録するとき（同じメールがないか確かめる）
// - createUser：会員登録したとき、お試しボタンを押したとき
// - findUserById：パスワードを変えるときなど
// - updateUser：名前やパスワードを変えたとき
// - deleteUser：退会したとき
// - deleteOldDemoUsers：古いお試しの人をまとめて消すとき
// 画面を開くたびに使うものはない。それは sessions.ts の findSessionWithUser。
import { and, eq, lt } from "drizzle-orm";
import { db } from "../db/index.ts";
import { users } from "../db/schema.ts";

export type User = {
  id: number;
  email: string;
  passwordHash: string;
  name: string;
  isDemo: boolean;
  createdAt: Date;
};

// ログインボタンを押したとき（1回だけ）に使う。
// 会員名簿を見て、このメールの人が登録されているか確かめる（入口で会員証を確かめる係）。
// ログインしたあと画面を開くたびに使うのは、sessions.ts の findSessionWithUser。
export async function findUserByEmail(
  email: string,
): Promise<User | undefined> {
  const rows = await db.select().from(users).where(eq(users.email, email));
  return rows[0];
}

// 会員名簿に、新しい会員を 1 人登録する。
export async function createUser(data: {
  email: string;
  passwordHash: string;
  name: string;
  isDemo?: boolean;
}): Promise<User> {
  const rows = await db.insert(users).values(data).returning();
  return rows[0];
}

// 番号から、会員を 1 人探す。
export async function findUserById(id: number): Promise<User | undefined> {
  const rows = await db.select().from(users).where(eq(users.id, id));
  return rows[0];
}

// 会員の名前やパスワードを書き換える。
export async function updateUser(
  id: number,
  data: { name?: string; passwordHash?: string },
): Promise<User> {
  const rows = await db
    .update(users)
    .set(data)
    .where(eq(users.id, id))
    .returning();
  return rows[0];
}

// 会員を 1 人、名簿から消す。
export async function deleteUser(id: number): Promise<void> {
  await db.delete(users).where(eq(users.id, id));
}

// 指定した日時より古い、お試しの会員をまとめて消す。
export async function deleteOldDemoUsers(before: Date): Promise<void> {
  await db
    .delete(users)
    .where(and(eq(users.isDemo, true), lt(users.createdAt, before)));
}
