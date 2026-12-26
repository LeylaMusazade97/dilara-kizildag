// The production domain is the www hostname configured in Vercel.
// Keep preview overrides for local/preview builds, but normalize all production aliases.
export const productionSiteUrl = "https://www.dilarakizildag.com";
const configured = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? productionSiteUrl);
const productionHosts = new Set([
  "dilarakizildag.com",
  "www.dilarakizildag.com",
  "dilara-kizildag-xr1l.vercel.app",
]);
export const siteUrl =
  process.env.VERCEL_ENV === "production" || productionHosts.has(configured.hostname)
    ? productionSiteUrl
    : configured.origin;
