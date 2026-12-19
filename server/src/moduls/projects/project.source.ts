import { Project } from "../../types/project";

export interface ProjectSource {
    getAllProjects(): Promise<Project[]>
}