export const previewCookie = "myroom_preview";
export const previewDuration = 60 * 60 * 8;
const encoder = new TextEncoder();

async function key() {
  const passphrase = process.env.DEMO_REVIEW_PASSPHRASE;
  const secret = process.env.BETTER_AUTH_SECRET;
  if (!passphrase || passphrase.length < 12 || !secret || secret.length < 32) return null;

  return crypto.subtle.importKey(
    "raw", encoder.encode(secret + ":myroom-review:" + passphrase),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"],
  );
}

export async function signPreview() {
  const signingKey = await key();
  if (!signingKey) return null;
  const value = String(Math.floor(Date.now() / 1000) + previewDuration) + "." + crypto.randomUUID();
  const signature = new Uint8Array(await crypto.subtle.sign("HMAC", signingKey, encoder.encode(value)));
  return value + "." + Array.from(signature, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function verifyPreview(token?: string) {
  if (!token || !/^\d{10}\.[0-9a-f-]{36}\.[0-9a-f]{64}$/.test(token)) return false;
  const [expires, nonce, signature] = token.split(".");
  if (Number(expires) <= Math.floor(Date.now() / 1000)) return false;
  const signingKey = await key();
  if (!signingKey) return false;

  const bytes = Uint8Array.from(signature.match(/../g) ?? [], (byte) => parseInt(byte, 16));
  return crypto.subtle.verify("HMAC", signingKey, bytes, encoder.encode(expires + "." + nonce));
}

export function safeReturnPath(value: string) {
  if (!value.startsWith("/") || value.startsWith("//") || /[\\\x00-\x1f]/.test(value)) return "/";
  const target = new URL(value, "https://preview.invalid");
  if (target.origin !== "https://preview.invalid" || target.pathname === "/review") return "/";
  return target.pathname + target.search;
}
