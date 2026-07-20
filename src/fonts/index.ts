import localFont from "next/font/local";

/**
 * Self-hosted variable fonts — no Google Fonts network call at build/dev time.
 * Needed for networks that block fonts.googleapis.com (and for offline/reliable CI).
 */
export const fraunces = localFont({
  src: "./fraunces-latin-wght-normal.woff2",
  variable: "--font-fraunces",
  display: "swap",
  weight: "100 900",
  fallback: ["Georgia", "serif"],
});

export const inter = localFont({
  src: "./inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
  fallback: ["system-ui", "sans-serif"],
});

/** Arabic/Persian glyphs; Latin in FA mode falls through to Inter via the CSS stack. */
export const vazirmatn = localFont({
  src: "./vazirmatn-arabic-wght-normal.woff2",
  variable: "--font-vazirmatn",
  display: "swap",
  weight: "100 900",
  fallback: ["Tahoma", "sans-serif"],
});
