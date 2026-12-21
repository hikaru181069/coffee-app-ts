import { asc } from "drizzle-orm";
import { db } from "../db/index.ts";
import {
  origins,
  varieties,
  processes,
  roastLevels,
  flavors,
} from "../db/schema.ts";

// 産地・品種・精製方法・焙煎度・風味の選択肢を、全部取り出す。
export async function findAllOptions(): Promise<{
  origins: { id: number; name: string; nameEn: string }[];
  varieties: { id: number; name: string; nameEn: string }[];
  processes: { id: number; name: string; nameEn: string }[];
  roastLevels: {
    id: number;
    name: string;
    nameEn: string;
    sortOrder: number;
  }[];
  flavors: {
    id: number;
    name: string;
    nameEn: string;
    category: string;
    categoryEn: string;
  }[];
}> {
  const originRows = await db.select().from(origins).orderBy(asc(origins.id));
  const varietyRows = await db
    .select()
    .from(varieties)
    .orderBy(asc(varieties.id));
  const processRows = await db
    .select()
    .from(processes)
    .orderBy(asc(processes.id));
  const roastLevelRows = await db
    .select()
    .from(roastLevels)
    .orderBy(asc(roastLevels.sortOrder));
  const flavorRows = await db.select().from(flavors).orderBy(asc(flavors.id));
  return {
    origins: originRows,
    varieties: varietyRows,
    processes: processRows,
    roastLevels: roastLevelRows,
    flavors: flavorRows,
  }; //左のoriginsは返す時の名前。表のoriginsとは別
}
