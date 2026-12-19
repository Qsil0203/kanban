import { Router } from "express";
import { ProjectController } from "./project.controller";

export function createProjectRouter(controller: ProjectController): Router {
    const router = Router()

    router.get("/", controller.getAllProjects)

    return router
}