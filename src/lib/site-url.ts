/**
 * Resolves the public site address (an origin such as https://www.example.com).
 * Pure and dependency-free so it can be tested on its own.
 *
 * Order: NEXT_PUBLIC_SITE_URL, then the host Vercel publishes for a production deployment
 * (VERCEL_PROJECT_PRODUCTION_URL), then the local development address.
 * A value that is not a valid http(s) address is ignored, never trusted.
 */
export const DEV_SITE_URL = "http://localhost:3000";

export interface SiteUrlEnv {
  NEXT_PUBLIC_SITE_URL?: string;
  VERCEL_PROJECT_PRODUCTION_URL?: string;
}

function toOrigin(value: string | undefined): string | undefined {
  const text = value?.trim();
  if (!text) return undefined;
  // Any scheme other than http(s) (ftp:, javascript:, ...) is rejected; "host:3000" is a host with a port, not a scheme.
  if (/^[a-z][a-z0-9+.-]*:(?!\d)/i.test(text) && !/^https?:\/\//i.test(text)) return undefined;
  try {
    const url = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`);
    return url.protocol === "https:" || url.protocol === "http:" ? url.origin : undefined;
  } catch {
    return undefined;
  }
}

export function resolveSiteUrl(env: SiteUrlEnv): { url: string; configured: boolean } {
  const explicit = toOrigin(env.NEXT_PUBLIC_SITE_URL);
  if (explicit) return { url: explicit, configured: true };
  const vercel = toOrigin(env.VERCEL_PROJECT_PRODUCTION_URL);
  if (vercel) return { url: vercel, configured: true };
  return { url: DEV_SITE_URL, configured: false };
}
