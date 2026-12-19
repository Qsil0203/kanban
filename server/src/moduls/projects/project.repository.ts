import { Project } from "../../types/project";
import { ProjectSource } from "./project.source";

type ProjectApiConfig = {
    url: string;
};

export class ProjectRepository implements ProjectSource {
    constructor(private readonly config: ProjectApiConfig) {}

    async getAllProjects(): Promise<Project[]> {
        const url = new URL(this.config.url);

        try {
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`Status: ${response.status}`);
            }

            const data: Project[] = await response.json();
            return data;
        } catch (e) {
            console.error(`Error: `, e);
            throw e;
        }
    }
}
