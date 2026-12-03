import { CommunityCards } from "@/components/community-cards";
import { PageHeading } from "@/components/page-heading";
import { database } from "@/db";
import { requirePreview } from "@/lib/access";

export const metadata = { title: "Neighbourhoods" };

export default async function NeighbourhoodsPage() {
  await requirePreview();
  const areas = await database().query.communities.findMany();
  return <><PageHeading eyebrow="Explore Dubai" title="Neighbourhoods." intro="Start with the Al Quoz communities featured in this preview." />
    <section className="wrap section"><CommunityCards communities={areas} /><p className="fine-print mt-4">Neighbourhood imagery is illustrative.</p></section></>;
}
