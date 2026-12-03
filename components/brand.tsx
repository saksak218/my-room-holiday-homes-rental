import { House } from "lucide-react";
import Link from "next/link";

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link className={footer ? "brand brand-footer" : "brand"} href="/" aria-label="My Room Holiday Homes home">
      <span className="brand-mark" aria-hidden="true"><House size={31} strokeWidth={2.1} /></span>
      <span><strong>MY ROOM</strong><small>HOLIDAY HOMES</small></span>
    </Link>
  );
}
