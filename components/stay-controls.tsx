"use client";

import { ArrowLeftRight, ArrowRight, Heart, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import { maxComparison } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { useStays } from "@/components/stay-store";
import { comparePath } from "@/lib/site";

const MotionTray = dynamic(() => import("@/components/motion-tray"), { ssr: false });

export function HydrateStays() {
  useEffect(() => { void useStays.persist.rehydrate(); }, []);
  return null;
}

export function StayLinks() {
  const compared = useStays((state) => state.compared);
  const saved = useStays((state) => state.saved);
  return (
    <div className="stay-links">
      <Link prefetch={false} href="/saved" className="icon-button" aria-label={`Saved homes (${saved.length})`}><Heart size={19} /></Link>
      <Link prefetch={false} href={comparePath(compared)} className="icon-button compare-nav" aria-label={`Compare homes (${compared.length})`}>
        <ArrowLeftRight size={19} />
        {compared.length > 0 && <span aria-hidden="true">{compared.length}</span>}
      </Link>
    </div>
  );
}

export function SaveButton({ id, floating = false }: { id: string; floating?: boolean }) {
  const saved = useStays((state) => state.saved.includes(id));
  const toggle = useStays((state) => state.toggleSaved);
  return (
    <button type="button" className={floating ? "save-float icon-button" : "icon-button bordered"}
      aria-label={saved ? "Remove from saved homes" : "Save home"} aria-pressed={saved} onClick={() => toggle(id)}>
      <Heart size={18} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}

export function CompareButton({ id }: { id: string }) {
  const included = useStays((state) => state.compared.includes(id));
  const full = useStays((state) => state.compared.length >= maxComparison);
  const toggle = useStays((state) => state.toggleCompare);
  const [status, setStatus] = useState("");
  return (
    <>
      <button type="button" className="compare-button" aria-pressed={included} onClick={() => {
        if (!included && full) {
          setStatus("The comparison is full. Remove a home to add another.");
          return;
        }
        toggle(id);
        setStatus(included ? "Home removed from comparison." : "Home added to comparison.");
      }}>
        <ArrowLeftRight size={15} /> {included ? "Added" : "Compare"}
      </button>
      <span className="sr-only" role="status">{status}</span>
    </>
  );
}

export function CompareTray() {
  const selected = useStays((state) => state.compared);
  const clear = useStays((state) => state.clearCompare);
  const pathname = usePathname();
  if (!selected.length || pathname === "/compare") return null;
  return (
    <MotionTray>
      <span><strong>{selected.length} of {maxComparison}</strong> homes selected</span>
      <Button asChild size="sm"><Link prefetch={false} href={comparePath(selected)}>Compare <ArrowRight size={15} /></Link></Button>
      <button type="button" className="icon-button" aria-label="Clear comparison" onClick={clear}><X size={17} /></button>
    </MotionTray>
  );
}

export function TrackView({ id }: { id: string }) {
  useEffect(() => {
    void useStays.persist.rehydrate().then(() => useStays.getState().trackViewed(id));
  }, [id]);
  return null;
}
