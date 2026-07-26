import { Router, type IRouter } from "express";
import { eq, and } from "drizzle-orm";
import { db, registrationsTable, eventsTable, usersTable } from "@workspace/db";
import { requireAuth, requireRole } from "../lib/auth";
import { randomBytes } from "crypto";

const router: IRouter = Router();

function generateRegistrationCode(): string {
  return "EVT-" + randomBytes(4).toString("hex").toUpperCase();
}

// POST /registrations
router.post("/registrations", requireAuth, async (req, res): Promise<void> => {
  const user = (req as any).user;
  const { eventId } = req.body;
  if (!eventId) { res.status(400).json({ error: "eventId is required" }); return; }

  const [event] = await db.select().from(eventsTable).where(eq(eventsTable.id, parseInt(eventId, 10)));
  if (!event) { res.status(404).json({ error: "Event not found" }); return; }
  if (event.status !== "published") { res.status(400).json({ error: "Event is not published" }); return; }
  if (event.availableSeats <= 0) { res.status(400).json({ error: "No seats available" }); return; }

  const [existing] = await db.select().from(registrationsTable)
    .where(and(
      eq(registrationsTable.eventId, event.id),
      eq(registrationsTable.userId, user.id),
      eq(registrationsTable.status, "active"),
    ));
  if (existing) { res.status(400).json({ error: "Already registered for this event" }); return; }

  const registrationCode = generateRegistrationCode();
  const [reg] = await db.insert(registrationsTable).values({
    eventId: event.id,
    userId: user.id,
    registrationCode,
    status: "active",
  }).returning();

  await db.update(eventsTable)
    .set({ availableSeats: event.availableSeats - 1 })
    .where(eq(eventsTable.id, event.id));

  res.status(201).json(reg);
});

// GET /registrations (admin)
router.get("/registrations", requireAuth, requireRole("admin"), async (_req, res): Promise<void> => {
  const rows = await db
    .select({
      reg: registrationsTable,
      userName: usersTable.fullName,
      userEmail: usersTable.email,
      eventTitle: eventsTable.title,
      eventDate: eventsTable.date,
      eventVenue: eventsTable.venue,
      eventLocation: eventsTable.location,
      eventImageUrl: eventsTable.imageUrl,
    })
    .from(registrationsTable)
    .leftJoin(usersTable, eq(registrationsTable.userId, usersTable.id))
    .leftJoin(eventsTable, eq(registrationsTable.eventId, eventsTable.id))
    .orderBy(registrationsTable.createdAt);

  res.json(rows.map(r => ({
    ...r.reg,
    userName: r.userName ?? null,
    userEmail: r.userEmail ?? null,
    eventTitle: r.eventTitle ?? null,
    eventDate: r.eventDate ?? null,
    eventVenue: r.eventVenue ?? null,
    eventLocation: r.eventLocation ?? null,
    eventImageUrl: r.eventImageUrl ?? null,
  })));
});

// GET /registrations/my
router.get("/registrations/my", requireAuth, async (req, res): Promise<void> => {
  const user = (req as any).user;
  const rows = await db
    .select({
      reg: registrationsTable,
      eventTitle: eventsTable.title,
      eventDate: eventsTable.date,
      eventVenue: eventsTable.venue,
      eventLocation: eventsTable.location,
      eventImageUrl: eventsTable.imageUrl,
    })
    .from(registrationsTable)
    .leftJoin(eventsTable, eq(registrationsTable.eventId, eventsTable.id))
    .where(eq(registrationsTable.userId, user.id))
    .orderBy(registrationsTable.createdAt);

  res.json(rows.map(r => ({
    ...r.reg,
    userName: user.fullName,
    userEmail: user.email,
    eventTitle: r.eventTitle ?? null,
    eventDate: r.eventDate ?? null,
    eventVenue: r.eventVenue ?? null,
    eventLocation: r.eventLocation ?? null,
    eventImageUrl: r.eventImageUrl ?? null,
  })));
});

// PATCH /registrations/:id/cancel
router.patch("/registrations/:id/cancel", requireAuth, async (req, res): Promise<void> => {
  const user = (req as any).user;
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }

  const [reg] = await db.select().from(registrationsTable).where(eq(registrationsTable.id, id));
  if (!reg) { res.status(404).json({ error: "Registration not found" }); return; }
  if (reg.userId !== user.id && user.role !== "admin") {
    res.status(403).json({ error: "Forbidden" }); return;
  }
  if (reg.status === "cancelled") { res.status(400).json({ error: "Already cancelled" }); return; }

  const [updated] = await db.update(registrationsTable).set({ status: "cancelled" }).where(eq(registrationsTable.id, id)).returning();

  // Restore seat
  const [event] = await db.select().from(eventsTable).where(eq(eventsTable.id, reg.eventId));
  if (event) {
    await db.update(eventsTable).set({ availableSeats: event.availableSeats + 1 }).where(eq(eventsTable.id, event.id));
  }

  res.json(updated);
});

export default router;
