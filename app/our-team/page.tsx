import FAQSection from "@/components/home/FAQSection";
import OurTeamDetails from "@/components/team/OurTeamDetails";
import TeamHero from "@/components/team/TeamHero";


export default function OurTeam() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <TeamHero />
      <OurTeamDetails />
      <FAQSection />
    </div>
  );
}
