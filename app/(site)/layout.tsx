import type { ReactNode } from "react";
import { SiteShell } from "@/components/site-shell";
import { requirePreview } from "@/lib/access";

export default async function PublicLayout({ children }: { children: ReactNode }) {
  await requirePreview();
  return <SiteShell>{children}</SiteShell>;
}
