import { ArrowRight, ArrowUpRight, CalendarDays, Headphones, House, ReceiptText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CommunityCards } from "@/components/community-cards";
import { HomesGrid } from "@/components/home-card";
import { SearchForm } from "@/components/search-form";
import { Button } from "@/components/ui/button";
import { database } from "@/db";
import { featuredHomes } from "@/lib/catalogue";
import { requirePreview } from "@/lib/access";

const perks = [
  [House, "Fully furnished homes"],
  [CalendarDays, "Monthly stays"],
  [ReceiptText, "Clear monthly pricing"],
  [Headphones, "Local rental team"],
] as const;

export default async function HomePage() {
  await requirePreview();
  const [homes, areas] = await Promise.all([featuredHomes(), database().query.communities.findMany()]);
  return (
    <>
      <section className="hero">
        <Image className="hero-image" src="/images/dubai-living.webp" alt="" fill loading="eager" fetchPriority="high" sizes="100vw" />
        <div className="hero-shade" />
        <div className="wrap hero-inner">
          <p className="eyebrow">Furnished monthly stays</p>
          <h1>Feel at home<br />in <span>Dubai.</span></h1>
          <p>Find a furnished studio or apartment in Al Quoz, with space to settle in and monthly costs you can compare.</p>
          <div className="hero-actions">
            <Button asChild><Link prefetch={false} href="/properties">Explore properties <ArrowRight size={18} /></Link></Button>
            <Button asChild variant="outline"><Link prefetch={false} href="/contact">Talk to our team</Link></Button>
          </div>
        </div>
        <span className="hero-annotation">Illustrative photography</span>
      </section>
      <div className="home-search-band">
        <div className="wrap">
          <SearchForm communities={areas} />
          <div className="perks">{perks.map(([Icon, label]) => <div className="perk" key={label}><Icon size={23} />{label}</div>)}</div>
        </div>
      </div>
      <section className="section featured">
        <div className="wrap">
          <div className="section-head"><div><p className="eyebrow">Featured properties</p><h2>Find your kind of home.</h2>
            <p>Start with a studio, a one-bedroom retreat or an apartment with room for the family.</p></div>
            <Button asChild variant="outline"><Link prefetch={false} href="/properties">View all properties <ArrowUpRight size={17} /></Link></Button>
          </div>
          <HomesGrid homes={homes} />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-head"><div><p className="eyebrow">Explore Al Quoz</p><h2>Get to know the area.</h2></div><Button asChild variant="outline"><Link prefetch={false} href="/neighbourhoods">Explore neighbourhoods <ArrowUpRight size={17} /></Link></Button></div>
          <CommunityCards communities={areas} />
        </div>
      </section>
      <section className="cta-strip">
        <div className="wrap cta-inner"><div><h2>Planning a longer stay?</h2><p>Tell us your dates, the space you need and where you’d like to live.</p></div><Button asChild><Link prefetch={false} href="/contact">Tell us what you need <ArrowRight size={17} /></Link></Button></div>
      </section>
    </>
  );
}
