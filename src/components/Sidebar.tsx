import { NavLink } from 'react-router-dom'
import { Blocks, ChevronDown, CircleHelp, FolderKanban, LayoutDashboard, Plus, Settings2, Sparkles, WandSparkles } from 'lucide-react'

const links = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/projects', label: 'My projects', icon: FolderKanban },
  { to: '/templates', label: 'Templates', icon: Blocks },
]

export function Sidebar({ onCreate }: { onCreate: () => void }) {
  return <aside className="sidebar">
    <div className="brand"><div className="brand-mark"><WandSparkles size={19}/></div><span>pixel<span className="brand-accent">forge</span></span><span className="brand-beta">BETA</span></div>
    <button className="workspace-switch"><span className="workspace-avatar">O</span><span className="workspace-copy"><b>Personal workspace</b><small>Free plan</small></span><ChevronDown size={15}/></button>
    <div className="side-label">WORKSPACE</div>
    <nav>{links.map(({to,label,icon:Icon}) => <NavLink key={to} to={to} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}><Icon size={17}/>{label}</NavLink>)}</nav>
    <button className="nav-link create-nav" onClick={onCreate}><Plus size={17}/>Create a website</button>
    <div className="sidebar-bottom">
      <div className="upgrade-card"><div className="upgrade-icon"><Sparkles size={16}/></div><b>Make something brilliant.</b><p>Your next website is one idea away.</p><button onClick={onCreate}>Start creating <span>↗</span></button></div>
      <a className="nav-link muted" href="mailto:hello@pixelforge.local"><CircleHelp size={17}/>Help & feedback</a>
      <NavLink className="nav-link muted" to="/settings"><Settings2 size={17}/>Settings</NavLink>
      <div className="profile-row"><div className="profile-avatar">OI</div><div><b>Oshan</b><small>Local workspace</small></div><span className="profile-dots">•••</span></div>
    </div>
  </aside>
}