
import { ProjectCard } from "./project-card";
import { Project } from "@/types/project";

interface ProjectListProps {
  projects: Project[];
}

export function ProjectList({projects}: ProjectListProps) {
  if (projects.length === 0) {
    return <p className="text-sm text-gray-500">Проектов пока нет</p>;
  }

  return (
    <ul className="flex flex-wrap w-full gap-4">
      {projects.map((project) => (
        <li key={project.id} className="w-full max-w-sm">
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}