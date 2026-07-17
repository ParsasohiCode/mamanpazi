import type { Metadata } from "next";
import { ContactPageContent } from "@/components/contact/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to the Mamanpazi kitchen — orders, spices, and recipe memories.",
};

export default function ContactPage() {
  return <ContactPageContent />;
}
