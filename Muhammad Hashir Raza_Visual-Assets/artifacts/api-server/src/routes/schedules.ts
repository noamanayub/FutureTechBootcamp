import { Router, type IRouter } from "express";
import { db, schedulesTable } from "@workspace/db";
import { eq, and, ilike } from "drizzle-orm";
import { requireAuth, requireRole } from "../middlewares/auth";
import { CreateScheduleBody, UpdateScheduleBody } from "@workspace/api-zod";

const router: IRouter = Router();

function fmt(s: typeof schedulesTable.$inferSelect) {
  return { id: s.id, city: s.city, area: s.area, wasteType: s.wasteType, collectionDay: s.collectionDay, collectionTime: s.collectionTime, frequency: s.frequency, notes: s.notes, isActive: s.isActive };
}

router.get("/schedules", async (req, res): Promise<void> => {
  const city = req.query["city"] as string | undefined;
  const area = req.query["area"] as string | undefined;
  const wasteType = req.query["wasteType"] as string | undefined;

  const conditions = [eq(schedulesTable.isActive, true)];
  if (city) conditions.push(ilike(schedulesTable.city, `%${city}%`));
  if (area) conditions.push(ilike(schedulesTable.area, `%${area}%`));
  if (wasteType) conditions.push(ilike(schedulesTable.wasteType, `%${wasteType}%`));

  const schedules = await db.select().from(schedulesTable).where(and(...conditions)).orderBy(schedulesTable.city, schedulesTable.area);
  res.json(schedules.map(fmt));
});

router.post("/schedules", requireAuth, requireRole("admin"), async (req, res): Promise<void> => {
  const parsed = CreateScheduleBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [s] = await db.insert(schedulesTable).values({ ...parsed.data, notes: parsed.data.notes ?? null, frequency: parsed.data.frequency ?? null }).returning();
  res.status(201).json(fmt(s!));
});

router.patch("/schedules/:id", requireAuth, requireRole("admin"), async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params["id"]) ? req.params["id"][0] : req.params["id"];
  const id = parseInt(raw!, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid ID" }); return; }
  const parsed = UpdateScheduleBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [s] = await db.update(schedulesTable).set(parsed.data).where(eq(schedulesTable.id, id)).returning();
  if (!s) { res.status(404).json({ error: "Schedule not found" }); return; }
  res.json(fmt(s));
});

router.delete("/schedules/:id", requireAuth, requireRole("admin"), async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params["id"]) ? req.params["id"][0] : req.params["id"];
  const id = parseInt(raw!, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid ID" }); return; }
  await db.delete(schedulesTable).where(eq(schedulesTable.id, id));
  res.sendStatus(204);
});

export default router;
