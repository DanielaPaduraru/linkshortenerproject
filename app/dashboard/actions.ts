"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import {
  createLinkRecord,
  deleteLinkRecord,
  updateLinkRecord,
} from "@/data/links";

const schema = z.object({
  url: z.string().url("Please enter a valid URL"),
  slug: z
    .string()
    .min(1, "Slug is required")
    .max(64, "Slug must be 64 characters or fewer")
    .regex(
      /^[a-zA-Z0-9-_]+$/,
      "Slug can only contain letters, numbers, hyphens, and underscores",
    ),
});

export async function createLink(data: { url: string; slug: string }) {
  const { userId } = await auth();
  if (!userId) return { error: "Unauthorized" };

  const parsed = schema.safeParse(data);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  try {
    const link = await createLinkRecord({ userId, ...parsed.data });
    revalidatePath("/dashboard");
    return { success: true as const, data: link };
  } catch {
    return { error: "Failed to create link. The slug may already be taken." };
  }
}

export async function updateLink(
  id: number,
  data: { url: string; slug: string },
) {
  const { userId } = await auth();
  if (!userId) return { error: "Unauthorized" };

  const parsed = schema.safeParse(data);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  try {
    const link = await updateLinkRecord(id, userId, parsed.data);
    revalidatePath("/dashboard");
    return { success: true as const, data: link };
  } catch {
    return { error: "Failed to update link. The slug may already be taken." };
  }
}

export async function deleteLink(id: number) {
  const { userId } = await auth();
  if (!userId) return { error: "Unauthorized" };

  try {
    await deleteLinkRecord(id, userId);
    revalidatePath("/dashboard");
    return { success: true as const };
  } catch {
    return { error: "Failed to delete link." };
  }
}
