/**
 * Brand illustrations bundled with the site (from the services content pack).
 * Used wherever a service has no uploaded image yet, so the hex collages and
 * cards always have artwork.
 */
const BY_SLUG: Record<string, string> = {
  "digitalization-audit": "01-digitalization-audit",
  "digital-transformation": "01-digitalization-audit",
  "web-development": "02-web-design-development",
  "web-design-development": "02-web-design-development",
  "mobile-apps": "03-mobile-app-development",
  "mobile-app-development": "03-mobile-app-development",
  erp: "04-erp-system-development",
  "erp-system-development": "04-erp-system-development",
  "branding-identity": "05-branding-identity",
  "custom-software": "06-graphics-ui-ux",
  "graphics-ui-ux": "06-graphics-ui-ux",
  "photography-videography": "07-photography-videography",
  "ai-solutions": "08-ai-solutions",
};

export const BRAND_IMAGES = [
  "01-digitalization-audit",
  "02-web-design-development",
  "03-mobile-app-development",
  "04-erp-system-development",
  "05-branding-identity",
  "06-graphics-ui-ux",
  "07-photography-videography",
  "08-ai-solutions",
].map((n) => `/images/services/${n}.jpg`);

export function serviceImage(s: { slug: string; image?: string | null }, index = 0): string {
  if (s.image) return s.image;
  const f = BY_SLUG[s.slug];
  return f ? `/images/services/${f}.jpg` : BRAND_IMAGES[index % BRAND_IMAGES.length];
}
