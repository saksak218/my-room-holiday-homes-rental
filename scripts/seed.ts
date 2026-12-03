import { eq } from "drizzle-orm";
import { closeDatabase, database } from "@/db";
import { demoAgents, demoAmenities, demoCommunities, demoHomes, photoAlts } from "@/db/demo-data";
import { agents, amenities, availability, communities, listingAmenities, listings, photos, units, user } from "@/db/schema";
import { createAuth } from "@/lib/auth";
import { dubaiToday, staffIdentities } from "@/lib/site";

const db = database();

function offsetDay(days: number) {
  const now = new Date(dubaiToday() + "T00:00:00Z");
  now.setUTCDate(now.getUTCDate() + days);
  return now.toISOString().slice(0, 10);
}

async function seedCatalogue() {
  await db.transaction(async (tx) => {
    await tx.insert(communities).values(demoCommunities).onConflictDoNothing();
    await tx.insert(agents).values(demoAgents).onConflictDoNothing();
    await tx.insert(amenities).values(demoAmenities).onConflictDoNothing();
    for (const [index, home] of demoHomes.entries()) {
      const [listing] = await tx.insert(listings).values({
        slug: home.slug, title: home.title, headline: home.headline, description: home.description,
        communityId: home.communityId ?? (index >= 5 ? "al-khail-towers" : "al-khail-heights"), agentId: "rental-team",
        type: home.bedrooms === 0 ? "studio" : "apartment", status: "published",
        bedrooms: home.bedrooms, bathrooms: home.bathrooms, capacity: home.capacity, area: home.area,
        rentFils: home.approximateRent * 100, featured: index < 3,
        representative: true,
        inclusions: index === 3 || home.communityId ? ["Furnishings"] : ["Furnishings", "Wi-Fi", "General maintenance"],
        exclusions: index === 3 || home.communityId ? [] : ["DEWA (electricity and water)"],
        separateCharges: [],
      }).onConflictDoNothing().returning({ id: listings.id });
      if (!listing) continue;
      await tx.insert(photos).values(home.images.map((image, position) => ({
        listingId: listing.id, source: `/images/collection-${image}.webp`, position, alt: photoAlts[image],
      })));
      await tx.insert(listingAmenities).values(home.amenities.map((amenityId) => ({ listingId: listing.id, amenityId })));
      const [unit] = await tx.insert(units).values({ listingId: listing.id, reference: "DEMO-" + (index + 1) })
        .returning({ id: units.id });
      await tx.insert(availability).values({ unitId: unit.id, from: offsetDay(index * 4), to: offsetDay(160 + index * 5) });
    }
  });
}

async function seedStaff() {
  const auth = createAuth(true);
  const passwords = { manager: process.env.DEMO_MANAGER_PASSWORD, enquiry: process.env.DEMO_STAFF_PASSWORD };
  for (const role of ["manager", "enquiry"] as const) {
    const identity = staffIdentities[role];
    const existing = await db.query.user.findFirst({ where: eq(user.email, identity.email) });
    if (existing) {
      await db.update(user).set({ role, emailVerified: true }).where(eq(user.id, existing.id));
      continue;
    }
    const password = passwords[role];
    if (!password || password.length < 12) throw new Error("Set both demo staff passwords (12 characters minimum)");
    const created = await auth.api.signUpEmail({ body: { ...identity, password } });
    await db.update(user).set({ role, emailVerified: true }).where(eq(user.id, created.user.id));
  }
}

try {
  const catalogueOnly = process.argv.includes("--catalogue-only");
  await seedCatalogue();
  if (!catalogueOnly) await seedStaff();
  console.log(catalogueOnly ? "Demo catalogue is ready." : "Demo catalogue and staff accounts are ready.");
} finally {
  await closeDatabase();
}
