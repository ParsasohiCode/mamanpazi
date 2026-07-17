import type { Metadata } from "next";
import { Suspense } from "react";
import { AccountPageContent } from "@/components/account/AccountPageContent";

export const metadata: Metadata = {
  title: "Account",
  description:
    "Your Mamanpazi orders, addresses, favorites, and kitchen preferences.",
};

export default function AccountPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 pb-28 pt-28 md:px-8 md:pt-32">
          <div className="h-10 w-48 animate-pulse rounded bg-limoo/10" />
        </div>
      }
    >
      <AccountPageContent />
    </Suspense>
  );
}
