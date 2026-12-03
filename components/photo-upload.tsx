"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function PhotoUpload({ listingId }: { listingId: string }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [pending, setPending] = useState(false);
  return <form className="form-stack" onSubmit={async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setError("");
    setSuccess(false);
    setPending(true);
    try {
      const fields = new FormData(form);
      fields.set("listingId", listingId);
      const response = await fetch("/api/uploads", { method: "POST", body: fields });
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        setError(result.error ?? "This photo could not be added.");
        return;
      }
      form.reset();
      setSuccess(true);
      router.refresh();
    } catch {
      setError("The upload was interrupted. Please try again.");
    } finally {
      setPending(false);
    }
  }}>
    <p className="fine-print">Upload JPEG, PNG or WebP up to 3 MB. Use photos cleared for the demo.</p>
    <label className="field">Photo<input type="file" name="photo" accept="image/jpeg,image/png,image/webp" required /></label>
    <label className="field">Photo description<input name="alt" minLength={5} maxLength={180} required /></label>
    {error && <p className="error-text" role="alert">{error}</p>}
    {success && <p className="success-panel" role="status">Photo added.</p>}
    <Button type="submit" disabled={pending}>{pending ? "Uploading…" : "Add photo"}</Button>
  </form>;
}
