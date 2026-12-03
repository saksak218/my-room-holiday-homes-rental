"use client";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <section className="wrap section"><div className="empty-panel"><h2>We couldn’t load this page.</h2><p>Give it a moment, then try again.</p><Button onClick={reset}>Try again</Button></div></section>;
}
