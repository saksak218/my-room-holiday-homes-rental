import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import Link from "next/link";
import { EmptyHomes, HomesGrid } from "@/components/home-card";
import { PageHeading } from "@/components/page-heading";
import { database } from "@/db";
import { communities } from "@/db/schema";
import { requirePreview } from "@/lib/access";
import { findHomes } from "@/lib/catalogue";

export default async function AreaPage({ params }: PageProps<"/neighbourhoods/[id]">) {
  await requirePreview();
  const { id } = await params;
  const area = await database().query.communities.findFirst({ where: eq(communities.id, id) });
  if (!area) notFound();
  const { homes } = await findHomes({ area: id });
  return <><PageHeading eyebrow={area.district + ", Dubai"} title={area.name + "."} intro={area.description} />
    <section className="wrap section"><div className="section-head"><h2>Homes in {area.name}</h2><Link className="button button-outline" href={`/properties?area=${area.id}`}>Open in search</Link></div>{homes.length ? <HomesGrid homes={homes} /> : <EmptyHomes title="No homes are shown here yet." description="Browse the full catalogue to explore other options." />}</section></>;
}
