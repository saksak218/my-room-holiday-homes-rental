import { randomUUID } from "node:crypto";
import { count, eq, max } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import sharp from "sharp";
import { z } from "zod";
import { database } from "@/db";
import { listings, photos } from "@/db/schema";
import { getStaff } from "@/lib/access";
import { appOrigin } from "@/lib/app-origin";
import { deletePhoto, putPhoto } from "@/lib/storage";

const maxBytes = 3 * 1024 * 1024;

function fail(error: string, status: number) {
  return Response.json({ error }, { status });
}

export async function POST(request: Request) {
  const staff = await getStaff();
  if (staff?.role !== "manager") return fail("Manager access required.", 403);
  const allowedOrigin = appOrigin() ?? new URL(request.url).origin;
  if (request.headers.get("origin") !== allowedOrigin) return fail("Invalid upload origin.", 403);

  const contentLength = Number(request.headers.get("content-length"));
  if (contentLength > maxBytes + 16_384) return fail("Images must be 3 MB or smaller.", 413);

  const form = await request.formData().catch(() => null);
  const file = form?.get("photo");
  const listingId = z.uuid().safeParse(form?.get("listingId"));
  const alt = z.string().trim().min(5).max(180).safeParse(form?.get("alt"));
  if (!listingId.success || !alt.success || !(file instanceof File)) return fail("Choose an image and add a description of at least 5 characters.", 400);
  if (file.size === 0 || file.size > maxBytes) return fail("Images must be 3 MB or smaller.", 413);

  let data: Buffer;
  try {
    const source = sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 24_000_000, failOn: "error" });
    const type = (await source.metadata()).format;
    if (!type || !["jpeg", "png", "webp"].includes(type)) return fail("Choose a JPEG, PNG or WebP photo.", 415);
    data = await source.rotate().resize({ width: 1600, height: 1200, fit: "inside", withoutEnlargement: true }).webp({ quality: 83 }).toBuffer();
  } catch {
    return fail("This image could not be read or exceeds the size limit.", 415);
  }

  const db = database();
  const key = randomUUID() + ".webp";
  let result;
  try {
    await putPhoto(key, data);
    result = await db.transaction(async (tx) => {
      const [listing] = await tx.select().from(listings).where(eq(listings.id, listingId.data)).for("update");
      if (!listing) return null;
      const [gallery] = await tx.select({ size: count(), position: max(photos.position) }).from(photos)
        .where(eq(photos.listingId, listing.id));
      if (gallery.size >= 12) return { full: true } as const;
      const [photo] = await tx.insert(photos).values({ listingId: listing.id, source: key,
        alt: alt.data, position: (gallery.position ?? -1) + 1 }).returning({ id: photos.id });
      return { id: photo.id, slug: listing.slug };
    });
  } catch (error) {
    await deletePhoto(key).catch(() => undefined);
    console.error("listing_photo_upload_failed", error instanceof Error ? error.name : "UnknownError");
    return fail("The photo could not be saved. Please try again.", 503);
  }
  if (!result || "full" in result) {
    await deletePhoto(key).catch(() => undefined);
    return result ? fail("This gallery already contains 12 photos.", 409) : fail("This listing is no longer available.", 404);
  }
  revalidatePath(`/admin/listings/${listingId.data}`);
  revalidatePath(`/properties/${result.slug}`);
  revalidatePath("/properties");
  revalidatePath("/");
  return Response.json({ id: result.id }, { status: 201 });
}
