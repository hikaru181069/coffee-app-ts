import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  date,
  real,
  primaryKey,
} from "drizzle-orm/pg-core";
import { timeStamp } from "node:console";

export const origins = pgTable("origins", {
  //pgTable("origins",{}) originsという名前の表を作る。
  id: serial().primaryKey(),
  name: text().notNull().unique(),
  nameEn: text().notNull().unique(),
});

export const varieties = pgTable("varieties", {
  id: serial().primaryKey(),
  name: text().notNull().unique(),
  nameEn: text().notNull().unique(),
});

export const processes = pgTable("processes", {
  id: serial().primaryKey(),
  name: text().notNull().unique(),
  nameEn: text().notNull().unique(),
});

export const roastLevels = pgTable("roast_levels", {
  id: serial().primaryKey(),
  name: text().notNull().unique(),
  nameEn: text().notNull().unique(),
  sortOrder: integer().notNull().unique(),
});

export const flavors = pgTable("flavors", {
  id: serial().primaryKey(),
  name: text().notNull().unique(),
  nameEn: text().notNull().unique(),
  category: text().notNull(),
  categoryEn: text().notNull(),
});

export const users = pgTable("users", {
  id: serial().primaryKey(),
  email: text().notNull().unique(),
  passwordHash: text().notNull(),
  name: text().notNull(),
  isDemo: boolean().notNull().default(false),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});

export const sessions = pgTable("sessions", {
  id: text().primaryKey(),
  userId: integer()
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expireAt: timestamp({ withTimezone: true }).notNull(),
});

export const records = pgTable("records", {
  id: serial().primaryKey(),
  userId: integer()
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  name: text().notNull(),
  drankOn: date().notNull(),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  originId: integer().references(() => origins.id),
  processId: integer().references(() => processes.id),
  roastLevelId: integer().references(() => roastLevels.id),
  place: text().notNull(),
  rating: integer(),
  notes: text(),
  cafeName: text(),
  roasterName: text(),
  farmName: text(),
  coffeeGrams: real(),
  waterMl: integer(),
  brewSeconds: integer(),
});

export const recordVarieties = pgTable(
  "record_varieties",
  {
    recordId: integer()
      .notNull()
      .references(() => records.id, {
        onDelete: "cascade",
      }),
    varietyId: integer()
      .notNull()
      .references(() => varieties.id),
  },
  (t) => [primaryKey({ columns: [t.recordId, t.varietyId] })],
);

export const recordFlavors = pgTable(
  "record_flavors",
  {
    recordId: integer()
      .notNull()
      .references(() => records.id, {
        onDelete: "cascade", //cascadeは、親と子を連鎖して消す
      }),
    flavorId: integer()
      .notNull()
      .references(() => flavors.id),
  },
  (t) => [primaryKey({ columns: [t.recordId, t.flavorId] })],
);
