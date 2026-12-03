import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { staffAuth } from "@/lib/auth";

export async function getStaff() {
  const active = await staffAuth().api.getSession({ headers: await headers() });
  if (!active || !["manager", "enquiry"].includes(active.user.role)) return null;
  return active.user;
}

export async function requireStaff(role?: "manager") {
  const staff = await getStaff();
  if (!staff) redirect("/admin/sign-in");
  if (role && staff.role !== role) redirect("/admin");
  return staff;
}
