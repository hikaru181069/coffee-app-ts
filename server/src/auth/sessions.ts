// 入館証（sessions の表）を扱うファイル。findSessionWithUser は「いつも」使う。
// - createSession：ログインしたとき（1回）
// - findSessionWithUser：ログインしたあと、画面を開くたび（何回も）
// - deleteSession：ログアウトしたとき（1回）
// - deleteSessionsByUserId：パスワードを変えたときなど（たまに）
import { db } from "../db/index.ts";
import { sessions, users } from "../db/schema.ts";
import { eq } from "drizzle-orm";
import type { User } from "./users.ts";

// Session Userは、それぞれ一人分のデータ
type Session = {
  id: string;
  userId: number;
  expireAt: Date;
};

// 入館証（ログインの印）を 1 枚発行する。
export async function createSession(data: Session): Promise<Session> {
  const rows = await db.insert(sessions).values(data).returning();
  return rows[0]; //rowsには、今作ったsession1つだけが入っている。リストから取り出すためにrows[0]にしている。createSessionは新しくsessionを作る時にしか動作しない。
}

// ログインしたあと、画面を開くたびに使う。
// 入館証を見て、この合言葉が使えるか、だれのものか確かめる（中で入館証を確かめる係）。
// ログインボタンを押したときに使うのは、users.ts の findUserByEmail。
export async function findSessionWithUser(id: string): Promise<
  | {
      session: Session;
      user: User;
    }
  | undefined
> {
  const rows = await db
    .select({ session: sessions, user: users })
    .from(sessions)
    .innerJoin(users, eq(sessions.userId, users.id))
    .where(eq(sessions.id, id));
  return rows[0];
}

// 入館証を 1 枚消す（ログアウト）。
export async function deleteSession(id: string): Promise<void> {
  await db.delete(sessions).where(eq(sessions.id, id));
}

// ある会員の入館証を、全部消す。
export async function deleteSessionsByUserId(userId: number): Promise<void> {
  await db.delete(sessions).where(eq(sessions.userId, userId));
}
