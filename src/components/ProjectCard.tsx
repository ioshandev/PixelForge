import { Copy, ExternalLink, MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import type { Project } from '../types/project'

const art: Record<string, string> = {
  Agency: 'thumb-agency', Portfolio: 'thumb-portfolio', Business: 'thumb-business', Website: 'thumb-default'
}
export function ProjectCard({ project, onOpen, onRename, onDuplicate, onDelete }: {
  project: Project; onOpen: () => void; onRename: () => void; onDuplicate: () => void; onDelete: () => void
}) {
  return <article className="project-card">
    <button className={`project-thumb ${art[project.category] ?? art.Website}`} onClick={onOpen} aria-label={`Open ${project.name}`}>
      <div className="thumb-browser"><i/><i/><i/><span/></div>
      <div className="thumb-content"><div className="thumb-kicker">{project.category.toUpperCase()} / 2026</div><div className="thumb-title">{project.name}</div><div className="thumb-line"/><div className="thumb-cta">Explore ↗</div></div>
      <span className="thumb-open"><ExternalLink size={14}/></span>
    </button>
    <div className="project-info"><div className="project-meta"><div><h3>{project.name}</h3><p>{project.description}</p></div><div className="menu-wrap"><details className="project-menu"><summary aria-label="Project actions"><MoreHorizontal size={18}/></summary><div className="menu-popover"><button onClick={onRename}><Pencil size={14}/>Rename</button><button onClick={onDuplicate}><Copy size={14}/>Duplicate</button><button className="danger" onClick={onDelete}><Trash2 size={14}/>Delete</button></div></details></div></div>
      <div className="project-footer"><span className="status-dot"/><span>Draft</span><span className="project-updated">Edited {new Date(project.updatedAt).toLocaleDateString()}</span></div></div>
  </article>
}