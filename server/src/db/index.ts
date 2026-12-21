import pg from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "./schema.ts";

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

// データベースとのつなぎが切れたとき、ログに残す。
function poolError(error: Error): void {
  console.error("DBとのつなぎが切れました", error);
}

pool.on("error", poolError);
//.on 〜が起きたら（）を実行

export const db = drizzle({
  client: pool,
  schema, //schema: schema と同じ。同じものは省略できる。
  casing: "snake_case",
});
