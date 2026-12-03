import { ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { MobileMenu } from "@/components/mobile-menu";
import { Brand } from "@/components/brand";
import { CompareTray, HydrateStays, StayLinks } from "@/components/stay-controls";
import { Button } from "@/components/ui/button";

const mainLinks = [
  ["Find a home", "/properties"], ["Monthly stays", "/monthly-stays"],
  ["Neighbourhoods", "/neighbourhoods"], ["Journal", "/journal"],
];

const footerGroups = [
  { title: "Explore", links: [
    ["All properties", "/properties"], ["Monthly stays", "/monthly-stays"],
    ["Neighbourhoods", "/neighbourhoods"], ["Recently viewed", "/recently-viewed"],
  ] },
  { title: "My Room", links: [
    ["About us", "/about"], ["Rental team", "/agents"], ["Journal", "/journal"], ["FAQs", "/faq"],
  ] },
  { title: "Help & policies", links: [
    ["Contact us", "/contact"], ["Preview privacy", "/privacy"], ["Preview terms", "/terms"], ["Staff access", "/admin"],
  ] },
];

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <HydrateStays />
      <header className="site-header">
        <div className="wrap header-inner">
          <Brand />
          <nav aria-label="Main" className="desktop-nav">
            {mainLinks.map(([label, href]) => <Link prefetch={false} key={href} href={href}>{label}</Link>)}
          </nav>
          <div className="header-actions">
            <StayLinks />
            <Button asChild size="sm" variant="navy" className="header-contact"><Link prefetch={false} href="/contact">Contact us <ArrowUpRight size={14} /></Link></Button>
            <MobileMenu links={mainLinks} />
          </div>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="footer">
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <Brand footer />
            <p>Furnished studios and apartments for monthly stays in Dubai.</p>
            <span className="footer-location"><MapPin size={16} aria-hidden="true" /> Al Quoz, Dubai</span>
          </div>
          <nav className="footer-links" aria-label="Footer">
            {footerGroups.map(({ title, links }) => (
              <div key={title}>
                <h2>{title}</h2>
                <ul>{links.map(([label, href]) => (
                  <li key={href}><Link prefetch={false} href={href}>{label}</Link></li>
                ))}</ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="wrap footer-bottom">
          <span>© {new Date().getFullYear()} My Room Holiday Homes Rental</span>
          <span>Client demonstration</span>
        </div>
      </footer>
      <CompareTray />
    </>
  );
}
