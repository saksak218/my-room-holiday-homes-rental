"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function SignInForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  return <form className="form-stack" onSubmit={async (event) => {
    event.preventDefault();
    setPending(true);
    setError("");
    const fields = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/auth/sign-in/email", {
        method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: fields.get("email"), password: fields.get("password") }),
      });
      if (!response.ok) {
        setError(response.status === 429 ? "Too many attempts. Try again in a few minutes." :
          response.status === 401 ? "The email or password did not match." : "Sign-in is temporarily unavailable. Please try again.");
        return;
      }
      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Sign-in could not be completed. Please try again.");
    } finally {
      setPending(false);
    }
  }}>
    <label className="field">Staff email<input name="email" type="email" autoComplete="username" required /></label>
    <label className="field">Password<input name="password" type="password" autoComplete="current-password" required /></label>
    {error && <p className="error-text" role="alert">{error}</p>}
    <Button type="submit" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</Button>
  </form>;
}

export function SignOutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  return <><Button size="sm" variant="outline" disabled={pending} onClick={async () => {
    setPending(true);
    try {
      const response = await fetch("/api/auth/sign-out", { method: "POST" });
      if (!response.ok) throw new Error("Sign out failed");
      router.replace("/admin/sign-in");
      router.refresh();
    } catch {
      setError("Sign-out was interrupted. Try again.");
      setPending(false);
    }
  }}>{pending ? "Signing out…" : "Sign out"}</Button>{error && <span className="error-text" role="alert">{error}</span>}</>;
}
