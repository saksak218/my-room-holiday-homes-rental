import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const shared = globalThis as typeof globalThis & { demoPool?: Pool };

export function database() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
  shared.demoPool ??= new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 4,
    idleTimeoutMillis: 15_000,
    connectionTimeoutMillis: 10_000,
  });
  return drizzle(shared.demoPool, { schema });
}

export async function closeDatabase() {
  await shared.demoPool?.end();
  shared.demoPool = undefined;
}
