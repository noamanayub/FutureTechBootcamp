import { Router, type IRouter } from "express";
import { db, reportsTable, usersTable, recyclingCentersTable } from "@workspace/db";
import { eq, sql, and, gte, lte } from "drizzle-orm";
import { requireAuth, requireRole } from "../middlewares/auth";

const router: IRouter = Router();

router.get("/analytics/summary", requireAuth, requireRole("admin"), async (_req, res): Promise<void> => {
  const [totalUsers] = await db.select({ count: sql<number>`count(*)` }).from(usersTable).where(eq(usersTable.status, "active"));
  const [totalReports] = await db.select({ count: sql<number>`count(*)` }).from(reportsTable);
  const [pendingReports] = await db.select({ count: sql<number>`count(*)` }).from(reportsTable).where(eq(reportsTable.status, "pending"));
  const [underReviewReports] = await db.select({ count: sql<number>`count(*)` }).from(reportsTable).where(eq(reportsTable.status, "under_review"));
  const [assignedReports] = await db.select({ count: sql<number>`count(*)` }).from(reportsTable).where(eq(reportsTable.status, "assigned"));
  const [inProgressReports] = await db.select({ count: sql<number>`count(*)` }).from(reportsTable).where(eq(reportsTable.status, "in_progress"));
  const [resolvedReports] = await db.select({ count: sql<number>`count(*)` }).from(reportsTable).where(eq(reportsTable.status, "resolved"));
  const [rejectedReports] = await db.select({ count: sql<number>`count(*)` }).from(reportsTable).where(eq(reportsTable.status, "rejected"));
  const [activeStaff] = await db.select({ count: sql<number>`count(*)` }).from(usersTable).where(and(eq(usersTable.role, "staff"), eq(usersTable.status, "active")));
  const [centers] = await db.select({ count: sql<number>`count(*)` }).from(recyclingCentersTable).where(eq(recyclingCentersTable.isActive, true));

  const total = Number(totalReports?.count ?? 0);
  const resolved = Number(resolvedReports?.count ?? 0);
  const resolutionRate = total > 0 ? Math.round((resolved / total) * 100 * 10) / 10 : 0;

  // Average resolution hours
  const avgResultRaw = await db.execute(sql`
    SELECT AVG(EXTRACT(EPOCH FROM (resolved_at - created_at)) / 3600) as avg_hours
    FROM waste_reports
    WHERE status = 'resolved' AND resolved_at IS NOT NULL
  `);
  const avgRows = Array.from(avgResultRaw as unknown as any[]);
  const avgHours = parseFloat((avgRows[0] as any)?.avg_hours ?? "0") || 0;

  res.json({
    totalUsers: Number(totalUsers?.count ?? 0),
    totalReports: total,
    pendingReports: Number(pendingReports?.count ?? 0),
    underReviewReports: Number(underReviewReports?.count ?? 0),
    assignedReports: Number(assignedReports?.count ?? 0),
    inProgressReports: Number(inProgressReports?.count ?? 0),
    resolvedReports: resolved,
    rejectedReports: Number(rejectedReports?.count ?? 0),
    activeStaff: Number(activeStaff?.count ?? 0),
    recyclingCenters: Number(centers?.count ?? 0),
    resolutionRate,
    avgResolutionHours: Math.round(avgHours * 10) / 10,
  });
});

router.get("/analytics/reports-by-month", requireAuth, requireRole("admin"), async (req, res): Promise<void> => {
  const year = parseInt(req.query["year"] as string || String(new Date().getFullYear()), 10);

  const rawRows = await db.execute(sql`
    SELECT
      TO_CHAR(created_at, 'Mon') as month,
      EXTRACT(MONTH FROM created_at)::int as month_num,
      EXTRACT(YEAR FROM created_at)::int as year,
      COUNT(*) as count,
      SUM(CASE WHEN status = 'resolved' THEN 1 ELSE 0 END) as resolved
    FROM waste_reports
    WHERE EXTRACT(YEAR FROM created_at) = ${year}
    GROUP BY month_num, month, year
    ORDER BY month_num
  `);

  const rows = Array.from(rawRows as unknown as any[]);
  res.json(rows.map(r => ({
    month: r.month,
    year: Number(r.year),
    count: Number(r.count),
    resolved: Number(r.resolved),
  })));
});

router.get("/analytics/reports-by-category", requireAuth, requireRole("admin"), async (_req, res): Promise<void> => {
  const rawCat = await db.execute(sql`
    SELECT wc.name as category, COUNT(wr.id) as count
    FROM waste_reports wr
    LEFT JOIN waste_categories wc ON wr.category_id = wc.id
    GROUP BY wc.name
    ORDER BY count DESC
  `);
  const catRows = Array.from(rawCat as unknown as any[]);
  res.json(catRows.map(r => ({ category: r.category ?? "Unknown", count: Number(r.count) })));
});

router.get("/analytics/reports-by-area", requireAuth, requireRole("admin"), async (_req, res): Promise<void> => {
  const rawArea = await db.execute(sql`
    SELECT area, city, COUNT(*) as count
    FROM waste_reports
    GROUP BY area, city
    ORDER BY count DESC
    LIMIT 10
  `);
  const areaRows = Array.from(rawArea as unknown as any[]);
  res.json(areaRows.map(r => ({ area: r.area, city: r.city, count: Number(r.count) })));
});

export default router;
