# My Room Holiday Homes Rental

A public demonstration for furnished monthly rentals in Al Quoz. Listing images, sample prices and availability are illustrative. Staff work with simulated enquiries and sample contacts.

## Local development

Use Node.js 24, Corepack and PostgreSQL. Copy `.env.example` to `.env.local`, set the database URL and Better Auth origin, and supply a random auth secret and two separate staff passwords. Keep environment files private.

```sh
corepack pnpm install
corepack pnpm db:migrate
corepack pnpm db:seed
corepack pnpm dev
```

The seed creates the demo catalogue and staff accounts `manager@example.com` and `enquiries@example.com`. The configured passwords are used when accounts are first created. Uploaded photos use local private storage during local development when S3 is unconfigured.

Run `corepack pnpm db:seed --catalogue-only` to add any missing sample homes without modifying existing listings or staff accounts. The expanded catalogue contains 19 illustrative listings.

## Vercel client preview

Use a dedicated Vercel project on a team eligible for commercial previews and a **Neon Free** project in AWS Ohio. The Vercel configuration places the application functions in Cleveland near the database. The private Neon Object Storage bucket `listing-media` serves manager-uploaded photos through the application's access-checked media route.

Apply the SQL migrations and run the seed against the isolated demo database before deploying. Set the pooled `DATABASE_URL`, `BETTER_AUTH_SECRET` and the `S3_*` variables from `.env.example` in Vercel's **Preview** environment. Set `ENABLE_EXPERIMENTAL_COREPACK=1` for the pinned pnpm version. For the unique deployment URL, the app uses Vercel's `VERCEL_URL` as its auth and upload origin. Set `BETTER_AUTH_URL` explicitly when using a stable preview hostname, and test through that origin.

Keep database migration credentials, staff seed passwords and local dotenv files outside the deployed runtime. Open the deployed preview in a fresh browser to verify guest access, then exercise both staff roles and a photo upload before sharing the URL.

The homepage is prerendered using the demo catalogue, so the configured database must be reachable at build time. Saving a listing or adding a photo refreshes the cached homepage.

## Verification

```sh
corepack pnpm check
corepack pnpm build
corepack pnpm exec playwright install chromium
corepack pnpm test
```

Browser tests default to `http://localhost:4309`. Start the app on that port and use the same origin for Better Auth, or set `TEST_BASE_URL`. Set `TEST_ENV_FILE` to load the staff test credentials and `CHROMIUM_PATH` to use an installed Chromium binary. Tests create sample enquiries and a temporary listing that is archived at the end. Run them against a disposable or dedicated demo environment.

Search indexing is enabled for the homepage on the production Vercel hostname. Other demo routes and preview deployments are excluded from indexing.

Production bookings, real inventory and rates, live outbound communications, broader search indexing and migration of the current public domain follow client approval.
