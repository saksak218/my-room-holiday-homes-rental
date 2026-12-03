import { relations } from "drizzle-orm";
import { boolean, date, index, integer, pgEnum, pgTable, text, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core";

const createdAt = () => timestamp("created_at", { withTimezone: true }).notNull().defaultNow();
const updatedAt = () => timestamp("updated_at", { withTimezone: true }).notNull().defaultNow();

export const user = pgTable("staff_user", {
  id: text().primaryKey(),
  name: text().notNull(),
  email: text().notNull().unique(),
  emailVerified: boolean().notNull().default(false),
  image: text(),
  role: text().notNull().default("enquiry"),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});
export const session = pgTable("staff_session", {
  id: text().primaryKey(),
  token: text().notNull().unique(),
  expiresAt: timestamp({ withTimezone: true }).notNull(),
  ipAddress: text(),
  userAgent: text(),
  userId: text().notNull().references(() => user.id, { onDelete: "cascade" }),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (table) => [index().on(table.userId)]);
export const account = pgTable("staff_account", {
  id: text().primaryKey(),
  accountId: text().notNull(),
  providerId: text().notNull(),
  userId: text().notNull().references(() => user.id, { onDelete: "cascade" }),
  accessToken: text(),
  refreshToken: text(),
  idToken: text(),
  accessTokenExpiresAt: timestamp({ withTimezone: true }),
  refreshTokenExpiresAt: timestamp({ withTimezone: true }),
  scope: text(),
  password: text(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (table) => [index().on(table.userId)]);
export const verification = pgTable("auth_verification", {
  id: text().primaryKey(),
  identifier: text().notNull(),
  value: text().notNull(),
  expiresAt: timestamp({ withTimezone: true }).notNull(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (table) => [index().on(table.identifier)]);

export const homeType = pgEnum("home_type", ["studio", "apartment"]);
export const listingStatus = pgEnum("listing_status", ["draft", "published", "archived"]);
export const enquiryStatus = pgEnum("enquiry_status", ["new", "in_progress", "closed"]);

export const communities = pgTable("communities", {
  id: text().primaryKey(),
  name: text().notNull(),
  district: text().notNull(),
  description: text().notNull(),
  image: text().notNull(),
});
export const agents = pgTable("agents", {
  id: text().primaryKey(),
  name: text().notNull(),
  initials: text().notNull(),
  title: text().notNull(),
  description: text().notNull(),
});
export const listings = pgTable("listings", {
  id: uuid().primaryKey().defaultRandom(),
  slug: text().notNull().unique(),
  title: text().notNull(),
  headline: text().notNull(),
  description: text().notNull(),
  communityId: text().notNull().references(() => communities.id),
  agentId: text().notNull().references(() => agents.id),
  type: homeType().notNull(),
  status: listingStatus().notNull().default("draft"),
  bedrooms: integer().notNull(),
  bathrooms: integer().notNull(),
  capacity: integer().notNull(),
  area: integer().notNull(),
  rentFils: integer().notNull(),
  inclusions: text().array().notNull().default([]),
  exclusions: text().array().notNull().default([]),
  separateCharges: text().array().notNull().default([]),
  featured: boolean().notNull().default(false),
  representative: boolean().notNull().default(true),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (table) => [index().on(table.status, table.communityId, table.rentFils)]);
export const amenities = pgTable("amenities", {
  id: text().primaryKey(),
  name: text().notNull(),
});
export const listingAmenities = pgTable("listing_amenities", {
  listingId: uuid().notNull().references(() => listings.id, { onDelete: "cascade" }),
  amenityId: text().notNull().references(() => amenities.id),
}, (table) => [uniqueIndex().on(table.listingId, table.amenityId), index().on(table.amenityId)]);
export const photos = pgTable("listing_photos", {
  id: uuid().primaryKey().defaultRandom(),
  listingId: uuid().notNull().references(() => listings.id, { onDelete: "cascade" }),
  source: text().notNull(),
  alt: text().notNull(),
  position: integer().notNull(),
  representative: boolean().notNull().default(true),
}, (table) => [index().on(table.listingId, table.position)]);
export const units = pgTable("units", {
  id: uuid().primaryKey().defaultRandom(),
  listingId: uuid().notNull().references(() => listings.id),
  reference: text().notNull().unique(),
}, (table) => [index().on(table.listingId)]);
export const availability = pgTable("sample_availability", {
  id: uuid().primaryKey().defaultRandom(),
  unitId: uuid().notNull().references(() => units.id),
  from: date().notNull(),
  to: date().notNull(),
}, (table) => [index().on(table.unitId, table.from, table.to)]);
export const enquiries = pgTable("enquiries", {
  id: uuid().primaryKey().defaultRandom(),
  submissionId: uuid().notNull().unique(),
  listingId: uuid().references(() => listings.id),
  sampleContact: text().notNull(),
  moveIn: date().notNull(),
  months: integer().notNull(),
  occupants: integer().notNull(),
  assigneeId: text().references(() => user.id, { onDelete: "set null" }),
  status: enquiryStatus().notNull().default("new"),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (table) => [index().on(table.status, table.createdAt)]);
export const requestLimits = pgTable("request_limits", {
  key: text().notNull(),
  window: integer().notNull(),
  hits: integer().notNull(),
}, (table) => [uniqueIndex().on(table.key, table.window), index().on(table.window)]);

export const listingRelations = relations(listings, ({ one, many }) => ({
  community: one(communities, { fields: [listings.communityId], references: [communities.id] }),
  agent: one(agents, { fields: [listings.agentId], references: [agents.id] }),
  photos: many(photos),
  amenities: many(listingAmenities),
  units: many(units),
}));
export const photoRelations = relations(photos, ({ one }) => ({
  listing: one(listings, { fields: [photos.listingId], references: [listings.id] }),
}));
export const listingAmenityRelations = relations(listingAmenities, ({ one }) => ({
  listing: one(listings, { fields: [listingAmenities.listingId], references: [listings.id] }),
  amenity: one(amenities, { fields: [listingAmenities.amenityId], references: [amenities.id] }),
}));
export const unitRelations = relations(units, ({ one, many }) => ({
  listing: one(listings, { fields: [units.listingId], references: [listings.id] }),
  availability: many(availability),
}));
export const availabilityRelations = relations(availability, ({ one }) => ({
  unit: one(units, { fields: [availability.unitId], references: [units.id] }),
}));
export const enquiryRelations = relations(enquiries, ({ one }) => ({
  listing: one(listings, { fields: [enquiries.listingId], references: [listings.id] }),
  assignee: one(user, { fields: [enquiries.assigneeId], references: [user.id] }),
}));
