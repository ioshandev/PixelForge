export type ProjectStatus = 'draft' | 'ready'
export interface Project {
  id: string
  name: string
  description: string
  category: string
  status: ProjectStatus
  createdAt: number
  updatedAt: number
  color: string
  document: { version: 1; pages: Array<{ id: string; name: string; html: string; css: string }> }
}
