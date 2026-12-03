import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { database } from "@/db";
import { account, session, user, verification } from "@/db/schema";
import { appOrigin } from "@/lib/app-origin";

export function createAuth(allowProvisioning = false) {
  const secret = process.env.BETTER_AUTH_SECRET;
  if (!secret || secret.length < 32) throw new Error("BETTER_AUTH_SECRET must be at least 32 characters");

  return betterAuth({
    appName: "My Room Holiday Homes",
    baseURL: appOrigin(),
    secret,
    database: drizzleAdapter(database(), {
      provider: "pg",
      schema: { user, account, session, verification },
    }),
    emailAndPassword: { enabled: true, disableSignUp: !allowProvisioning, minPasswordLength: 12 },
    user: { additionalFields: { role: { type: "string", required: true, input: false, defaultValue: "enquiry" } } },
    session: { expiresIn: 60 * 60 * 8, updateAge: 60 * 60 * 2 },
    rateLimit: { enabled: false },
  });
}

let instance: ReturnType<typeof createAuth> | undefined;

export function staffAuth() {
  return instance ??= createAuth();
}
