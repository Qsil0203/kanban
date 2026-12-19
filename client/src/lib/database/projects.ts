import type { Project } from "@/types/project";

const DATABASE_URL  = process.env.DATABASE_URL

export async function getAllProjects(): Promise<Project[]> {
    const response = await fetch(`${DATABASE_URL}/api/projects`)

    if(!response.ok) {
        throw new Error(`Error backend: ${response.status}`)
    }

    return response.json()
}