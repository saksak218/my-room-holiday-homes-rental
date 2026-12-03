"use client";

import { useEffect, useState } from "react";
import type { HomeSummary } from "@/lib/catalogue";
import { EmptyHomes, HomesGrid } from "@/components/home-card";
import { useStays } from "@/components/stay-store";
import { Button } from "@/components/ui/button";

type Result = { homes: HomeSummary[]; missing: number };

export function DeviceHomes({ kind }: { kind: "saved" | "viewed" }) {
  const ids = useStays((state) => state[kind]);
  const clear = useStays((state) => state.clearViewed);
  const key = ids.join(",");
  const [response, setResponse] = useState<{ forKey: string; result: Result | null } | null>(null);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!key) return;
    const controller = new AbortController();
    fetch("/api/shortlist?ids=" + encodeURIComponent(key), { signal: controller.signal })
      .then(async (reply) => {
        if (!reply.ok) throw new Error("Shortlist request failed.");
        setResponse({ forKey: key, result: await reply.json() });
      }).catch(() => { if (!controller.signal.aborted) setResponse({ forKey: key, result: null }); });
    return () => controller.abort();
  }, [key, attempt]);
  if (!key) return <EmptyHomes
    title={kind === "saved" ? "You haven’t saved any homes yet." : "You haven’t viewed any homes yet."}
    description={kind === "saved" ? "Tap the heart on a listing to keep it here." : "Open a listing to see it here on this device."} />;
  if (response?.forKey !== key) return <p role="status">Loading homes…</p>;
  if (!response.result) return <div className="empty-panel"><h2>We couldn’t load these homes.</h2><Button onClick={() => { setResponse(null); setAttempt((value) => value + 1); }}>Try again</Button></div>;
  return <>
    {kind === "viewed" && <Button className="mb-3" variant="outline" onClick={clear}>Clear viewing history</Button>}
    {response.result.missing > 0 && <p className="notice">Some of these homes are no longer available in the preview catalogue.</p>}
    {response.result.homes.length ? <HomesGrid homes={response.result.homes} /> : <EmptyHomes title="There are no published homes in this list." description="Explore the catalogue to find other options." />}
  </>;
}
