import { createHmac } from "node:crypto";
import { lt, sql } from "drizzle-orm";
import { database } from "@/db";
import { requestLimits } from "@/db/schema";

export async function allowRequest(scope: string, headers: Headers, max: number) {
  const forwardedFor = process.env.VERCEL === "1"
    ? headers.get("x-vercel-forwarded-for") ?? headers.get("x-forwarded-for")
    : headers.get("x-forwarded-for");
  const address = forwardedFor?.split(",").at(-1)?.trim() || "local";
  const key = createHmac("sha256", process.env.BETTER_AUTH_SECRET ?? "")
    .update(scope + ":" + address).digest("hex");
  const window = Math.floor(Date.now() / 600_000);
  const db = database();

  await db.delete(requestLimits).where(lt(requestLimits.window, window - 6));
  const [result] = await db.insert(requestLimits).values({ key, window, hits: 1 })
    .onConflictDoUpdate({
      target: [requestLimits.key, requestLimits.window],
      set: { hits: sql`least(${requestLimits.hits} + 1, ${max + 1})` },
    }).returning({ hits: requestLimits.hits });
  return result.hits <= max;
}
