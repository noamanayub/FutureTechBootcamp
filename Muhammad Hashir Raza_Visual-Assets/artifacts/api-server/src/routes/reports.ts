import { Router, type IRouter } from "express";
import { db, reportsTable, reportUpdatesTable, usersTable, categoriesTable, notificationsTable } from "@workspace/db";
import { eq, ilike, and, desc, sql, or } from "drizzle-orm";
import { requireAuth, optionalAuth, requireRole, type AuthRequest } from "../middlewares/auth";
import { CreateReportBody, UpdateReportBody } from "@workspace/api-zod";
import { createNotification, getStatusLabel } from "../lib/notifications";

const router: IRouter = Router();

function generateReportNumber(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(Math.random() * 90000) + 10000;
  return `WW-${year}-${rand}`;
}

async function formatReport(report: typeof reportsTable.$inferSelect) {
  const [category] = report.categoryId
    ? await db.select({ name: categoriesTable.name }).from(categoriesTable).where(eq(categoriesTable.id, report.categoryId))
    : [null];
  const [assignedUser] = report.assignedStaffId
    ? await db.select({ name: usersTable.name }).from(usersTable).where(eq(usersTable.id, report.assignedStaffId))
    : [null];
  const [submitter] = report.userId
    ? await db.select({ name: usersTable.name }).from(usersTable).where(eq(usersTable.id, report.userId))
    : [null];

  return {
    id: report.id,
    reportNumber: report.reportNumber,
    userId: report.userId,
    userName: submitter?.name ?? null,
    categoryId: report.categoryId,
    categoryName: category?.name ?? null,
    title: report.title,
    description: report.description,
    imageUrl: report.imageUrl,
    address: report.address,
    city: report.city,
    area: report.area,
    latitude: report.latitude,
    longitude: report.longitude,
    status: report.status,
    assignedStaffId: report.assignedStaffId,
    assignedStaffName: assignedUser?.name ?? null,
    adminNotes: report.adminNotes,
    createdAt: report.createdAt.toISOString(),
    updatedAt: report.updatedAt.toISOString(),
    resolvedAt: report.resolvedAt ? report.resolvedAt.toISOString() : null,
  };
}

// GET /reports — list (admin/staff sees all, user sees own)
router.get("/reports", requireAuth, async (req: AuthRequest, res): Promise<void> => {
  const page = Math.max(1, parseInt(req.query["page"] as string || "1", 10));
  const limit = Math.min(100, Math.max(1, parseInt(req.query["limit"] as string || "20", 10)));
  const offset = (page - 1) * limit;
  const status = req.query["status"] as string | undefined;
  const category = req.query["category"] as string | undefined;
  const city = req.query["city"] as string | undefined;
  const area = req.query["area"] as string | undefined;
  const search = req.query["search"] as string | undefined;

  const conditions = [];
  if (req.userRole === "user") conditions.push(eq(reportsTable.userId, req.userId!));
  if (status) conditions.push(eq(reportsTable.status, status));
  if (city) conditions.push(ilike(reportsTable.city, `%${city}%`));
  if (area) conditions.push(ilike(reportsTable.area, `%${area}%`));
  if (search) conditions.push(or(ilike(reportsTable.title, `%${search}%`), ilike(reportsTable.reportNumber, `%${search}%`)));

  let reportsQuery = db.select().from(reportsTable);
  let countQuery = db.select({ count: sql<number>`count(*)` }).from(reportsTable);

  if (category) {
    const [cat] = await db.select({ id: categoriesTable.id }).from(categoriesTable).where(ilike(categoriesTable.name, `%${category}%`));
    if (cat) conditions.push(eq(reportsTable.categoryId, cat.id));
  }

  const where = conditions.length > 0 ? and(...conditions) : undefined;
  const [countResult] = await countQuery.where(where);
  const total = Number(countResult?.count ?? 0);
  const reports = await reportsQuery.where(where).orderBy(desc(reportsTable.createdAt)).limit(limit).offset(offset);
  const formatted = await Promise.all(reports.map(formatReport));

  res.json({ data: formatted, total, page, limit });
});

