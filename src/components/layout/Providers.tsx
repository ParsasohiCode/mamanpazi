"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Toaster } from "sonner";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { BrandLoader } from "./BrandLoader";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { LanguageGate } from "./LanguageGate";
import { RequestOverlay } from "./RequestOverlay";
import { SmoothScroll } from "./SmoothScroll";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <ProvidersInner>{children}</ProvidersInner>
    </LanguageProvider>
  );
}

function ProvidersInner({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  return (
    <SmoothScroll>
      {!isAdmin ? (
        <>
          <BrandLoader />
          <LanguageGate />
          <RequestOverlay />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </>
      ) : (
        <>
          <RequestOverlay />
          <div className="flex-1">{children}</div>
        </>
      )}
      <Toaster
        position="bottom-center"
        duration={4000}
        toastOptions={{
          duration: 4000,
          style: {
            ["--toast-duration" as string]: "4000ms",
          },
          classNames: {
            toast:
              "bg-bg-charcoal text-bg-cream border-none shadow-lift rounded-xl overflow-hidden",
            title: "text-bg-cream",
            description: "text-bg-cream/70",
            actionButton: "bg-saffron text-bg-charcoal font-medium rounded-lg",
          },
        }}
      />
    </SmoothScroll>
  );
}
