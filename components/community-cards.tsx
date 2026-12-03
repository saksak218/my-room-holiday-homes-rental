import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function CommunityCards({ communities }: { communities: { id: string; name: string; district: string; image: string }[] }) {
  return <div className="area-grid">{communities.map((area) => (
    <Link className="area-banner" key={area.id} href={`/neighbourhoods/${area.id}`}>
      <Image src={area.image} alt="" fill sizes="(max-width: 520px) 94vw, 46vw" />
      <div><span><small>{area.district}, Dubai</small><strong>{area.name}</strong></span><ArrowUpRight size={23} /></div>
    </Link>
  ))}</div>;
}
