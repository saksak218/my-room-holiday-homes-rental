import Link from "next/link";
import { count } from "drizzle-orm";
import { database } from "@/db";
import { enquiries } from "@/db/schema";
import { requireStaff } from "@/lib/access";

export default async function AdminPage() {
  const staff = await requireStaff();
  const counts = await database().select({ status: enquiries.status, total: count() }).from(enquiries).groupBy(enquiries.status);
  const total = (status: string) => counts.find((entry) => entry.status === status)?.total ?? 0;
  return <><p className="eyebrow">Demo staff workspace</p><h1>Welcome, {staff.name}.</h1>
    <p className="fine-print">Signed in as {staff.role === "manager" ? "manager" : "enquiry staff"}.</p>
    <div className="kpi-list">{[["new", "New"], ["in_progress", "In progress"], ["closed", "Closed"]].map(([status, label]) =>
      <div key={status} className="panel"><strong>{total(status)}</strong>{label}</div>)}</div>
    <div className="mt-4 flex flex-wrap gap-2"><Link href="/admin/enquiries" className="button button-primary">Open enquiry inbox</Link>
      {staff.role === "manager" && <Link href="/admin/listings" className="button button-outline">Manage listings</Link>}</div>
  </>;
}
