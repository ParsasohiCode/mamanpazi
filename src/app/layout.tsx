import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Fraunces, Inter, Vazirmatn } from "next/font/google";
import { Providers } from "@/components/layout/Providers";
import { siteDescription, siteName, siteUrl } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — Homemade Persian Flavor`,
    template: `%s · ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    alternateLocale: "fa_IR",
    url: siteUrl,
    siteName,
    title: `${siteName} — Homemade Persian Flavor`,
    description: siteDescription,
  },
  keywords: [
    "Persian food",
    "Iranian pantry",
    "saffron",
    "homemade",
    "Canada",
    "Mamanpaz",
  ],
  twitter: {
    card: "summary_large_image",
    title: `${siteName} — Homemade Persian Flavor`,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#fff3e6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${fraunces.variable} ${inter.variable} ${vazirmatn.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla cz-shortcut-listen) mutate <body> before React hydrates — harmless, not a deploy blocker */}
      <body
        className="flex min-h-full flex-col bg-bg-cream text-foreground"
        suppressHydrationWarning
      >
        <Script
          id="lang-pending-boot"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem("mamanpazi-locale-chosen")!=="1"){document.documentElement.classList.add("lang-pending");}}catch(e){document.documentElement.classList.add("lang-pending");}})();`,
          }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