// GET /reports/my — current user's reports
router.get("/reports/my", requireAuth, async (req: AuthRequest, res): Promise<void> => {
  const page = Math.max(1, parseInt(req.query["page"] as string || "1", 10));
  const limit = Math.min(100, Math.max(1, parseInt(req.query["limit"] as string || "20", 10)));
  const offset = (page - 1) * limit;
  const status = req.query["status"] as string | undefined;

  const conditions = [eq(reportsTable.userId, req.userId!)];
  if (status) conditions.push(eq(reportsTable.status, status));
  const where = and(...conditions);

  const [countResult] = await db.select({ count: sql<number>`count(*)` }).from(reportsTable).where(where);
  const total = Number(countResult?.count ?? 0);
  const reports = await db.select().from(reportsTable).where(where).orderBy(desc(reportsTable.createdAt)).limit(limit).offset(offset);
  const formatted = await Promise.all(reports.map(formatReport));

  res.json({ data: formatted, total, page, limit });
});

// GET /reports/track — track by reportNumber + email
router.get("/reports/track", async (req, res): Promise<void> => {
  const { reportNumber, email } = req.query as { reportNumber?: string; email?: string };
  if (!reportNumber || !email) {
    res.status(400).json({ error: "reportNumber and email are required" }); return;
  }

  const [report] = await db.select().from(reportsTable).where(eq(reportsTable.reportNumber, reportNumber));
  if (!report) { res.status(404).json({ error: "Report not found" }); return; }

  if (report.userId) {
    const [user] = await db.select({ email: usersTable.email }).from(usersTable).where(eq(usersTable.id, report.userId));
    if (!user || user.email.toLowerCase() !== email.toLowerCase()) {
      res.status(404).json({ error: "Report not found" }); return;
    }
  }

  const timeline = await db.select().from(reportUpdatesTable).where(eq(reportUpdatesTable.reportId, report.id)).orderBy(reportUpdatesTable.createdAt);
  const timelineWithNames = await Promise.all(timeline.map(async (t) => {
    const [updater] = t.updatedById
      ? await db.select({ name: usersTable.name }).from(usersTable).where(eq(usersTable.id, t.updatedById))
      : [null];
    return {
      id: t.id,
      reportId: t.reportId,
      status: t.status,
      note: t.note,
      updatedByName: updater?.name ?? null,
      createdAt: t.createdAt.toISOString(),
    };
  }));

  res.json({ report: await formatReport(report), timeline: timelineWithNames });
});

