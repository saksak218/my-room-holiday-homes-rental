import { z } from "zod";
import { dubaiToday } from "@/lib/site";

export const enquirySchema = z.object({
  submissionId: z.uuid(),
  listingId: z.uuid().optional(),
  sampleContact: z.enum(["alex", "sam"]),
  moveIn: z.iso.date().refine((date) => date >= dubaiToday(), "Choose today or a future date."),
  months: z.number().int().min(1).max(24),
  occupants: z.number().int().min(1).max(16),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
