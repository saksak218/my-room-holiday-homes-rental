"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

export function MobileMenu({ links }: { links: string[][] }) {
  const menu = useRef<HTMLDetailsElement>(null);
  return <details className="mobile-nav" ref={menu}>
    <summary className="icon-button" aria-label="Open navigation"><Menu size={22} /></summary>
    <nav aria-label="Mobile">
      {[...links, ["Contact us", "/contact"]].map(([label, href]) => <Link key={href} href={href}
        onClick={() => { if (menu.current) menu.current.open = false; }}>{label}</Link>)}
      <Link href="/compare" className="mobile-compare"
        onClick={() => { if (menu.current) menu.current.open = false; }}>Compare homes</Link>
    </nav>
  </details>;
}
