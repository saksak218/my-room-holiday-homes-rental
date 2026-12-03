export function appOrigin() {
  const configuredUrl = process.env.BETTER_AUTH_URL;
  if (configuredUrl) return new URL(configuredUrl).origin;

  const deployment = process.env.VERCEL_URL;
  return deployment ? `https://${deployment}` : undefined;
}
