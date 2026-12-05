import ContactHero from "@/components/contact/ContactHero";
import ContactMapSection from "@/components/contact/ContactMapSection";
import ContactSection from "@/components/home/ContactSection";

export default function Contact() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <ContactHero />
      <ContactSection />
      <ContactMapSection />
    </div>
  );
}
