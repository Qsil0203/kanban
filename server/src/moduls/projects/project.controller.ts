import { NextFunction, Request, Response } from 'express';
import { ProjectService } from './project.service';

export class ProjectController {
	constructor(private readonly projectService: ProjectService) {}

	getAllProjects = async (
		req: Request,
		res: Response,
		next: NextFunction,
	): Promise<void> => {
		try {
			const projects = await this.projectService.getAllProjects();

			res.status(200).json(projects);
		} catch (e) {
			next(e);
		}
	};
}