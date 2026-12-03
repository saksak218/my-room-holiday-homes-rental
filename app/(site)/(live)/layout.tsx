import type { ReactNode } from "react";

export const dynamic = "force-dynamic";

export default function LiveLayout({ children }: { children: ReactNode }) {
  return children;
}
