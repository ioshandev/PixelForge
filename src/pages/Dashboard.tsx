import { useMemo, useState } from 'react'
import { ArrowUpRight, Clock3, Plus, Search, SlidersHorizontal, Sparkles, WandSparkles } from 'lucide-react'
import { ProjectCard } from '../components/ProjectCard'
import { useAppStore } from '../stores/app-store'

export function Dashboard({ onCreate, onOpen }: { onCreate: () => void; onOpen: (id: string) => void }) {
  const projects = useAppStore(s => s.projects)
  const duplicate = useAppStore(s => s.duplicate)
  const remove = useAppStore(s => s.remove)
  const rename = useAppStore(s => s.renameProject)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All projects')
  const visible = useMemo(() => projects.filter(p => (category === 'All projects' || p.category === category) && `${p.name} ${p.description}`.toLowerCase().includes(query.toLowerCase())), [projects, query, category])
  const recent = projects.slice().sort((a,b) => b.updatedAt-a.updatedAt)[0]
  return <div className="page-content">
    <div className="welcome-row"><div><div className="eyebrow">YOUR CREATIVE WORKSPACE</div><h1>Make room for <span>big ideas.</span></h1><p>Everything you need to turn a spark into a website.</p></div><button className="button-primary" onClick={onCreate}><Plus size={17}/> New website</button></div>
    <section className="hero-banner"><div className="hero-glow"/><div className="hero-copy"><div className="hero-pill"><Sparkles size={13}/> YOUR AI CREATIVE PARTNER</div><h2>From idea to <em>online.</em><br/>All in one place.</h2><p>Describe what you imagine. Build it, shape it, make it yours.</p><button className="button-light" onClick={onCreate}>Create with PixelForge <ArrowUpRight size={16}/></button></div><div className="hero-art"><div className="orb orb-one"/><div className="orb orb-two"/><div className="floating-window"><div className="window-top"><span/><span/><span/><b>your-next-idea.site</b></div><div className="window-body"><div className="window-nav">STUDIO <span>MENU&nbsp;&nbsp; CONTACT</span></div><div className="window-head">Ideas deserve<br/><i>beautiful places.</i></div><div className="window-foot"><span>SCROLL TO EXPLORE</span><b>↗</b></div></div></div><div className="sparkle s1">✳</div><div className="sparkle s2">✦</div></div></section>
    <div className="section-heading"><div><div className="eyebrow">THE WORKBENCH</div><h2>Your projects <span className="count-badge">{projects.length}</span></h2></div><button className="text-button" onClick={onCreate}>View all <ArrowUpRight size={15}/></button></div>
    <div className="project-toolbar"><div className="search-box"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search your projects..."/><kbd>⌘ K</kbd></div><div className="filter-select"><SlidersHorizontal size={15}/><select value={category} onChange={e=>setCategory(e.target.value)}><option>All projects</option><option>Portfolio</option><option>Agency</option><option>Business</option><option>Blog</option><option>Landing page</option></select></div></div>
    {visible.length ? <div className="project-grid">{visible.map(project => <ProjectCard key={project.id} project={project} onOpen={()=>onOpen(project.id)} onRename={()=>{const value=window.prompt('New project name', project.name); if(value) rename(project.id,value)}} onDuplicate={()=>duplicate(project.id)} onDelete={()=>{if(window.confirm(`Delete ${project.name}?`)) remove(project.id)}}/>)}</div> : <div className="empty-state"><div className="empty-icon"><WandSparkles/></div><h3>No projects found</h3><p>Try another search, or start a fresh idea.</p><button className="button-primary" onClick={onCreate}><Plus size={16}/> Create project</button></div>}
    <div className="bottom-note"><Clock3 size={14}/> {recent ? `Last worked on ${recent.name}` : 'Your workspace is ready'} <span>·</span> Saved on this device</div>
  </div>
}