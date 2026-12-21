import { and, desc, eq, type SQL } from "drizzle-orm";
import { db } from "../db/index.ts";
import { records, recordVarieties, recordFlavors } from "../db/schema.ts";

type RecordRow = typeof records.$inferSelect;

type RecordWithTags = RecordRow & {
  varietyIds: number[];
  flavorIds: number[];
};

type RecordFilters = {
  limit?: number;
  originId?: number;
  varietyId?: number;
  processId?: number;
  roastLevelId?: number;
  flavorId?: number;
};

// ログイン中の人の記録を、絞り込みに合うものだけ、新しい順に取り出す。
export async function findRecords(
  userId: number,
  filters: RecordFilters,
): Promise<RecordWithTags[]> {
  const conditions: SQL[] = [eq(records.userId, userId)];
  if (filters.originId !== undefined) {
    conditions.push(eq(records.originId, filters.originId));
  }
  if (filters.processId !== undefined) {
    conditions.push(eq(records.processId, filters.processId));
  }
  if (filters.roastLevelId !== undefined) {
    conditions.push(eq(records.roastLevelId, filters.roastLevelId));
  }
  const rows = await db
    .select()
    .from(records)
    .where(and(...conditions))
    .orderBy(desc(records.drankOn), desc(records.createdAt));
  const list: RecordWithTags[] = [];
  for (const row of rows) {
    const record = await attachTags(row);
    list.push(record);
  }
  return list;
}

// 記録を 1 件消す。持ち主も合っているときだけ。消せたら true。
export async function deleteRecord(
  userId: number,
  id: number,
): Promise<boolean> {
  const rows = await db
    .delete(records)
    .where(and(eq(records.id, id), eq(records.userId, userId)))
    .returning();
  return rows.length > 0;
}

// 記録に結びついた品種の番号を、全部取り出す。
async function findVarietyIds(recordId: number): Promise<number[]> {
  const rows = await db
    .select({ varietyId: recordVarieties.varietyId })
    .from(recordVarieties)
    .where(eq(recordVarieties.recordId, recordId));
  const ids: number[] = [];
  for (const row of rows) {
    ids.push(row.varietyId);
  }
  return ids;
}

// 記録に結びついた風味の番号を、全部取り出す。
async function findFlavorIds(recordId: number): Promise<number[]> {
  const rows = await db
    .select({ flavorId: recordFlavors.flavorId })
    .from(recordFlavors)
    .where(eq(recordFlavors.recordId, recordId));
  const ids: number[] = [];
  for (const row of rows) {
    ids.push(row.flavorId);
  }
  return ids;
}

// 記録 1 件に、品種と風味の番号のリストをくっつける。
async function attachTags(record: RecordRow): Promise<RecordWithTags> {
  const varietyIds = await findVarietyIds(record.id);
  const flavorIds = await findFlavorIds(record.id);
  return { ...record, varietyIds: varietyIds, flavorIds: flavorIds };
}

// 記録を 1 件取り出す。持ち主も合っているときだけ。なければ undefined。
export async function findRecordById(
  userId: number,
  id: number,
): Promise<RecordWithTags | undefined> {
  const rows = await db
    .select()
    .from(records)
    .where(and(eq(records.id, id), eq(records.userId, userId)));
  const row = rows[0];
  if (row === undefined) {
    return undefined;
  }
  return await attachTags(row);
}
