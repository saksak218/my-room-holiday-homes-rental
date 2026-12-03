import { ArrowUpRight, Bath, BedDouble, MapPin, Scaling } from "lucide-react";
import Link from "next/link";
import { CardGallery } from "@/components/card-gallery";
import type { HomeSummary } from "@/lib/catalogue";
import { formatRent } from "@/lib/site";
import { CompareButton, SaveButton } from "@/components/stay-controls";

export function photoUrl(photo: HomeSummary["photos"][number]) {
  return photo.source.startsWith("/images/") ? photo.source : "/api/media/" + photo.id;
}

export function HomeCard({ home }: { home: HomeSummary }) {
  const photos = home.photos.map((photo) => ({
    src: photoUrl(photo), alt: photo.alt, unoptimized: !photo.source.startsWith("/images/"),
  }));
  return (
    <article className="home-card">
      <div className="card-media">
        <CardGallery photos={photos} href={`/properties/${home.slug}`} title={home.title} />
        {home.representative && <span className="sample-label">Demo listing</span>}
        <SaveButton id={home.id} floating />
      </div>
      <div className="card-content">
        <p className="card-location"><MapPin size={14} /> {home.community.name}, Al Quoz</p>
        <h3><Link prefetch={false} href={`/properties/${home.slug}`}>{home.title}</Link></h3>
        <ul className="home-facts" aria-label="Home details">
          <li><BedDouble size={16} /> {home.bedrooms === 0 ? "Studio" : `${home.bedrooms} bed`}</li>
          <li><Bath size={16} /> {home.bathrooms} bath</li>
          <li><Scaling size={15} /> {home.area.toLocaleString("en-AE")} sq ft</li>
        </ul>
        <div className="card-bottom">
          <div><span className="currency">AED</span> <strong>{formatRent(home.rentFils)}</strong><span className="period"> / month</span>
            {home.representative && <span className="card-rate-note">Illustrative rate</span>}</div>
          <CompareButton id={home.id} />
        </div>
      </div>
    </article>
  );
}

export function HomesGrid({ homes }: { homes: HomeSummary[] }) {
  return <div className="homes-grid">{homes.map((home) => <HomeCard key={home.id} home={home} />)}</div>;
}

export function EmptyHomes({ title, description, link = "/properties", label = "Explore properties" }: {
  title: string; description: string; link?: string; label?: string;
}) {
  return <div className="empty-panel"><h2>{title}</h2><p>{description}</p>
    <Link className="button button-navy" href={link}>{label} <ArrowUpRight size={16} /></Link></div>;
}
