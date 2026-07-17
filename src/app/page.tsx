import { CategoryTeasers } from "@/components/home/CategoryTeasers";
import { HeroSection } from "@/components/home/HeroSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Newsletter } from "@/components/home/Newsletter";
import { Testimonials } from "@/components/home/Testimonials";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryTeasers />
      <HowItWorks />
      <Testimonials />
      <Newsletter />
    </>
  );
}
