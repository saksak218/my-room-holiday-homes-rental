import { asc } from "drizzle-orm";
import { Pencil, Plus } from "lucide-react";
import Link from "next/link";
import { database } from "@/db";
import { listings } from "@/db/schema";
import { requireStaff } from "@/lib/access";
import { formatRent } from "@/lib/site";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Manage listings" };

export default async function ListingsPage() {
  await requireStaff("manager");
  const homes = await database().query.listings.findMany({ with: { community: true }, orderBy: [asc(listings.title)] });
  return <>
    <div className="section-head"><div><p className="eyebrow">Catalogue</p><h1>Manage listings.</h1><p>Update property details, monthly pricing, photos and publication status.</p></div>
      <Button asChild><Link href="/admin/listings/new"><Plus size={17} /> Add listing</Link></Button></div>
    <div className="admin-stack">{homes.map((home) => <article className="panel admin-list-item" key={home.id}>
      <div><h3>{home.title}</h3><span>{home.community.name} · AED {formatRent(home.rentFils)} / month · {home.status}</span></div>
      <Button asChild variant="outline" size="sm"><Link href={`/admin/listings/${home.id}`} aria-label={`Edit ${home.title}`}><Pencil size={15} /> Edit listing</Link></Button>
    </article>)}</div>
  </>;
}
