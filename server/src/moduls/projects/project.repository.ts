import { ProjectModel, TaskModel, UserModel } from "../../database/models";
import { Project } from "../../types/project";
import { ProjectSource } from "./project.source";

type ProjectApiConfig = {
    url: string;
};

export class ProjectRepository implements ProjectSource {
    constructor(private readonly config: ProjectApiConfig) {}

    async getAllProjects(): Promise<Project[]> {
        const projects = await ProjectModel.findAll({
            include: [
                {
                    model: TaskModel, 
                    as: "tasks",
                    attributes: ['id', 'title']
                },
                {
                    model: UserModel,
                    as: 'users',
                    attributes: ['id', 'name', 'avatarUrl'],
                }
            ],
            order: [['id', 'ASC']]
        })
        return projects.map((project) => project.toJSON() as Project)
    }
}
