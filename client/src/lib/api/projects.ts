import type { Project } from "@/types/project";

const API_URL = process.env.API_URL

export async function getAllProjects(): Promise<Project[]> {
    const response = await fetch(`${API_URL}/api/projects`)

    if(!response.ok) {
        throw new Error(`Error backend: ${response.status}`)
    }

    return response.json()
}