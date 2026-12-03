import { eq } from "drizzle-orm";
import { z } from "zod";
import { database } from "@/db";
import { photos } from "@/db/schema";
import { getStaff, hasPreviewAccess } from "@/lib/access";
import { getPhoto } from "@/lib/storage";

export async function GET(_: Request, { params }: RouteContext<"/api/media/[id]">) {
  if (!(await hasPreviewAccess())) return new Response(null, { status: 401 });
  const id = z.uuid().safeParse((await params).id);
  if (!id.success) return new Response(null, { status: 404 });
  const photo = await database().query.photos.findFirst({ where: eq(photos.id, id.data), with: { listing: true } });
  if (!photo || !photo.source.endsWith(".webp") || photo.source.startsWith("/")) return new Response(null, { status: 404 });
  if (photo.listing.status !== "published" && (await getStaff())?.role !== "manager") return new Response(null, { status: 404 });
  try {
    return new Response(await getPhoto(photo.source), {
      headers: { "Content-Type": "image/webp", "Cache-Control": "private, no-store" },
    });
  } catch {
    return new Response(null, { status: 404 });
  }
}
