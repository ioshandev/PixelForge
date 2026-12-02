import { describe, expect, it } from 'vitest'
import { duplicateProject, filterProjects, makeProject } from './project-utils'

describe('project utilities', () => {
  it('creates a valid local project document', () => {
    const project = makeProject('My site', 'A test', 'Portfolio')
    expect(project.name).toBe('My site')
    expect(project.document.version).toBe(1)
    expect(project.document.pages[0].id).toBe('home')
  })
  it('filters projects by query and category', () => {
    const projects = [makeProject('Northstar', 'Personal site', 'Portfolio'), makeProject('Cafe Luna', 'Coffee shop', 'Business')]
    expect(filterProjects(projects, 'north', 'All projects')).toHaveLength(1)
    expect(filterProjects(projects, '', 'Business')[0].name).toBe('Cafe Luna')
  })
  it('duplicates with a new id and name', () => {
    const original = makeProject('Studio')
    const copy = duplicateProject(original)
    expect(copy.id).not.toBe(original.id)
    expect(copy.name).toBe('Studio copy')
    expect(copy.document).toEqual(original.document)
  })
})