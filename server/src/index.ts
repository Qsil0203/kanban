import express from "express";
import dotenv from "dotenv";
import { ProjectService } from "./moduls/projects/project.service";
import { ProjectController } from "./moduls/projects/project.controller";
import { ProjectRepository } from "./moduls/projects/project.repository";
import { createProjectRouter } from "./moduls/projects/project.routers";
import { initDatabase } from "./database/init";

const app = express()
const PORT = process.env.PORT

const projectRepository = new ProjectRepository({
  url: process.env.BASE_URL  || "",
});
const projectService = new ProjectService(projectRepository)
const projectController = new ProjectController(projectService)

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Server is running" })
});

app.use("/api/projects", createProjectRouter(projectController))

async function bootstrap() {
  try {
    await initDatabase();

    app.listen(PORT, () => {
      console.log(`Server started on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
  }
}

bootstrap()