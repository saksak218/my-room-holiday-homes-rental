"use client";
import { ArrowRight } from "lucide-react";
import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { unlockPreview } from "./actions";

export function ReviewForm({ returnTo }: { returnTo: string }) {
  const [error, action, pending] = useActionState(unlockPreview, "");
  return <form action={action} className="form-stack">
    <input type="hidden" name="returnTo" value={returnTo} />
    <label className="field">Review passphrase<input name="passphrase" type="password" required maxLength={200} autoComplete="current-password" aria-invalid={Boolean(error)} aria-describedby={error ? "review-error" : undefined} /></label>
    {error && <p className="error-text" id="review-error" role="alert">{error}</p>}
    <Button type="submit" disabled={pending}>{pending ? "Checking…" : "Open preview"} <ArrowRight size={17} /></Button>
  </form>;
}
