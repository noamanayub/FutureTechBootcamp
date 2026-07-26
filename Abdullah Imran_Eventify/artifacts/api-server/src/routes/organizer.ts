import { Router, type IRouter } from "express";
import { eq, sql, count } from "drizzle-orm";
import { db, eventsTable, categoriesTable, usersTable, registrationsTable } from "@workspace/db";
import { requireAuth, requireRole } from "../lib/auth";

const router: IRouter = Router();

// GET /organizer/events
router.get("/organizer/events", requireAuth, requireRole("organizer", "admin"), async (req, res): Promise<void> => {
  const user = (req as any).user;
  const rows = await db
    .select({
      event: eventsTable,
      categoryName: categoriesTable.name,
      organizerName: usersTable.fullName,
      registrationCount: sql<number>`count(${registrationsTable.id}) filter (where ${registrationsTable.status} = 'active')`.as("rc"),
    })
    .from(eventsTable)
    .leftJoin(categoriesTable, eq(eventsTable.categoryId, categoriesTable.id))
    .leftJoin(usersTable, eq(eventsTable.organizerId, usersTable.id))
    .leftJoin(registrationsTable, eq(eventsTable.id, registrationsTable.eventId))
    .where(eq(eventsTable.organizerId, user.id))
    .groupBy(eventsTable.id, categoriesTable.name, usersTable.fullName)
    .orderBy(eventsTable.createdAt);

  res.json(rows.map(r => ({
    ...r.event,
    ticketPrice: Number(r.event.ticketPrice),
    categoryName: r.categoryName ?? null,
    organizerName: r.organizerName ?? null,
    registrationCount: Number(r.registrationCount),
  })));
});

// GET /organizer/stats
router.get("/organizer/stats", requireAuth, requireRole("organizer", "admin"), async (req, res): Promise<void> => {
  const user = (req as any).user;

  const [totalEventsRow] = await db.select({ count: count() }).from(eventsTable).where(eq(eventsTable.organizerId, user.id));
  const [publishedRow] = await db.select({ count: count() }).from(eventsTable).where(eq(eventsTable.organizerId, user.id));
  
  const statsRows = await db.execute(sql`
    SELECT
      count(distinct e.id) filter (where e.status = 'published')::int as published_events,
      count(distinct e.id) filter (where e.status = 'draft')::int as draft_events,
      count(r.id) filter (where r.status = 'active')::int as total_registrations
    FROM events e
    LEFT JOIN registrations r ON e.id = r.event_id
    WHERE e.organizer_id = ${user.id}
  `);

  const stats = (statsRows.rows as any[])[0] ?? {};
  res.json({
    totalEvents: Number(totalEventsRow.count),
    publishedEvents: parseInt(stats.published_events ?? 0, 10),
    draftEvents: parseInt(stats.draft_events ?? 0, 10),
    totalRegistrations: parseInt(stats.total_registrations ?? 0, 10),
  });
});

export default router;
