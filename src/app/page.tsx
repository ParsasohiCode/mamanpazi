import { CategoryTeasers } from "@/components/home/CategoryTeasers";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeComforts } from "@/components/home/HomeComforts";
import { HowItWorks } from "@/components/home/HowItWorks";
import { MadeWithLove } from "@/components/home/MadeWithLove";
import { Newsletter } from "@/components/home/Newsletter";
import { Occasions } from "@/components/home/Occasions";
import { PopularDishes } from "@/components/home/PopularDishes";
import { Testimonials } from "@/components/home/Testimonials";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HomeComforts />
      <PopularDishes />
      <CategoryTeasers />
      <HowItWorks />
      <Occasions />
      <MadeWithLove />
      <Testimonials />
      <Newsletter />
    </>
  );
}
