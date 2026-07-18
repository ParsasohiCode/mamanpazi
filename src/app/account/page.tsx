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
        <div className="mf-page">
          <div className="h-10 w-48 animate-pulse rounded bg-limoo/10" />
        </div>
      }
    >
      <AccountPageContent />
    </Suspense>
  );
}
