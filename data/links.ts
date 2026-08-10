import { auth } from "@clerk/nextjs/server";
import { and, desc, eq } from "drizzle-orm";
import db from "@/db";
import { links } from "@/db/schema";

export async function getUserLinks() {
  const { userId } = await auth();
  if (!userId) return [];

  return db
    .select()
    .from(links)
    .where(eq(links.userId, userId))
    .orderBy(desc(links.updatedAt));
}

export async function createLinkRecord(data: {
  userId: string;
  url: string;
  slug: string;
}) {
  const [link] = await db.insert(links).values(data).returning();
  return link;
}

export async function updateLinkRecord(
  id: number,
  userId: string,
  data: { url: string; slug: string },
) {
  const [link] = await db
    .update(links)
    .set({ ...data, updatedAt: new Date() })
    .where(and(eq(links.id, id), eq(links.userId, userId)))
    .returning();
  return link;
}

export async function deleteLinkRecord(id: number, userId: string) {
  await db.delete(links).where(and(eq(links.id, id), eq(links.userId, userId)));
}
