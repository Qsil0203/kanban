import { getAllProjects } from "@/lib/database/projects";
import { ProjectList } from "@/components/projects/project-list";


export default async function Projects() {
  const projects = await getAllProjects();

  return (
    <div className="p-4">
      <ProjectList projects={projects} />
    </div>
  );
}