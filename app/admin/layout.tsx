import type { ReactNode } from "react";
import { requirePreview } from "@/lib/access";

export const metadata = { title: "Staff workspace", robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: ReactNode }) {
  await requirePreview();
  return children;
}
