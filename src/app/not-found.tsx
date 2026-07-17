import type { Metadata } from "next";
import { StatusPage } from "@/components/layout/StatusPage";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <StatusPage
      code="404"
      title="This page isn't on the menu"
      description="The link may be stale, or the dish moved to another shelf. Head back to the pantry and browse what's in stock."
      action={{ label: "Back to home", href: "/" }}
    />
  );
}
