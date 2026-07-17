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
        duration={4200}
        visibleToasts={4}
        gap={10}
        toastOptions={{
          unstyled: true,
          classNames: {
            toast: "bg-transparent border-none shadow-none p-0",
          },
        }}
      />
    </SmoothScroll>
  );
}
