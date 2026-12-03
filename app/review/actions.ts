"use server";

import { createHash, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { allowRequest } from "@/lib/rate-limit";
import { previewCookie, previewDuration, safeReturnPath, signPreview } from "@/lib/preview-token";

export async function unlockPreview(_: string, data: FormData) {
  const submitted = data.get("passphrase");
  const expected = process.env.DEMO_REVIEW_PASSPHRASE;
  if (!expected || expected.length < 12) return "Review access has not been configured.";
  if (typeof submitted !== "string" || submitted.length > 200) return "Enter the review passphrase.";
  try {
    if (!(await allowRequest("preview", await headers(), 12))) return "Too many attempts. Try again in a few minutes.";
  } catch (error) {
    console.error("review_rate_limit_unavailable", error instanceof Error ? error.name : "UnknownError");
    return "Review access is temporarily unavailable. Please try again.";
  }
  const digest = (value: string) => createHash("sha256").update(value).digest();
  if (!timingSafeEqual(digest(submitted), digest(expected))) return "That passphrase did not match.";
  const token = await signPreview();
  if (!token) return "Review access has not been configured.";
  (await cookies()).set(previewCookie, token, {
    httpOnly: true, sameSite: "lax", path: "/", maxAge: previewDuration,
    secure: process.env.NODE_ENV === "production",
  });
  redirect(safeReturnPath(String(data.get("returnTo") ?? "/")));
}
