import ProjectDetailsSec from "@/components/projects/ProjectDetailsSec";
import ProjectsDetailsHero from "@/components/projects/ProjectsDetailsHero";

export default function ProjectsDetails() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <ProjectsDetailsHero />
      <ProjectDetailsSec />
    </div>
  );
}
