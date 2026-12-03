import { ArrowUpRight, Clock3, MapPin } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { MobileMenu } from "@/components/mobile-menu";
import { Brand } from "@/components/brand";
import { CompareTray, HydrateStays, StayLinks } from "@/components/stay-controls";
import { Button } from "@/components/ui/button";

const mainLinks = [
  ["Explore properties", "/properties"], ["Monthly stays", "/monthly-stays"],
  ["Neighbourhoods", "/neighbourhoods"], ["About us", "/about"],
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
          <div className="footer-brand"><Brand footer /><p>Furnished homes for settling into Dubai.</p></div>
          <div><h2>Explore</h2><Link prefetch={false} href="/properties">All properties</Link><Link prefetch={false} href="/monthly-stays">Monthly stays</Link><Link prefetch={false} href="/neighbourhoods">Neighbourhoods</Link><Link prefetch={false} href="/recently-viewed">Recently viewed</Link></div>
          <div><h2>My Room</h2><Link prefetch={false} href="/about">About us</Link><Link prefetch={false} href="/agents">Rental team</Link><Link prefetch={false} href="/journal">Journal</Link><Link prefetch={false} href="/faq">FAQs</Link></div>
          <div><h2>Information</h2><Link prefetch={false} href="/contact">Contact us</Link><Link prefetch={false} href="/privacy">Preview privacy</Link><Link prefetch={false} href="/terms">Preview terms</Link><Link prefetch={false} href="/admin">Staff access</Link></div>
        </div>
        <div className="wrap footer-bottom"><span>© {new Date().getFullYear()} My Room Holiday Homes Rental</span><span><MapPin size={15} /> Dubai, UAE</span><span><Clock3 size={15} /> Client demonstration</span></div>
      </footer>
      <CompareTray />
    </>
  );
}
