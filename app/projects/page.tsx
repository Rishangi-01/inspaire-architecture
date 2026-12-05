import ProjectsHero from "@/components/projects/ProjectsHero";
import ProjectsSec from "@/components/projects/ProjectsSec";

export default function Projects() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <ProjectsHero />
      <ProjectsSec />
    </div>
  );
}
