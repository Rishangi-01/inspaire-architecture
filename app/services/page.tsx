import WhyChooseUs from "@/components/home/WhyChooseUs";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceSection from "@/components/services/ServiceSection";

export default function Services() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <ServiceHero />
      <ServiceSection />
      <WhyChooseUs />
    </div>
  );
}
