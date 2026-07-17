import type { Metadata } from "next";
import { AccountPageContent } from "@/components/account/AccountPageContent";

export const metadata: Metadata = {
  title: "Account",
  description: "Your Mamanpazi orders, profile, and preferences.",
};

export default function AccountPage() {
  return <AccountPageContent />;
}
