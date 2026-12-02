import type { Project } from '../types/project'

export const starterProjects: Project[] = [
  makeProject('Aether Studio', 'Creative agency landing page', 'Agency', '#8b5cf6', 1000),
  makeProject('Northstar', 'Personal portfolio concept', 'Portfolio', '#06b6d4', 2000),
  makeProject('Forma Objects', 'Minimal product storefront', 'Business', '#f59e0b', 3000),
]

export function makeProject(name: string, description = 'A new website project', category = 'Website', color = '#8b5cf6', offset = 0): Project {
  const now = Date.now() - offset
  return {
    id: crypto.randomUUID(),
    name: name.trim() || 'Untitled website',
    description,
    category,
    status: 'draft',
    createdAt: now,
    updatedAt: now,
    color,
    document: { version: 1, pages: [{ id: 'home', name: 'Home', html: '<main><h1>Your next big idea starts here.</h1></main>', css: 'body{font-family:Inter,sans-serif;margin:0;padding:4rem}' }] }
  }
}

export function filterProjects(projects: Project[], query: string, category: string): Project[] {
  const normalized = query.trim().toLowerCase()
  return projects.filter(project => {
    const matchesQuery = !normalized || `${project.name} ${project.description} ${project.category}`.toLowerCase().includes(normalized)
    const matchesCategory = category === 'All projects' || project.category === category
    return matchesQuery && matchesCategory
  }).sort((a, b) => b.updatedAt - a.updatedAt)
}

export function duplicateProject(project: Project): Project {
  const copy = structuredClone(project)
  copy.id = crypto.randomUUID()
  copy.name = `${project.name} copy`
  copy.createdAt = Date.now()
  copy.updatedAt = Date.now()
  return copy
}