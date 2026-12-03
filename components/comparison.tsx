"use client";

import { Link2, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import type { HomeSummary } from "@/lib/catalogue";
import { formatRent } from "@/lib/site";
import { EmptyHomes, photoUrl } from "@/components/home-card";
import { comparePath, useStays } from "@/components/stay-store";
import { Button } from "@/components/ui/button";

const unknown = "To be confirmed";
const rows: { label: string; value: (home: HomeSummary) => string }[] = [
  { label: "Monthly rent", value: (home) => `AED ${formatRent(home.rentFils)} / month` },
  { label: "Location", value: (home) => home.community.name },
  { label: "Bedrooms", value: (home) => home.bedrooms ? String(home.bedrooms) : "Studio" },
  { label: "Bathrooms", value: (home) => String(home.bathrooms) },
  { label: "Capacity", value: (home) => `${home.capacity} guests` },
  { label: "Floor area", value: (home) => `${home.area.toLocaleString("en-AE")} sq ft` },
  { label: "Included", value: (home) => [...home.inclusions].sort().join(", ") || unknown },
  { label: "Excluded", value: (home) => [...home.exclusions].sort().join(", ") || unknown },
  { label: "Separate charges", value: (home) => [...home.separateCharges].sort().join(", ") || unknown },
  { label: "Amenities", value: (home) => home.amenities.map(({ amenity }) => amenity.name).sort().join(", ") || unknown },
];

export function CompareFromDevice() {
  const router = useRouter();
  const selected = useStays((state) => state.compared);
  useEffect(() => { if (selected.length) router.replace(comparePath(selected)); }, [router, selected]);
  return <EmptyHomes title="Start a comparison." description="Choose Compare on up to four homes to see their monthly prices and amenities together." />;
}

export function Comparison({ homes, missing }: { homes: HomeSummary[]; missing: number }) {
  const [differences, setDifferences] = useState(false);
  const [sharing, setSharing] = useState("");
  const [status, setStatus] = useState("");
  const router = useRouter();
  const visibleRows = differences ? rows.filter((row) => new Set(homes.map(row.value)).size > 1) : rows;
  const ids = homes.map((home) => home.id);

  function remove(id: string) {
    const state = useStays.getState();
    if (state.compared.includes(id)) state.toggleCompare(id);
    const next = ids.filter((value) => value !== id);
    router.replace(next.length ? comparePath(next) : "/compare?homes=");
  }

  async function share() {
    const url = new URL(comparePath(ids), location.origin).toString();
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Comparison link copied.");
    } catch {
      setSharing(url);
      setStatus("Copy the link from the field below.");
    }
  }

  if (!homes.length) return <EmptyHomes title="No homes to compare." description={missing ? "The linked homes are no longer in the published catalogue." : "Add homes from the catalogue to compare them here."} />;
  return <>
    {missing > 0 && <p className="notice">Some homes in this comparison have been removed from the published catalogue.</p>}
    <p className="notice">Representative listings show sample rates and inclusions. Confirm current terms with the rental team.</p>
    <div className="compare-toolbar">
      <label><input type="checkbox" checked={differences} disabled={homes.length < 2} onChange={(event) => setDifferences(event.target.checked)} />Show differences</label>
      <Button variant="outline" onClick={share}><Link2 size={17} /> Share comparison</Button>
    </div>
    <p role="status" className="fine-print mb-2">{status}</p>
    {sharing && <label className="field mb-3">Shareable comparison link<input value={sharing} readOnly onFocus={(event) => event.target.select()} /></label>}
    <div className="compare-scroll" tabIndex={0} role="region" aria-label="Scrollable property comparison">
      <table className="compare-table" style={{ "--columns": homes.length } as CSSProperties}>
        <caption className="sr-only">Compare selected furnished homes</caption>
        <thead><tr><th scope="col">Home details</th>{homes.map((home) => <th scope="col" key={home.id}>
          {home.photos[0] && <figure><Image src={photoUrl(home.photos[0])} alt="" fill sizes="230px" unoptimized={!home.photos[0].source.startsWith("/images/")} /></figure>}
          <div className="compare-header-line"><Link href={`/properties/${home.slug}`}>{home.title}</Link>
            <button className="icon-button" type="button" onClick={() => remove(home.id)} aria-label={`Remove ${home.title} from comparison`}><X size={17} /></button>
          </div>
        </th>)}</tr></thead>
        <tbody>{visibleRows.map((row) => <tr key={row.label}><th scope="row">{row.label}</th>{homes.map((home) => <td key={home.id}>{row.value(home)}</td>)}</tr>)}
          {!visibleRows.length && <tr><th scope="row">Differences</th><td colSpan={homes.length}>The selected homes match on all displayed details.</td></tr>}
        </tbody>
      </table>
    </div>
  </>;
}
