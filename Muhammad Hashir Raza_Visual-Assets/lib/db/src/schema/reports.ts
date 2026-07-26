import { pgTable, text, serial, integer, timestamp, doublePrecision } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";
import { categoriesTable } from "./categories";

export const reportsTable = pgTable("waste_reports", {
  id: serial("id").primaryKey(),
  reportNumber: text("report_number").notNull().unique(),
  userId: integer("user_id").references(() => usersTable.id, { onDelete: "set null" }),
  categoryId: integer("category_id").references(() => categoriesTable.id),
  title: text("title").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url"),
  address: text("address").notNull(),
  city: text("city").notNull(),
  area: text("area").notNull(),
  latitude: doublePrecision("latitude"),
  longitude: doublePrecision("longitude"),
  status: text("status").notNull().default("pending"), // pending | under_review | assigned | in_progress | resolved | rejected
  assignedStaffId: integer("assigned_staff_id").references(() => usersTable.id, { onDelete: "set null" }),
  adminNotes: text("admin_notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
  resolvedAt: timestamp("resolved_at", { withTimezone: true }),
});

export const reportUpdatesTable = pgTable("report_updates", {
  id: serial("id").primaryKey(),
  reportId: integer("report_id").notNull().references(() => reportsTable.id, { onDelete: "cascade" }),
  status: text("status").notNull(),
  note: text("note"),
  updatedById: integer("updated_by_id").references(() => usersTable.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertReportSchema = createInsertSchema(reportsTable).omit({
  id: true,
  reportNumber: true,
  createdAt: true,
  updatedAt: true,
  resolvedAt: true,
});
export type InsertReport = z.infer<typeof insertReportSchema>;
export type Report = typeof reportsTable.$inferSelect;

export const insertReportUpdateSchema = createInsertSchema(reportUpdatesTable).omit({ id: true, createdAt: true });
export type InsertReportUpdate = z.infer<typeof insertReportUpdateSchema>;
export type ReportUpdate = typeof reportUpdatesTable.$inferSelect;
