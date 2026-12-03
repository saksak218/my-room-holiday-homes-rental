import type { ReactNode } from "react";
import { SiteShell } from "@/components/site-shell";

export const dynamic = "force-dynamic";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
