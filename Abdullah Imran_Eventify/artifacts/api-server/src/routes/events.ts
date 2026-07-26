import { Router, type IRouter } from "express";
import { eq, and, ilike, sql, desc, asc } from "drizzle-orm";
import { db, eventsTable, categoriesTable, usersTable, registrationsTable } from "@workspace/db";
import { requireAuth, requireRole, optionalAuth } from "../lib/auth";

const router: IRouter = Router();

// GET /events - list with filters
router.get("/events", optionalAuth, async (req, res): Promise<void> => {
  const { search, category, location, date, sortBy, page = "1", limit = "12" } = req.query as Record<string, string>;
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 12));
  const offset = (pageNum - 1) * limitNum;

  const conditions: any[] = [eq(eventsTable.status, "published")];
  if (search) conditions.push(ilike(eventsTable.title, `%${search}%`));
  if (location) conditions.push(ilike(eventsTable.location, `%${location}%`));
  if (date) conditions.push(eq(eventsTable.date, date));

  let categoryCondition: any = null;
  if (category) {
    const [cat] = await db.select().from(categoriesTable).where(ilike(categoriesTable.slug, category));
    if (cat) categoryCondition = eq(eventsTable.categoryId, cat.id);
    else conditions.push(sql`false`);
  }
  if (categoryCondition) conditions.push(categoryCondition);

  const whereClause = and(...conditions);

  const rows = await db
    .select({
      event: eventsTable,
      categoryName: categoriesTable.name,
      organizerName: usersTable.fullName,
      registrationCount: sql<number>`count(${registrationsTable.id}) filter (where ${registrationsTable.status} = 'active')`.as("registration_count"),
    })
    .from(eventsTable)
    .leftJoin(categoriesTable, eq(eventsTable.categoryId, categoriesTable.id))
    .leftJoin(usersTable, eq(eventsTable.organizerId, usersTable.id))
    .leftJoin(registrationsTable, eq(eventsTable.id, registrationsTable.eventId))
    .where(whereClause)
    .groupBy(eventsTable.id, categoriesTable.name, usersTable.fullName);

  // Sort
  let sorted = [...rows];
  if (sortBy === "price_asc") sorted.sort((a, b) => Number(a.event.ticketPrice) - Number(b.event.ticketPrice));
  else if (sortBy === "price_desc") sorted.sort((a, b) => Number(b.event.ticketPrice) - Number(a.event.ticketPrice));
  else if (sortBy === "popular") sorted.sort((a, b) => Number(b.registrationCount) - Number(a.registrationCount));
  else sorted.sort((a, b) => new Date(b.event.createdAt).getTime() - new Date(a.event.createdAt).getTime());

  const total = sorted.length;
  const paginated = sorted.slice(offset, offset + limitNum);

  const events = paginated.map(r => ({
    ...r.event,
    ticketPrice: Number(r.event.ticketPrice),
    categoryName: r.categoryName ?? null,
    organizerName: r.organizerName ?? null,
    registrationCount: Number(r.registrationCount),
  }));

  res.json({ events, total, page: pageNum, limit: limitNum });
});

// GET /events/featured
router.get("/events/featured", async (_req, res): Promise<void> => {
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
    .where(eq(eventsTable.status, "published"))
    .groupBy(eventsTable.id, categoriesTable.name, usersTable.fullName)
    .limit(8);

  rows.sort((a, b) => Number(b.registrationCount) - Number(a.registrationCount));

  res.json(rows.map(r => ({
    ...r.event,
    ticketPrice: Number(r.event.ticketPrice),
    categoryName: r.categoryName ?? null,
    organizerName: r.organizerName ?? null,
    registrationCount: Number(r.registrationCount),
  })));
});

// GET /events/:id
router.get("/events/:id", optionalAuth, async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }

  const [row] = await db
    .select({
      event: eventsTable,
      categoryName: categoriesTable.name,
      organizerName: usersTable.fullName,
      organizerEmail: usersTable.email,
      registrationCount: sql<number>`count(${registrationsTable.id}) filter (where ${registrationsTable.status} = 'active')`.as("rc"),
    })
    .from(eventsTable)
    .leftJoin(categoriesTable, eq(eventsTable.categoryId, categoriesTable.id))
    .leftJoin(usersTable, eq(eventsTable.organizerId, usersTable.id))
    .leftJoin(registrationsTable, eq(eventsTable.id, registrationsTable.eventId))
    .where(eq(eventsTable.id, id))
    .groupBy(eventsTable.id, categoriesTable.name, usersTable.fullName, usersTable.email);

  if (!row) { res.status(404).json({ error: "Event not found" }); return; }

  const currentUser = (req as any).user;
  let isRegistered = false;
  if (currentUser) {
    const [reg] = await db.select().from(registrationsTable)
      .where(and(eq(registrationsTable.eventId, id), eq(registrationsTable.userId, currentUser.id), eq(registrationsTable.status, "active")));
    isRegistered = !!reg;
  }

  res.json({
    ...row.event,
    ticketPrice: Number(row.event.ticketPrice),
    categoryName: row.categoryName ?? null,
    organizerName: row.organizerName ?? null,
    organizerEmail: row.organizerEmail ?? null,
    registrationCount: Number(row.registrationCount),
    isRegistered,
  });
});

