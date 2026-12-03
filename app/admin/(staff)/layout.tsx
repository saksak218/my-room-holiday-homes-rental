import type { ReactNode } from "react";
import Link from "next/link";
import { Brand } from "@/components/brand";
import { SignOutButton } from "@/components/staff-auth-forms";
import { requireStaff } from "@/lib/access";

export default async function StaffLayout({ children }: { children: ReactNode }) {
  const staff = await requireStaff();
  return <div className="admin-shell">
    <header className="admin-header"><div className="wrap"><Brand />
      <nav className="admin-nav" aria-label="Staff workspace"><Link className="button button-ghost button-small" href="/admin">Overview</Link>
        {staff.role === "manager" && <Link className="button button-ghost button-small" href="/admin/listings">Listings</Link>}
        <Link className="button button-ghost button-small" href="/admin/enquiries">Enquiries</Link><SignOutButton />
      </nav></div></header>
    <main className="wrap section admin-view">{children}</main>
  </div>;
}
