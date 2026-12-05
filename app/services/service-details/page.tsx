import ProjectDetails from "@/components/services/ProjectDetails";
import ServiceDetailsHero from "@/components/services/ServiceDetailsHero";


export default function ServiceDetails() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <ServiceDetailsHero />
      <ProjectDetails />
    </div>
  );
}
