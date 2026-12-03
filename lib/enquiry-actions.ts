"use server";

import { and, eq } from "drizzle-orm";
import { headers } from "next/headers";
import { database } from "@/db";
import { enquiries, listings } from "@/db/schema";
import { hasPreviewAccess } from "@/lib/access";
import { enquirySchema } from "@/lib/enquiry-schema";
import { allowRequest } from "@/lib/rate-limit";

export async function submitEnquiry(input: unknown) {
  if (!(await hasPreviewAccess())) return { error: "Review access expired. Reopen the preview and try again." };
  const parsed = enquirySchema.safeParse(input);
  if (!parsed.success) return { error: "Check the stay details and try again." };
  const enquiry = parsed.data;
  try {
    if (!(await allowRequest("enquiry", await headers(), 30))) return { error: "Too many submissions. Please try again later." };
    const db = database();
    return await db.transaction(async (tx) => {
      const [existing] = await tx.select({ id: enquiries.id }).from(enquiries).where(eq(enquiries.submissionId, enquiry.submissionId));
      if (existing) return { id: existing.id };
      if (enquiry.listingId) {
        const [listing] = await tx.select({ capacity: listings.capacity }).from(listings)
          .where(and(eq(listings.id, enquiry.listingId), eq(listings.status, "published"))).for("share");
        if (!listing) return { error: "This home is no longer in the catalogue." };
        if (enquiry.occupants > listing.capacity) return { error: "The number of guests exceeds this home’s listed capacity." };
      }

      const [created] = await tx.insert(enquiries).values(enquiry).onConflictDoNothing()
        .returning({ id: enquiries.id });
      const [result] = created ? [created] : await tx.select({ id: enquiries.id })
        .from(enquiries).where(eq(enquiries.submissionId, enquiry.submissionId));
      if (!result) throw new Error("Enquiry result missing after insert");
      return { id: result.id };
    });
  } catch (error) {
    console.error("demo_enquiry_failed", error instanceof Error ? error.name : "UnknownError");
    return { error: "We couldn’t record the demo enquiry. Please try again." };
  }
}
