import { Router, type IRouter } from "express";
import { db, contactMessagesTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";
import { requireAuth, requireRole } from "../middlewares/auth";
import { SubmitContactBody } from "@workspace/api-zod";

const router: IRouter = Router();

function fmt(m: typeof contactMessagesTable.$inferSelect) {
  return { id: m.id, name: m.name, email: m.email, subject: m.subject, message: m.message, isRead: m.isRead, createdAt: m.createdAt.toISOString() };
}

router.post("/contact", async (req, res): Promise<void> => {
  const parsed = SubmitContactBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  await db.insert(contactMessagesTable).values(parsed.data);
  res.status(201).json({ message: "Message sent successfully" });
});

router.get("/contact", requireAuth, requireRole("admin"), async (req, res): Promise<void> => {
  const page = Math.max(1, parseInt(req.query["page"] as string || "1", 10));
  const limit = Math.min(100, Math.max(1, parseInt(req.query["limit"] as string || "20", 10)));
  const offset = (page - 1) * limit;
  const isReadParam = req.query["isRead"] as string | undefined;

  let query = db.select().from(contactMessagesTable);
  let countQ = db.select({ count: sql<number>`count(*)` }).from(contactMessagesTable);

  if (isReadParam !== undefined) {
    const isRead = isReadParam === "true";
    // @ts-ignore
    query = query.where(eq(contactMessagesTable.isRead, isRead));
    // @ts-ignore
    countQ = countQ.where(eq(contactMessagesTable.isRead, isRead));
  }

  const [countResult] = await countQ;
  const total = Number(countResult?.count ?? 0);
  // @ts-ignore
  const messages = await query.orderBy(contactMessagesTable.createdAt).limit(limit).offset(offset);
  res.json({ data: messages.map(fmt), total, page, limit });
});

router.patch("/contact/:id/read", requireAuth, requireRole("admin"), async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params["id"]) ? req.params["id"][0] : req.params["id"];
  const id = parseInt(raw!, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid ID" }); return; }
  const [m] = await db.update(contactMessagesTable).set({ isRead: true }).where(eq(contactMessagesTable.id, id)).returning();
  if (!m) { res.status(404).json({ error: "Message not found" }); return; }
  res.json(fmt(m));
});

export default router;
