import { and, asc, count, desc, eq, exists, gte, ilike, inArray, lte, or } from "drizzle-orm";
import { z } from "zod";
import { database } from "@/db";
import { amenities, availability, listingAmenities, listings, photos, units } from "@/db/schema";
import { dubaiToday, maxComparison, pageSize } from "@/lib/site";

type SearchParams = Record<string, string | string[] | undefined>;
const range = (max: number) => z.coerce.number().int().min(0).max(max).optional();
const filtersSchema = z.object({
  q: z.string().trim().max(100).optional(),
  area: z.string().regex(/^[a-z0-9-]+$/).max(60).optional(),
  type: z.enum(["studio", "apartment"]).optional(),
  bedrooms: range(6),
  bathrooms: range(8),
  capacity: range(16),
  min: range(100000),
  max: range(100000),
  moveIn: z.iso.date().refine((value) => value >= dubaiToday()).optional(),
  amenity: z.string().regex(/^[a-z0-9-]+$/).max(60).optional(),
  sort: z.enum(["featured", "lowest", "highest", "largest"]).optional(),
  page: z.coerce.number().int().min(1).max(1000).optional(),
});

export type Filters = z.infer<typeof filtersSchema>;

export function readFilters(params: SearchParams): Filters {
  const pairs = Object.entries(filtersSchema.shape).flatMap(([key, field]) => {
    const raw = params[key];
    if (typeof raw !== "string" || !raw.length) return [];
    const value = field.safeParse(raw);
    return value.success ? [[key, value.data]] : [];
  });
  return Object.fromEntries(pairs);
}

export function filterLink(filters: Filters, changes: Partial<Filters> = {}) {
  const params = new URLSearchParams();
  for (const [key, val] of Object.entries({ ...filters, ...changes })) {
    if (val !== undefined && val !== "") params.set(key, String(val));
  }
  const query = params.toString();
  return "/properties" + (query ? "?" + query : "");
}

const summary = {
  community: true as const,
  agent: true as const,
  photos: { orderBy: [asc(photos.position), asc(photos.id)] },
  amenities: { with: { amenity: true as const } },
};

export async function findHomes(filters: Filters) {
  const db = database();
  const requestedPage = filters.page ?? 1;
  const order = {
    featured: desc(listings.featured),
    lowest: asc(listings.rentFils),
    highest: desc(listings.rentFils),
    largest: desc(listings.area),
  }[filters.sort ?? "featured"];

  const dateQuery = filters.moveIn ? db.select({ id: units.id }).from(units)
    .innerJoin(availability, eq(availability.unitId, units.id))
    .where(and(eq(units.listingId, listings.id), lte(availability.from, filters.moveIn), gte(availability.to, filters.moveIn))) : undefined;

  const keyword = filters.q?.replaceAll(/[\\%_]/g, "\\$&");
  const where = and(
    eq(listings.status, "published"),
    keyword ? or(ilike(listings.title, `%${keyword}%`), ilike(listings.headline, `%${keyword}%`), ilike(listings.description, `%${keyword}%`)) : undefined,
    filters.area ? eq(listings.communityId, filters.area) : undefined,
    filters.type ? eq(listings.type, filters.type) : undefined,
    filters.bedrooms !== undefined ? eq(listings.bedrooms, filters.bedrooms) : undefined,
    filters.bathrooms !== undefined ? gte(listings.bathrooms, filters.bathrooms) : undefined,
    filters.capacity !== undefined ? gte(listings.capacity, filters.capacity) : undefined,
    filters.min !== undefined ? gte(listings.rentFils, filters.min * 100) : undefined,
    filters.max !== undefined ? lte(listings.rentFils, filters.max * 100) : undefined,
    filters.amenity ? exists(db.select({ id: listingAmenities.amenityId }).from(listingAmenities).where(
      and(eq(listingAmenities.listingId, listings.id), eq(listingAmenities.amenityId, filters.amenity)),
    )) : undefined,
    dateQuery ? exists(dateQuery) : undefined,
  );
  const [row] = await db.select({ total: count() }).from(listings).where(where);
  const pages = Math.max(1, Math.ceil(row.total / pageSize));
  const page = Math.min(requestedPage, pages);
  const homes = await db.query.listings.findMany({
    where, with: summary, orderBy: [order, asc(listings.rentFils), asc(listings.id)],
    limit: pageSize, offset: (page - 1) * pageSize,
  });
  return { homes, total: row.total, pages, page };
}

export type HomeSummary = Awaited<ReturnType<typeof findHomes>>["homes"][number];

export function homepageHomes() {
  return database().query.listings.findMany({
    where: eq(listings.status, "published"),
    orderBy: [desc(listings.featured), asc(listings.rentFils), asc(listings.id)],
    with: summary,
    limit: 6,
  });
}

export async function featuredHomes() {
  return database().query.listings.findMany({
    where: and(eq(listings.status, "published"), eq(listings.featured, true)),
    orderBy: [asc(listings.rentFils), asc(listings.id)], with: summary, limit: 3,
  });
}

export function findHome(slug: string) {
  return database().query.listings.findFirst({
    where: and(eq(listings.slug, slug), eq(listings.status, "published")),
    with: { ...summary, units: { with: { availability: true } } },
  });
}

export function filterChoices() {
  const db = database();
  return Promise.all([db.query.communities.findMany(), db.select().from(amenities).orderBy(asc(amenities.name))]);
}

export function listingIds(input: string | null) {
  const ids = (input ?? "").split(",").slice(0, 60);
  return Array.from(new Set(ids.filter((id) => z.uuid().safeParse(id).success)));
}

export async function homesById(input: string, cap = maxComparison) {
  const ids = listingIds(input).slice(0, cap);
  if (!ids.length) return { homes: [], missing: 0 };
  const homes = await database().query.listings.findMany({
    where: and(eq(listings.status, "published"), inArray(listings.id, ids)), with: summary,
  });
  const lookup = new Map(homes.map((home) => [home.id, home]));
  return { homes: ids.flatMap((id) => lookup.get(id) ?? []), missing: ids.length - homes.length };
}