// GET /reports/:id
router.get("/reports/:id", optionalAuth, async (req: AuthRequest, res): Promise<void> => {
  const raw = Array.isArray(req.params["id"]) ? req.params["id"][0] : req.params["id"];
  const id = parseInt(raw!, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid ID" }); return; }

  const [report] = await db.select().from(reportsTable).where(eq(reportsTable.id, id));
  if (!report) { res.status(404).json({ error: "Report not found" }); return; }

  const timeline = await db.select().from(reportUpdatesTable).where(eq(reportUpdatesTable.reportId, id)).orderBy(reportUpdatesTable.createdAt);
  const timelineWithNames = await Promise.all(timeline.map(async (t) => {
    const [updater] = t.updatedById
      ? await db.select({ name: usersTable.name }).from(usersTable).where(eq(usersTable.id, t.updatedById))
      : [null];
    return {
      id: t.id,
      reportId: t.reportId,
      status: t.status,
      note: t.note,
      updatedByName: updater?.name ?? null,
      createdAt: t.createdAt.toISOString(),
    };
  }));

  res.json({ report: await formatReport(report), timeline: timelineWithNames });
});

// POST /reports — create report
router.post("/reports", requireAuth, async (req: AuthRequest, res): Promise<void> => {
  const parsed = CreateReportBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }

  const reportNumber = generateReportNumber();
  const [report] = await db.insert(reportsTable).values({
    reportNumber,
    userId: req.userId,
    categoryId: parsed.data.categoryId,
    title: parsed.data.title,
    description: parsed.data.description,
    imageUrl: parsed.data.imageUrl ?? null,
    address: parsed.data.address,
    city: parsed.data.city,
    area: parsed.data.area,
    latitude: parsed.data.latitude ?? null,
    longitude: parsed.data.longitude ?? null,
    status: "pending",
  }).returning();

  if (!report) { res.status(500).json({ error: "Failed to create report" }); return; }

  // Insert initial timeline entry
  await db.insert(reportUpdatesTable).values({
    reportId: report.id,
    status: "pending",
    note: "Report submitted successfully",
    updatedById: req.userId,
  });

  // Update user stats
  await db.execute(sql`UPDATE users SET total_reports = total_reports + 1 WHERE id = ${req.userId}`);

  // Notify the user
  await createNotification({
    userId: req.userId!,
    title: "Report Submitted",
    message: `Your report ${reportNumber} has been submitted and is under review.`,
    type: "success",
    reportId: report.id,
  });

  res.status(201).json(await formatReport(report));
});

// PATCH /reports/:id — update report (admin/staff)
router.patch("/reports/:id", requireAuth, async (req: AuthRequest, res): Promise<void> => {
  const raw = Array.isArray(req.params["id"]) ? req.params["id"][0] : req.params["id"];
  const id = parseInt(raw!, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid ID" }); return; }

  const parsed = UpdateReportBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }

  const [existing] = await db.select().from(reportsTable).where(eq(reportsTable.id, id));
  if (!existing) { res.status(404).json({ error: "Report not found" }); return; }

  // Only admin/staff can update status/assign
  if (!["admin", "staff"].includes(req.userRole ?? "")) {
    res.status(403).json({ error: "Forbidden" }); return;
  }

  const update: Partial<typeof reportsTable.$inferInsert> = {};
  if (parsed.data.status) update.status = parsed.data.status;
  if (parsed.data.assignedStaffId !== undefined) update.assignedStaffId = parsed.data.assignedStaffId;
  if (parsed.data.adminNotes !== undefined) update.adminNotes = parsed.data.adminNotes;
  if (parsed.data.status === "resolved") update.resolvedAt = new Date();

  const [report] = await db.update(reportsTable).set(update).where(eq(reportsTable.id, id)).returning();
  if (!report) { res.status(404).json({ error: "Report not found" }); return; }

  // Add timeline entry
  if (parsed.data.status && parsed.data.status !== existing.status) {
    await db.insert(reportUpdatesTable).values({
      reportId: id,
      status: parsed.data.status,
      note: parsed.data.note ?? null,
      updatedById: req.userId,
    });

    // Notify report owner
    if (existing.userId) {
      await createNotification({
        userId: existing.userId,
        title: `Report Status Updated`,
        message: `Your report ${existing.reportNumber} status has been updated to "${getStatusLabel(parsed.data.status)}".`,
        type: parsed.data.status === "resolved" ? "success" : "info",
        reportId: id,
      });

      // Update resolved count if resolved
      if (parsed.data.status === "resolved") {
        await db.execute(sql`UPDATE users SET resolved_reports = resolved_reports + 1 WHERE id = ${existing.userId}`);
      }
    }
  }

  res.json(await formatReport(report));
});

// DELETE /reports/:id — admin only
router.delete("/reports/:id", requireAuth, requireRole("admin"), async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params["id"]) ? req.params["id"][0] : req.params["id"];
  const id = parseInt(raw!, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid ID" }); return; }

  await db.delete(reportsTable).where(eq(reportsTable.id, id));
  res.sendStatus(204);
});

export default router;
