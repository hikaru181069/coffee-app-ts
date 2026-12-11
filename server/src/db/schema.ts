import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";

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
