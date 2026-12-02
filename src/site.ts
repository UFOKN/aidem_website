export const SITE_NAME = "AidEM";
export const TAGLINE = "Deep AI Agents for Disaster and Emergency Mitigation";
export const PROTOTYPE_URL = "https://aidem-v2-web-3qadwea7va-uc.a.run.app";

// Prefixes internal links with `base` from astro.config.mjs, so the site
// keeps working if it's ever served from a subpath: url("/about").
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}${path}`;
}
