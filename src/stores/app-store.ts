import { create } from 'zustand'
import type { Project } from '../types/project'
import { getProjects, putProjects } from '../lib/db'
import { duplicateProject, makeProject, starterProjects } from '../lib/project-utils'

interface AppState {
  projects: Project[]
  theme: 'dark' | 'light'
  hydrated: boolean
  hydrate: () => Promise<void>
  setTheme: (theme: 'dark' | 'light') => void
  createProject: (name: string, category?: string) => Project
  renameProject: (id: string, name: string) => void
  duplicate: (id: string) => void
  remove: (id: string) => void
  updateDocument: (id: string, document: Project['document']) => void
}

const savedTheme = localStorage.getItem('pixelforge.theme')
export const useAppStore = create<AppState>((set, get) => ({
  projects: [],
  theme: savedTheme === 'light' ? 'light' : 'dark',
  hydrated: false,
  hydrate: async () => {
    const existing = await getProjects()
    const projects = existing.length ? existing : starterProjects
    set({ projects, hydrated: true })
    await putProjects(projects)
  },
  setTheme: theme => {
    localStorage.setItem('pixelforge.theme', theme)
    set({ theme })
  },
  createProject: (name, category = 'Website') => {
    const project = makeProject(name, 'Created in PixelForge', category)
    const projects = [project, ...get().projects]
    set({ projects }); void putProjects(projects)
    return project
  },
  renameProject: (id, name) => {
    const projects = get().projects.map(p => p.id === id ? { ...p, name: name.trim() || p.name, updatedAt: Date.now() } : p)
    set({ projects }); void putProjects(projects)
  },
  duplicate: id => {
    const source = get().projects.find(p => p.id === id)
    if (!source) return
    const projects = [duplicateProject(source), ...get().projects]
    set({ projects }); void putProjects(projects)
  },
  remove: id => {
    const projects = get().projects.filter(p => p.id !== id)
    set({ projects }); void putProjects(projects)
  },
  updateDocument: (id, document) => {
    const projects = get().projects.map(p => p.id === id ? { ...p, document, updatedAt: Date.now() } : p)
    set({ projects }); void putProjects(projects)
  }
}))