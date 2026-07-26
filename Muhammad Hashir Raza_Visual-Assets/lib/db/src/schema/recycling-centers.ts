import { pgTable, text, serial, boolean, doublePrecision } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const recyclingCentersTable = pgTable("recycling_centers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  address: text("address").notNull(),
  city: text("city").notNull(),
  area: text("area"),
  acceptedMaterials: text("accepted_materials").notNull().default(""),
  openingHours: text("opening_hours"),
  phone: text("phone"),
  email: text("email"),
  latitude: doublePrecision("latitude"),
  longitude: doublePrecision("longitude"),
  isActive: boolean("is_active").notNull().default(true),
});

export const insertRecyclingCenterSchema = createInsertSchema(recyclingCentersTable).omit({ id: true });
export type InsertRecyclingCenter = z.infer<typeof insertRecyclingCenterSchema>;
export type RecyclingCenter = typeof recyclingCentersTable.$inferSelect;
