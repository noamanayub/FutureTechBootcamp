import { Router, type IRouter } from "express";
import { eq, sql, count } from "drizzle-orm";
import { db, usersTable, eventsTable, registrationsTable, categoriesTable } from "@workspace/db";
import { requireAuth, requireRole } from "../lib/auth";

const router: IRouter = Router();

// GET /admin/stats
router.get("/admin/stats", requireAuth, requireRole("admin"), async (_req, res): Promise<void> => {
  const [usersCount] = await db.select({ count: count() }).from(usersTable);
  const [organizersCount] = await db.select({ count: count() }).from(usersTable).where(eq(usersTable.role, "organizer"));
  const [eventsCount] = await db.select({ count: count() }).from(eventsTable);
  const [regsCount] = await db.select({ count: count() }).from(registrationsTable).where(eq(registrationsTable.status, "active"));

  res.json({
    totalUsers: Number(usersCount.count),
    totalOrganizers: Number(organizersCount.count),
    totalEvents: Number(eventsCount.count),
    totalRegistrations: Number(regsCount.count),
  });
});

// GET /admin/stats/monthly-registrations
router.get("/admin/stats/monthly-registrations", requireAuth, requireRole("admin"), async (_req, res): Promise<void> => {
  const rows = await db.execute(sql`
    SELECT to_char(created_at, 'Mon YYYY') as month,
           to_char(created_at, 'YYYY-MM') as sort_key,
           count(*)::int as count
    FROM registrations
    WHERE status = 'active'
    GROUP BY month, sort_key
    ORDER BY sort_key DESC
    LIMIT 12
  `);
  const data = (rows.rows as any[]).reverse().map((r: any) => ({ month: r.month, count: parseInt(r.count, 10) }));
  res.json(data);
});

// GET /admin/stats/events-by-category
router.get("/admin/stats/events-by-category", requireAuth, requireRole("admin"), async (_req, res): Promise<void> => {
  const rows = await db.execute(sql`
    SELECT coalesce(c.name, 'Uncategorized') as category, count(e.id)::int as count
    FROM events e
    LEFT JOIN categories c ON e.category_id = c.id
    GROUP BY c.name
    ORDER BY count DESC
  `);
  res.json((rows.rows as any[]).map((r: any) => ({ category: r.category, count: parseInt(r.count, 10) })));
});

// GET /admin/stats/user-growth
router.get("/admin/stats/user-growth", requireAuth, requireRole("admin"), async (_req, res): Promise<void> => {
  const rows = await db.execute(sql`
    SELECT to_char(created_at, 'Mon YYYY') as month,
           to_char(created_at, 'YYYY-MM') as sort_key,
           count(*)::int as count
    FROM users
    GROUP BY month, sort_key
    ORDER BY sort_key DESC
    LIMIT 12
  `);
  const data = (rows.rows as any[]).reverse().map((r: any) => ({ month: r.month, count: parseInt(r.count, 10) }));
  res.json(data);
});

// GET /admin/stats/popular-events
router.get("/admin/stats/popular-events", requireAuth, requireRole("admin"), async (_req, res): Promise<void> => {
  const rows = await db.execute(sql`
    SELECT e.id, e.title, e.date, e.location,
           count(r.id) filter (where r.status = 'active')::int as registration_count
    FROM events e
    LEFT JOIN registrations r ON e.id = r.event_id
    GROUP BY e.id
    ORDER BY registration_count DESC
    LIMIT 10
  `);
  res.json((rows.rows as any[]).map((r: any) => ({
    id: r.id,
    title: r.title,
    date: r.date,
    location: r.location,
    registrationCount: parseInt(r.registration_count, 10),
  })));
});

export default router;
