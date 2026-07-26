import { Router, type IRouter } from "express";
import { db, contactMessagesTable } from "@workspace/db";
import { requireAuth, requireRole } from "../lib/auth";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

router.post("/contact", async (req, res): Promise<void> => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !subject || !message) {
    res.status(400).json({ error: "All fields are required" });
    return;
  }
  await db.insert(contactMessagesTable).values({ name, email, subject, message });
  res.status(201).json({ message: "Message sent successfully" });
});

router.get("/contact", requireAuth, requireRole("admin"), async (_req, res): Promise<void> => {
  const messages = await db.select().from(contactMessagesTable).orderBy(desc(contactMessagesTable.createdAt));
  res.json(messages);
});

export default router;
