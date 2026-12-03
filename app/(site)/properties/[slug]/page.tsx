import { ArrowUpRight, Bath, BedDouble, Check, ChevronRight, MapPin, Scaling, Users } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { ContactActions } from "@/components/enquiry-form";
import { Gallery } from "@/components/gallery";
import { HomesGrid, photoUrl } from "@/components/home-card";
import { CompareButton, SaveButton, TrackView } from "@/components/stay-controls";
import { requirePreview } from "@/lib/access";
import { findHome, findHomes } from "@/lib/catalogue";
import { formatDate, formatRent } from "@/lib/site";

const loadHome = cache(async (slug: string) => { await requirePreview(); return findHome(slug); });

export async function generateMetadata({ params }: PageProps<"/properties/[slug]">) {
  const home = await loadHome((await params).slug);
  return home ? { title: home.title, description: home.headline } : { title: "Home unavailable" };
}

export default async function PropertyPage({ params }: PageProps<"/properties/[slug]">) {
  const home = await loadHome((await params).slug);
  if (!home) notFound();
  const related = (await findHomes({ area: home.communityId })).homes.filter((item) => item.id !== home.id).slice(0, 3);
  const windows = home.units.flatMap((unit) => unit.availability);
  return <div className="wrap section">
    <TrackView id={home.id} />
    <div className="breadcrumb"><Link href="/">Home</Link><ChevronRight size={14} /><Link href="/properties">Properties</Link><ChevronRight size={14} /><span>{home.title}</span></div>
    <div className="detail-title"><div><p className="eyebrow">{home.representative ? "Illustrative listing" : "Monthly rental"}</p><h1>{home.title}</h1>
      <p className="card-location"><MapPin size={16} /> {home.community.name}, Al Quoz, Dubai</p></div>
      <div className="detail-actions"><CompareButton id={home.id} /><SaveButton id={home.id} /></div>
    </div>
    <Gallery photos={home.photos.map((photo) => ({ id: photo.id, url: photoUrl(photo), alt: photo.alt }))} />
    <div className="detail-grid">
      <div className="detail-copy">
        <section><h2>{home.headline}</h2><ul className="home-facts detail-hero-facts">
          <li><BedDouble size={18} />{home.bedrooms || "Studio"} {home.bedrooms > 0 && "bed"}</li><li><Bath size={18} />{home.bathrooms} bath</li>
          <li><Scaling size={18} />{home.area.toLocaleString("en-AE")} sq ft</li><li><Users size={18} />Up to {home.capacity} guests</li>
        </ul><p>{home.description}</p></section>
        <section><h2>Amenities</h2><div className="amenities-grid">{home.amenities.map(({ amenity }) => <span key={amenity.id}><Check size={15} />{amenity.name}</span>)}</div>
          {!home.amenities.length && <p>Amenity details are pending confirmation.</p>}</section>
        <section><h2>Sample availability</h2>
          {windows.length ? <ul className="amenities-grid list-none p-0">{windows.map((entry) => <li key={entry.id}>{formatDate(entry.from)} – {formatDate(entry.to)}</li>)}</ul> :
            <p>Dates are pending confirmation.</p>}<p className="fine-print mt-2">Use these example dates to try search. The rental team confirms actual availability.</p>
        </section>
        <section><h2>The neighbourhood</h2><p>{home.community.description}</p>
          <div className="mt-3 flex flex-wrap gap-3"><Link href={`/neighbourhoods/${home.community.id}`}>Explore {home.community.name}</Link>
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(home.community.name + ", Al Quoz, Dubai")}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1">Open Google Maps <ArrowUpRight size={15} /></a></div>
        </section>
        <section><h2>Your rental contact</h2><p><Link href={`/agents/${home.agent.id}`}>{home.agent.name}</Link></p><p>{home.agent.description}</p></section>
      </div>
      <aside className="panel detail-sidebar">
        <p className="eyebrow">{home.representative ? "Sample monthly rent" : "Monthly rent"}</p><div className="price"><span className="currency">AED</span><strong>{formatRent(home.rentFils)}</strong><span className="period">/ month</span></div>
        <dl className="price-summary">
          <div><dt>Included in the sample rent</dt><dd>{home.inclusions.join(", ") || "Pending confirmation"}</dd></div>
          <div><dt>Excluded from the sample rent</dt><dd>{home.exclusions.join(", ") || "Pending confirmation"}</dd></div>
          <div><dt>Other charges and deposits</dt><dd>{home.separateCharges.join(", ") || "Ask the rental team"}</dd></div>
        </dl>
        <ContactActions property={{ id: home.id, title: home.title, capacity: home.capacity }} />
      </aside>
    </div>
    {related.length > 0 && <section className="section pb-0"><div className="section-head"><h2>More homes nearby.</h2></div><HomesGrid homes={related} /></section>}
  </div>;
}
