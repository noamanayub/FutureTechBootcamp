import { pgTable, text, serial, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const schedulesTable = pgTable("collection_schedules", {
  id: serial("id").primaryKey(),
  city: text("city").notNull(),
  area: text("area").notNull(),
  wasteType: text("waste_type").notNull(),
  collectionDay: text("collection_day").notNull(),
  collectionTime: text("collection_time").notNull(),
  frequency: text("frequency"),
  notes: text("notes"),
  isActive: boolean("is_active").notNull().default(true),
});

export const insertScheduleSchema = createInsertSchema(schedulesTable).omit({ id: true });
export type InsertSchedule = z.infer<typeof insertScheduleSchema>;
export type Schedule = typeof schedulesTable.$inferSelect;
