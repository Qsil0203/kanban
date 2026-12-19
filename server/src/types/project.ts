import type { Task } from "./task.ts"
import type { User } from "./user.ts"

export type ProjectStatus =
 | 'planning'
 | 'in-progress'
 | 'completed'
 | 'on-hold'

export type Project = {
 id: number
 title: string
 description: string
 status: ProjectStatus
 tasks: Task[]
 users: User[]
 start: Date
 end: Date
}