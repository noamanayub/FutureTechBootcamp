import { Router, type IRouter } from "express";
import { db, recyclingCentersTable } from "@workspace/db";
import { eq, and, ilike, or } from "drizzle-orm";
import { requireAuth, requireRole } from "../middlewares/auth";
import { CreateRecyclingCenterBody, UpdateRecyclingCenterBody } from "@workspace/api-zod";

const router: IRouter = Router();

function fmt(c: typeof recyclingCentersTable.$inferSelect) {
  return { id: c.id, name: c.name, address: c.address, city: c.city, area: c.area, acceptedMaterials: c.acceptedMaterials, openingHours: c.openingHours, phone: c.phone, email: c.email, latitude: c.latitude, longitude: c.longitude, isActive: c.isActive };
}

router.get("/recycling-centers", async (req, res): Promise<void> => {
  const city = req.query["city"] as string | undefined;
  const search = req.query["search"] as string | undefined;
  const materials = req.query["materials"] as string | undefined;

  const conditions = [eq(recyclingCentersTable.isActive, true)];
  if (city) conditions.push(ilike(recyclingCentersTable.city, `%${city}%`));
  if (search) conditions.push(or(ilike(recyclingCentersTable.name, `%${search}%`), ilike(recyclingCentersTable.address, `%${search}%`))!);
  if (materials) conditions.push(ilike(recyclingCentersTable.acceptedMaterials, `%${materials}%`));

  const centers = await db.select().from(recyclingCentersTable).where(and(...conditions)).orderBy(recyclingCentersTable.name);
  res.json(centers.map(fmt));
});

router.post("/recycling-centers", requireAuth, requireRole("admin"), async (req, res): Promise<void> => {
  const parsed = CreateRecyclingCenterBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [c] = await db.insert(recyclingCentersTable).values({
    ...parsed.data,
    area: parsed.data.area ?? null,
    acceptedMaterials: parsed.data.acceptedMaterials ?? "",
    openingHours: parsed.data.openingHours ?? null,
    phone: parsed.data.phone ?? null,
    email: parsed.data.email ?? null,
    latitude: parsed.data.latitude ?? null,
    longitude: parsed.data.longitude ?? null,
  }).returning();
  res.status(201).json(fmt(c!));
});

router.patch("/recycling-centers/:id", requireAuth, requireRole("admin"), async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params["id"]) ? req.params["id"][0] : req.params["id"];
  const id = parseInt(raw!, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid ID" }); return; }
  const parsed = UpdateRecyclingCenterBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [c] = await db.update(recyclingCentersTable).set(parsed.data).where(eq(recyclingCentersTable.id, id)).returning();
  if (!c) { res.status(404).json({ error: "Center not found" }); return; }
  res.json(fmt(c));
});

router.delete("/recycling-centers/:id", requireAuth, requireRole("admin"), async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params["id"]) ? req.params["id"][0] : req.params["id"];
  const id = parseInt(raw!, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid ID" }); return; }
  await db.delete(recyclingCentersTable).where(eq(recyclingCentersTable.id, id));
  res.sendStatus(204);
});

export default router;
