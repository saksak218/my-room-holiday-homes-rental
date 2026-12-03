import { desc, inArray } from "drizzle-orm";
import { AdminActionForm } from "@/components/admin-action-form";
import { SelectField } from "@/components/ui/form-controls";
import { database } from "@/db";
import { enquiries, user } from "@/db/schema";
import { requireStaff } from "@/lib/access";
import { enquiryContacts, formatDate } from "@/lib/site";
import { updateEnquiry } from "./actions";

const statusLabels = { new: "New", in_progress: "In progress", closed: "Closed" } as const;
export const metadata = { title: "Enquiry inbox" };

export default async function EnquiriesPage() {
  await requireStaff();
  const db = database();
  const [items, staff] = await Promise.all([
    db.query.enquiries.findMany({ with: { listing: true }, orderBy: [desc(enquiries.createdAt)], limit: 100 }),
    db.select({ id: user.id, name: user.name }).from(user).where(inArray(user.role, ["manager", "enquiry"])),
  ]);
  return <><p className="eyebrow">Demo staff workspace</p><h1>Enquiry inbox.</h1><p className="fine-print">Sample contacts and rental enquiries from this preview.</p>
    <div className="admin-stack">{items.length ? items.map((entry) => {
      const contact = enquiryContacts[entry.sampleContact as keyof typeof enquiryContacts];
      return <article className="panel form-stack" key={entry.id}>
        <div className="admin-list-item"><div><h3>{contact?.name ?? "Sample contact"} · {entry.listing?.title ?? "General enquiry"}</h3>
          <span>{contact?.email} · {formatDate(entry.moveIn)} · {entry.months} month{entry.months === 1 ? "" : "s"} · {entry.occupants} guest{entry.occupants === 1 ? "" : "s"}</span></div>
          <span>#{entry.id.slice(0, 8).toUpperCase()} · {statusLabels[entry.status]}</span></div>
        <AdminActionForm action={updateEnquiry} label="Update enquiry" compact>
          <input type="hidden" name="id" value={entry.id} />
          <SelectField label="Status" name="status" defaultValue={entry.status}
            options={Object.entries(statusLabels).map(([value, label]) => ({ value, label }))} />
          <SelectField label="Assigned to" name="assigneeId" defaultValue={entry.assigneeId ?? ""} options={[
            { value: "", label: "Unassigned" }, ...staff.map(({ id, name }) => ({ value: id, label: name })),
          ]} />
        </AdminActionForm>
      </article>;
    }) : <div className="panel"><h2>No enquiries yet.</h2><p>Submit a sample request from a property or the contact page to see it here.</p></div>}</div>
  </>;
}
