"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import type { FormResult } from "@/components/admin-action-form";
import { database } from "@/db";
import { enquiries, user } from "@/db/schema";
import { requireStaff } from "@/lib/access";

const schema = z.object({
  id: z.uuid(), status: z.enum(["new", "in_progress", "closed"]), assigneeId: z.string().max(128),
});

export async function updateEnquiry(_: FormResult, data: FormData): Promise<FormResult> {
  await requireStaff();
  const result = schema.safeParse(Object.fromEntries(data));
  if (!result.success) return { error: "Check the assignee and status." };
  const { id, status, assigneeId } = result.data;
  const db = database();
  if (assigneeId) {
    const assignee = await db.query.user.findFirst({ where: eq(user.id, assigneeId) });
    if (!assignee || !["manager", "enquiry"].includes(assignee.role)) return { error: "Choose a staff assignee." };
  }
  const [saved] = await db.update(enquiries).set({ status, assigneeId: assigneeId || null, updatedAt: new Date() })
    .where(eq(enquiries.id, id)).returning({ id: enquiries.id });
  if (!saved) return { error: "This enquiry is no longer available." };
  revalidatePath("/admin");
  revalidatePath("/admin/enquiries");
  return { success: "Enquiry updated." };
}
