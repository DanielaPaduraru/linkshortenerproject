import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import db from "@/db";
import { links } from "@/db/schema";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ shortcode: string }> },
) {
  const { shortcode } = await params;

  const [link] = await db
    .select()
    .from(links)
    .where(eq(links.slug, shortcode))
    .limit(1);

  if (!link) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.redirect(link.url, { status: 301 });
}
