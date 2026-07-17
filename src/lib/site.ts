/** Public site URL — set in Vercel as NEXT_PUBLIC_SITE_URL (no trailing slash). */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://mamanpazi.ca";

export const siteName = "Mamanpazi";

export const siteDescription =
  "Storytelling e-commerce for Iranian home-cooked food and pantry ingredients, shipping across Canada.";
