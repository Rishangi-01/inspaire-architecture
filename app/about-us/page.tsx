import { Suspense } from "react";
import AboutHero from "@/components/about-us/AboutHero";
import AboutSection from "@/components/about-us/AboutSection";
import FeaturesSection from "@/components/about-us/FeaturesSection";
import MaterialsSection from "@/components/about-us/MaterialsSection";
import TeamSection from "@/components/home/TeamSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";

export default function AboutUs() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <AboutHero />
      <AboutSection />
      <FeaturesSection />   
      <MaterialsSection />
      <Suspense fallback={<div aria-hidden className="min-h-[600px] bg-[#f7f7f7]" />}>
        <TestimonialsSection />
      </Suspense>
      <TeamSection />
    </div>
  );
}
