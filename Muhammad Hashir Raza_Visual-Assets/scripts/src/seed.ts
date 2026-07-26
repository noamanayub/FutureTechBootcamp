import bcrypt from "bcrypt";
import { db, usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const adminHash = await bcrypt.hash("admin123", 10);
const userHash = await bcrypt.hash("user123", 10);

await db.update(usersTable).set({ passwordHash: adminHash }).where(eq(usersTable.role, "admin"));
await db.update(usersTable).set({ passwordHash: userHash }).where(eq(usersTable.role, "staff"));
await db.update(usersTable).set({ passwordHash: userHash }).where(eq(usersTable.role, "user"));

console.log("Passwords updated!");
process.exit(0);
