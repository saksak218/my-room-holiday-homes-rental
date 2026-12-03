"use client";

import { SlidersHorizontal } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Modal } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function FilterPanel({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  return <>
    <aside className="filters desktop-filters" aria-label="Property filters">
      <h2 className="filter-title"><SlidersHorizontal size={17} /> Filters</h2>
      {children}
    </aside>
    <div className="mobile-filters">
      <Button variant="outline" onClick={() => setOpen(true)}><SlidersHorizontal size={17} /> Filter homes</Button>
      <Modal open={open} onOpenChange={setOpen} title="Filter homes">
        <div onSubmit={(event) => {
          if (!(event.target instanceof HTMLFormElement)) return;
          event.preventDefault();
          const query = new URLSearchParams();
          for (const [key, value] of new FormData(event.target)) {
            if (typeof value === "string" && value) query.set(key, value);
          }
          setOpen(false);
          router.push("/properties" + (query.size ? "?" + query : ""));
        }}>{children}</div>
      </Modal>
    </div>
  </>;
}
