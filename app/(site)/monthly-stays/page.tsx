import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { HomesGrid } from "@/components/home-card";
import { PageHeading } from "@/components/page-heading";
import { Button } from "@/components/ui/button";
import { featuredHomes } from "@/lib/catalogue";
import { requirePreview } from "@/lib/access";

export const metadata = { title: "Monthly stays" };

export default async function MonthlyStaysPage() {
  await requirePreview();
  const homes = await featuredHomes();
  return <>
    <PageHeading eyebrow="Settle in at your own pace" title="Monthly stays in Dubai." intro="A furnished base for a work assignment, a move or more time with family." />
    <section className="wrap section">
      <div className="section-head"><div><h2>Choose the space you need.</h2><p>Compare monthly rent, included services and layout before asking the team about your dates.</p></div><Button asChild><Link href="/properties">Explore all homes <ArrowRight size={16} /></Link></Button></div>
      <HomesGrid homes={homes} />
    </section>
  </>;
}
