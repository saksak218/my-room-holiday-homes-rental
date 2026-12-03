import { ArrowLeftRight, ArrowRight, ArrowUpRight, CalendarDays, Headphones, House, Quote, ReceiptText } from "lucide-react";
import type { Metadata } from "next";
import { getImageProps } from "next/image";
import Link from "next/link";
import { CommunityCards } from "@/components/community-cards";
import { HomesGrid } from "@/components/home-card";
import { JournalCards } from "@/components/journal-cards";
import { HeroSearch } from "@/components/hero-search";
import { MobileHeroPreload } from "@/components/mobile-hero-preload";
import { Button } from "@/components/ui/button";
import { database } from "@/db";
import { homepageHomes } from "@/lib/catalogue";
import { journal } from "@/lib/editorial";
import { comparePath, dubaiToday, publicSiteUrl } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: publicSiteUrl } };

const perks = [
  [House, "Fully furnished homes"],
  [CalendarDays, "Monthly stays"],
  [ReceiptText, "Clear monthly pricing"],
  [Headphones, "Local rental team"],
] as const;

const sampleTestimonials = [
  { stay: "Relocating to Dubai", quote: "Having a furnished place for the first month gave us time to find our feet and get to know the neighbourhood." },
  { stay: "A family stay", quote: "The separate bedrooms made bedtime easier, and having a kitchen meant we could keep our usual morning routine." },
  { stay: "A work assignment", quote: "I could set up my laptop by the window, cook dinner when I wanted and settle into a rhythm away from home." },
];

const heroAlt = "Illustrative furnished apartment overlooking the Dubai skyline";
const mobileHeroMedia = "(max-width: 767px)";
const mobileHeroSizes = "calc(100vw - 24px)";
const mobileHeroAvifSmall = "/images/dubai-monthly-stays-mobile-480.avif";
const mobileHeroAvif = `${mobileHeroAvifSmall} 480w, /images/dubai-monthly-stays-mobile-720.avif 720w, /images/dubai-monthly-stays-mobile-800.avif 800w`;
const { props: wideHero } = getImageProps({
  src: "/images/dubai-monthly-stays.webp", alt: heroAlt, width: 1840, height: 736,
  loading: "eager", fetchPriority: "high", sizes: "(max-width: 1520px) calc(100vw - 48px), 1472px",
});
const { props: mobileHero } = getImageProps({
  src: "/images/dubai-monthly-stays-mobile.webp", alt: heroAlt, width: 950, height: 793,
  sizes: mobileHeroSizes,
});

export default async function HomePage() {
  const [homes, areas] = await Promise.all([homepageHomes(), database().query.communities.findMany()]);
  return (
    <>
      <MobileHeroPreload src={mobileHeroAvifSmall} srcSet={mobileHeroAvif} sizes={mobileHeroSizes} media={mobileHeroMedia} />
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-frame">
          <picture className="hero-image">
            <source type="image/avif" media={mobileHeroMedia} srcSet={mobileHeroAvif} sizes={mobileHeroSizes} />
            <source media={mobileHeroMedia} srcSet={mobileHero.srcSet} sizes={mobileHero.sizes} />
            <img {...wideHero} />
          </picture>
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">Furnished monthly rentals</p>
              <h1 id="hero-title">Find your place<br /> <em>in Dubai.</em></h1>
              <p className="hero-intro">Make yourself at home in Al Quoz. Explore furnished studios and apartments, compare monthly costs and plan your move.</p>
              <Button asChild variant="outline" className="hero-browse">
                <Link prefetch={false} href="/properties">Browse all homes <ArrowUpRight size={18} aria-hidden="true" /></Link>
              </Button>
            </div>
            <div className="hero-caption"><span>Illustrative photography</span></div>
          </div>
        </div>
        <div className="wrap hero-search-wrap">
          <HeroSearch communities={areas.map(({ id, name }) => ({ id, name }))} today={dubaiToday()} />
        </div>
      </section>
      <div className="wrap perks">{perks.map(([Icon, label]) => <div className="perk" key={label}><Icon size={21} />{label}</div>)}</div>
      <section className="section featured">
        <div className="wrap">
          <div className="section-head"><div><p className="eyebrow">Furnished properties</p><h2>Find your kind of home.</h2>
            <p>Start with a studio, a one-bedroom retreat or an apartment with room for the family.</p></div>
            <Button asChild variant="outline"><Link prefetch={false} href="/properties">View all properties <ArrowUpRight size={17} /></Link></Button>
          </div>
          <HomesGrid homes={homes} />
          {homes.length >= 2 && <div className="compare-callout">
            <span className="scenario-icon"><ArrowLeftRight size={22} aria-hidden="true" /></span>
            <div><h3>Compare homes side by side</h3><p>See what changes across monthly rent, floor area and amenities.</p></div>
            <Link className="text-link" prefetch={false} href={comparePath(homes.slice(0, 2).map(({ id }) => id))}>
              See a sample comparison <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>}
        </div>
      </section>
      <section className="section neighbourhood-section">
        <div className="wrap">
          <div className="section-head"><div><p className="eyebrow">Explore Al Quoz</p><h2>Get to know the area.</h2></div><Button asChild variant="outline"><Link prefetch={false} href="/neighbourhoods">Explore neighbourhoods <ArrowUpRight size={17} /></Link></Button></div>
          <CommunityCards communities={areas} />
        </div>
      </section>
      <section className="section testimonials" aria-labelledby="testimonials-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2 id="testimonials-title">Guest testimonials</h2>
              <p>Fictional guest quotes for this client demo.</p>
            </div>
          </div>
          <div className="testimonials-grid">
            {sampleTestimonials.map(({ stay, quote }) => (
              <figure className="testimonial-card" key={stay}>
                <Quote className="testimonial-icon" size={26} strokeWidth={1.65} aria-hidden="true" />
                <blockquote>“{quote}”</blockquote>
                <figcaption>{stay} <span>Sample guest</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="home-journal" aria-labelledby="home-journal-title">
        <div className="wrap home-journal-layout">
          <div className="home-journal-intro">
            <p className="eyebrow">The My Room Journal</p>
            <h2 id="home-journal-title">Dubai rental guides</h2>
            <p>Find the right layout, compare monthly costs and make your first month in Dubai easier.</p>
            <Link className="text-link" prefetch={false} href="/journal">Read the journal <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <JournalCards articles={journal.slice(0, 3)} layout="list" />
        </div>
      </section>
      <section className="cta-strip" aria-labelledby="rental-help">
        <div className="wrap cta-inner">
          <div><h2 id="rental-help">Need help finding a home?</h2><p>Share your move-in date and what you’re looking for.</p></div>
          <Button asChild><Link prefetch={false} href="/contact">Talk to the rental team <ArrowRight size={17} aria-hidden="true" /></Link></Button>
        </div>
      </section>
    </>
  );
}
