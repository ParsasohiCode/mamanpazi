import { CategoryTeasers } from "@/components/home/CategoryTeasers";
import { HeroSection } from "@/components/home/HeroSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { MadeWithLove } from "@/components/home/MadeWithLove";
import { Newsletter } from "@/components/home/Newsletter";
import { Occasions } from "@/components/home/Occasions";
import { ServicesIntro } from "@/components/home/ServicesIntro";
import { StickyCuisine } from "@/components/home/StickyCuisine";
import { Testimonials } from "@/components/home/Testimonials";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div className="content-auto">
        <ServicesIntro />
      </div>
      <StickyCuisine />
      <div className="content-auto">
        <Occasions />
        <CategoryTeasers />
        <HowItWorks />
        <MadeWithLove />
        <Testimonials />
        <Newsletter />
      </div>
    </>
  );
}
