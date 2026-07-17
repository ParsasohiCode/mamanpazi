import type { Metadata } from "next";
import { Fraunces, Inter, Vazirmatn } from "next/font/google";
import { Providers } from "@/components/layout/Providers";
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
  title: {
    default: "Mamanpazi — Homemade Persian Flavor",
    template: "%s · Mamanpazi",
  },
  description:
    "Storytelling e-commerce for Iranian home-cooked food and pantry ingredients, shipping across Canada.",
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
      <body className="flex min-h-full flex-col bg-bg-cream text-foreground">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
