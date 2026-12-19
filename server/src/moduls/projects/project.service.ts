import { Project } from "../../types/project";
import { ProjectSource } from "./project.source";

export class ProjectService {
	constructor(private readonly projectSource: ProjectSource) {}

    async getAllProjects(): Promise<Project[]> {
        return this.projectSource.getAllProjects()
    }
}