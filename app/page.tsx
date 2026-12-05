import { Suspense } from "react";
import AboutSection from "@/components/home/AboutSection";
import BlogSection from "@/components/home/BlogSection";
import ContactSection from "@/components/home/ContactSection";
import FAQSection from "@/components/home/FAQSection";
import HeroSection from "@/components/home/HeroSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import ServicesSection from "@/components/home/ServicesSection";
import TeamSection from "@/components/home/TeamSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Suspense fallback={<div aria-hidden className="h-[680px] min-h-[600px] w-full bg-[#382C26] sm:h-[750px] lg:h-screen lg:min-h-[700px]" />}>
        <HeroSection />
      </Suspense>
      <AboutSection />
      <Suspense fallback={<div aria-hidden className="min-h-[700px] bg-[#382C26]" />}>
        <ProjectsSection />
      </Suspense>
      <WhyChooseUs />
      <ServicesSection />
      <TeamSection />
      <Suspense fallback={<div aria-hidden className="min-h-[600px] bg-[#f7f7f7]" />}>
        <TestimonialsSection />
      </Suspense>
      <BlogSection />
      <FAQSection />
      <ContactSection />
    </div>
  );
}
