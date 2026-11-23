import { z } from "zod";

const id = z.number().int().positive(); // 選択肢の番号（1以上の整数）

// URL の値は文字で届くので、z.coerce で数に変えてから確かめる。上限は DB の integer の最大値
const urlId = z.coerce.number().int().positive().max(2147483647);

export const recordIdSchema = z.object({
  id: urlId,
});

export const recordQuerySchema = z.object({
  limit: urlId.optional(),
  origin: urlId.optional(),
  variety: urlId.optional(),
  process: urlId.optional(),
  roast: urlId.optional(),
  flavor: urlId.optional(),
});

export const recordInputSchema = z.object({
  name: z.string().trim().min(1),
  drankOn: z.iso.date(),
  place: z.enum(["home", "cafe"]),
  rating: z.number().int().min(1).max(10).nullish(),
  notes: z.string().nullish(),
  cafeName: z.string().nullish(),
  roasterName: z.string().nullish(),
  originId: id.nullish(),
  farmName: z.string().nullish(),
  processId: id.nullish(),
  roastLevelId: id.nullish(),
  coffeeGrams: z.number().positive().nullish(),
  waterMl: z.number().int().positive().nullish(),
  brewSeconds: z.number().int().positive().nullish(),
  varietyIds: z.array(id),
  flavorIds: z.array(id),
});

export const recordUpdateSchema = recordInputSchema.partial();

export type RecordInput = z.infer<typeof recordInputSchema>;
