import type { Metadata } from "next";
import { CheckoutFlow } from "@/components/checkout/CheckoutFlow";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your Mamanpaz order — mock checkout for the pantry.",
};

export default function CheckoutPage() {
  return <CheckoutFlow />;
}
