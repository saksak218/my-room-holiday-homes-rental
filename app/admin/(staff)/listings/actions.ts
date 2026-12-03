"use server";

import { randomUUID } from "node:crypto";
import { eq, inArray } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import type { FormResult } from "@/components/admin-action-form";
import { database } from "@/db";
import { amenities, listingAmenities, listings, photos } from "@/db/schema";
import { requireStaff } from "@/lib/access";

const short = (max: number) => z.string().trim().min(2).max(max);
const quantity = (min: number, max: number) => z.coerce.number().int().min(min).max(max);
const lines = z.string().max(1000).transform((value) => value.split("\n").map((line) => line.trim()).filter(Boolean));
const schema = z.object({
  title: short(85), headline: short(140), description: short(2500),
  communityId: short(60), agentId: short(60),
  type: z.enum(["studio", "apartment"]), status: z.enum(["draft", "published", "archived"]),
  bedrooms: quantity(0, 6), bathrooms: quantity(1, 8), area: quantity(100, 20000), capacity: quantity(1, 16),
  rent: z.string().regex(/^\d{1,6}(?:\.\d{1,2})?$/).transform((value) => Math.round(Number(value) * 100)).refine((value) => value > 0),
  inclusions: lines, exclusions: lines, separateCharges: lines,
});

export async function saveListing(id: string | null, _: FormResult, data: FormData): Promise<FormResult> {
  await requireStaff("manager");
  if (id && !z.uuid().safeParse(id).success) return { error: "Invalid listing." };
  const result = schema.safeParse(Object.fromEntries(data));
  if (!result.success) {
    const field = result.error.issues[0]?.path[0] ?? "required fields";
    return { error: `Check ${String(field)} and try again.` };
  }
  const { rent, ...values } = result.data;
  if ((values.type === "studio") !== (values.bedrooms === 0)) return { error: "A studio has zero separate bedrooms. Apartments need at least one." };
  const amenityIds = data.getAll("amenities").map(String);
  const db = database();
  const [communities, agents, selected] = await Promise.all([
    db.query.communities.findMany(), db.query.agents.findMany(),
    amenityIds.length ? db.select().from(amenities).where(inArray(amenities.id, amenityIds)) : [],
  ]);
  if (!communities.some((entry) => entry.id === values.communityId) ||
    !agents.some((entry) => entry.id === values.agentId) || selected.length !== new Set(amenityIds).size) {
    return { error: "Choose a listed community, agent and amenities." };
  }
  if (!id && values.status === "published") return { error: "Save a draft and add a photo before publishing." };
  const entry = {
    ...values, rentFils: rent, featured: data.get("featured") === "on",
    updatedAt: new Date(),
  };
  const outcome = await db.transaction(async (tx) => {
    if (id) {
      const [existing] = await tx.select().from(listings).where(eq(listings.id, id)).for("update");
      if (!existing) return { error: "This listing is no longer available." };
      if (entry.status === "published" && existing.status !== "published") {
        const [photo] = await tx.select({ id: photos.id }).from(photos).where(eq(photos.listingId, id)).limit(1);
        if (!photo) return { error: "Add a photo before publishing this listing." };
      }
      await tx.update(listings).set(entry).where(eq(listings.id, id));
      await tx.delete(listingAmenities).where(eq(listingAmenities.listingId, id));
      if (selected.length) await tx.insert(listingAmenities).values(selected.map(({ id: amenityId }) => ({ listingId: id, amenityId })));
      return { id, slug: existing.slug };
    }
    const slug = values.title.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 65) || "furnished-home";
    const [created] = await tx.insert(listings).values({ ...entry, slug: slug + "-" + randomUUID().slice(0, 8) }).returning({ id: listings.id, slug: listings.slug });
    if (selected.length) await tx.insert(listingAmenities).values(selected.map(({ id: amenityId }) => ({ listingId: created.id, amenityId })));
    return created;
  });
  if ("error" in outcome && outcome.error) return { error: outcome.error };
  revalidatePath("/admin/listings");
  revalidatePath("/");
  revalidatePath("/properties");
  revalidatePath("/monthly-stays");
  revalidatePath(`/properties/${outcome.slug}`);
  if (!id) redirect(`/admin/listings/${outcome.id}`);
  return { success: "Listing saved." };
}
