export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://portfolio-six-gold-3soij75zbk.vercel.app"
).replace(/\/+$/, "");

export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