// POST /events
router.post("/events", requireAuth, requireRole("organizer", "admin"), async (req, res): Promise<void> => {
  const user = (req as any).user;
  const { title, description, categoryId, imageUrl, date, startTime, endTime, venue, location, ticketPrice, totalSeats, schedule } = req.body;
  if (!title || !description || !date || !startTime || !endTime || !venue || !location || ticketPrice == null || !totalSeats) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }
  const [event] = await db.insert(eventsTable).values({
    title, description,
    categoryId: categoryId ?? null,
    imageUrl: imageUrl ?? null,
    date, startTime, endTime, venue, location,
    ticketPrice: String(ticketPrice),
    totalSeats: parseInt(totalSeats, 10),
    availableSeats: parseInt(totalSeats, 10),
    schedule: schedule ?? null,
    status: "draft",
    organizerId: user.id,
  }).returning();
  res.status(201).json({ ...event, ticketPrice: Number(event.ticketPrice), categoryName: null, organizerName: user.fullName, registrationCount: 0 });
});

// PATCH /events/:id
router.patch("/events/:id", requireAuth, async (req, res): Promise<void> => {
  const user = (req as any).user;
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }

  const [event] = await db.select().from(eventsTable).where(eq(eventsTable.id, id));
  if (!event) { res.status(404).json({ error: "Event not found" }); return; }
  if (event.organizerId !== user.id && user.role !== "admin") {
    res.status(403).json({ error: "Forbidden" }); return;
  }

  const { title, description, categoryId, imageUrl, date, startTime, endTime, venue, location, ticketPrice, totalSeats, schedule } = req.body;
  const updates: Record<string, any> = {};
  if (title !== undefined) updates.title = title;
  if (description !== undefined) updates.description = description;
  if (categoryId !== undefined) updates.categoryId = categoryId;
  if (imageUrl !== undefined) updates.imageUrl = imageUrl;
  if (date !== undefined) updates.date = date;
  if (startTime !== undefined) updates.startTime = startTime;
  if (endTime !== undefined) updates.endTime = endTime;
  if (venue !== undefined) updates.venue = venue;
  if (location !== undefined) updates.location = location;
  if (ticketPrice !== undefined) updates.ticketPrice = String(ticketPrice);
  if (totalSeats !== undefined) {
    const oldSeats = event.totalSeats;
    const newSeats = parseInt(totalSeats, 10);
    const diff = newSeats - oldSeats;
    updates.totalSeats = newSeats;
    updates.availableSeats = Math.max(0, event.availableSeats + diff);
  }
  if (schedule !== undefined) updates.schedule = schedule;

  const [updated] = await db.update(eventsTable).set(updates).where(eq(eventsTable.id, id)).returning();
  res.json({ ...updated, ticketPrice: Number(updated.ticketPrice), categoryName: null, organizerName: null, registrationCount: 0 });
});

// DELETE /events/:id
router.delete("/events/:id", requireAuth, async (req, res): Promise<void> => {
  const user = (req as any).user;
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }

  const [event] = await db.select().from(eventsTable).where(eq(eventsTable.id, id));
  if (!event) { res.status(404).json({ error: "Event not found" }); return; }
  if (event.organizerId !== user.id && user.role !== "admin") {
    res.status(403).json({ error: "Forbidden" }); return;
  }

  await db.delete(registrationsTable).where(eq(registrationsTable.eventId, id));
  await db.delete(eventsTable).where(eq(eventsTable.id, id));
  res.json({ message: "Event deleted" });
});

// PATCH /events/:id/publish
router.patch("/events/:id/publish", requireAuth, requireRole("organizer", "admin"), async (req, res): Promise<void> => {
  const user = (req as any).user;
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }

  const [event] = await db.select().from(eventsTable).where(eq(eventsTable.id, id));
  if (!event) { res.status(404).json({ error: "Event not found" }); return; }
  if (event.organizerId !== user.id && user.role !== "admin") {
    res.status(403).json({ error: "Forbidden" }); return;
  }

  const { status } = req.body;
  if (!["draft", "published"].includes(status)) {
    res.status(400).json({ error: "Invalid status" }); return;
  }

  const [updated] = await db.update(eventsTable).set({ status }).where(eq(eventsTable.id, id)).returning();
  res.json({ ...updated, ticketPrice: Number(updated.ticketPrice), categoryName: null, organizerName: null, registrationCount: 0 });
});

// GET /events/:id/registrations
router.get("/events/:id/registrations", requireAuth, requireRole("organizer", "admin"), async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }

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
    .where(eq(registrationsTable.eventId, id));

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

export default router;
