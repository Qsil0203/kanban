import { getAllProjects } from "@/lib/database/projects";
import { ProjectList } from "@/components/projects/project-list";
import { Suspense } from "react";

async function ProjectsSection() {
  const projects = await getAllProjects();
  return <ProjectList projects={projects} />;
}

export default function Home() {
  return (
    <div className="p-6">
      <Suspense fallback={<p>Загрузка проектов...</p>}>
        <ProjectsSection />        
      </Suspense>
    </div>
  );
}
