import { Router, type IRouter } from "express";
import { db, reportsTable, usersTable, recyclingCentersTable } from "@workspace/db";
import { eq, sql, desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/community/stats", async (_req, res): Promise<void> => {
  const [totalReports] = await db.select({ count: sql<number>`count(*)` }).from(reportsTable);
  const [resolvedReports] = await db.select({ count: sql<number>`count(*)` }).from(reportsTable).where(eq(reportsTable.status, "resolved"));
  const [totalUsers] = await db.select({ count: sql<number>`count(*)` }).from(usersTable).where(eq(usersTable.status, "active"));
  const [centers] = await db.select({ count: sql<number>`count(*)` }).from(recyclingCentersTable).where(eq(recyclingCentersTable.isActive, true));

  const topAreasRaw = await db.execute(sql`
    SELECT area, city, COUNT(*) as count FROM waste_reports GROUP BY area, city ORDER BY count DESC LIMIT 5
  `);
  const topAreas = Array.from(topAreasRaw as unknown as any[]);

  res.json({
    totalReports: Number(totalReports?.count ?? 0),
    resolvedReports: Number(resolvedReports?.count ?? 0),
    totalUsers: Number(totalUsers?.count ?? 0),
    recyclingCenters: Number(centers?.count ?? 0),
    wasteCollectedKg: Number(resolvedReports?.count ?? 0) * 12.5,
    topAreas: topAreas.map(r => ({ area: r.area, city: r.city, count: Number(r.count) })),
  });
});

router.get("/community/leaderboard", async (req, res): Promise<void> => {
  const limit = Math.min(50, Math.max(1, parseInt(req.query["limit"] as string || "10", 10)));

  const rowsRaw = await db.execute(sql`
    SELECT
      ROW_NUMBER() OVER (ORDER BY total_reports DESC, resolved_reports DESC) as rank,
      id as user_id,
      name,
      city,
      total_reports,
      resolved_reports,
      (total_reports * 10 + resolved_reports * 25) as points
    FROM users
    WHERE status = 'active' AND role = 'user' AND total_reports > 0
    ORDER BY points DESC
    LIMIT ${limit}
  `);
  const rows = Array.from(rowsRaw as unknown as any[]);

  res.json(rows.map(r => ({
    rank: Number(r.rank),
    userId: Number(r.user_id),
    name: r.name,
    city: r.city,
    totalReports: Number(r.total_reports),
    resolvedReports: Number(r.resolved_reports),
    points: Number(r.points),
  })));
});

router.get("/community/recent-reports", async (req, res): Promise<void> => {
  const limit = Math.min(20, Math.max(1, parseInt(req.query["limit"] as string || "6", 10)));

  const recentRaw = await db.execute(sql`
    SELECT wr.id, wr.report_number, wc.name as category_name, wr.title, wr.city, wr.area, wr.status, wr.image_url, wr.created_at
    FROM waste_reports wr
    LEFT JOIN waste_categories wc ON wr.category_id = wc.id
    WHERE wr.status IN ('resolved', 'in_progress', 'assigned')
    ORDER BY wr.created_at DESC
    LIMIT ${limit}
  `);
  const rows = Array.from(recentRaw as unknown as any[]);

  res.json(rows.map(r => ({
    id: Number(r.id),
    reportNumber: r.report_number,
    categoryName: r.category_name ?? "General",
    title: r.title,
    city: r.city,
    area: r.area,
    status: r.status,
    imageUrl: r.image_url,
    createdAt: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at),
  })));
});

router.get("/community/public-stats", async (_req, res): Promise<void> => {
  const [totalReports] = await db.select({ count: sql<number>`count(*)` }).from(reportsTable);
  const [resolvedReports] = await db.select({ count: sql<number>`count(*)` }).from(reportsTable).where(eq(reportsTable.status, "resolved"));
  const [centers] = await db.select({ count: sql<number>`count(*)` }).from(recyclingCentersTable).where(eq(recyclingCentersTable.isActive, true));
  const [activeMembers] = await db.select({ count: sql<number>`count(*)` }).from(usersTable).where(eq(usersTable.status, "active"));

  res.json({
    totalReports: Number(totalReports?.count ?? 0),
    resolvedReports: Number(resolvedReports?.count ?? 0),
    recyclingCenters: Number(centers?.count ?? 0),
    activeCommunityMembers: Number(activeMembers?.count ?? 0),
  });
});

export default router;
