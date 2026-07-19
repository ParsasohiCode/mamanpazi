import type { Metadata } from "next";
import { AboutPageContent } from "@/components/about/AboutPageContent";

export const metadata: Metadata = {
  title: "Our Story",
  description: "The Mamanpaz kitchen — Persian homemade flavor that travels across Canada.",
};

export default function AboutPage() {
  return <AboutPageContent />;
}
