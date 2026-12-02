import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { Bell, Moon, Sun, Wifi } from 'lucide-react'
import { Sidebar } from './components/Sidebar'
import { CreateModal } from './components/CreateModal'
import { Dashboard } from './pages/Dashboard'
import { EditorPlaceholder } from './pages/EditorPlaceholder'
import { StaticPage } from './pages/StaticPages'
import { useAppStore } from './stores/app-store'

export function App() {
  const [modal, setModal] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const theme = useAppStore(s=>s.theme)
  const setTheme = useAppStore(s=>s.setTheme)
  const hydrate = useAppStore(s=>s.hydrate)
  const createProject = useAppStore(s=>s.createProject)
  const isEditor = location.pathname.startsWith('/editor/')
  useEffect(()=>{ void hydrate() },[hydrate])
  useEffect(()=>{ document.documentElement.dataset.theme = theme },[theme])
  useEffect(()=>{ const onKey = (e: KeyboardEvent)=>{ if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();document.querySelector<HTMLInputElement>('.search-box input')?.focus()} if(e.key==='Escape')setModal(false) }; window.addEventListener('keydown',onKey); return ()=>window.removeEventListener('keydown',onKey) },[])
  function create(name: string, category: string) { const project=createProject(name,category); setModal(false); navigate(`/editor/${project.id}`) }
  return <div className={`app-shell ${isEditor?'editor-mode':''}`}>
    {!isEditor && <Sidebar onCreate={()=>setModal(true)}/>}
    <div className="main-area">
      {!isEditor && <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <b>{location.pathname.includes('templates')?'Templates':location.pathname.includes('settings')?'Settings':'Overview'}</b></div><div className="topbar-actions"><div className="online-indicator"><Wifi size={13}/> Local workspace</div><button className="icon-button" aria-label="Toggle theme" onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?<Sun size={17}/>:<Moon size={17}/>}</button><button className="icon-button" aria-label="Notifications"><Bell size={17}/></button><div className="top-avatar">OI</div></div></header>}
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace/>}/>
        <Route path="/dashboard" element={<Dashboard onCreate={()=>setModal(true)} onOpen={id=>navigate(`/editor/${id}`)}/>}/>
        <Route path="/projects" element={<Dashboard onCreate={()=>setModal(true)} onOpen={id=>navigate(`/editor/${id}`)}/>}/>
        <Route path="/editor/:id" element={<EditorPlaceholder/>}/>
        <Route path="/templates" element={<StaticPage type="templates"/>}/>
        <Route path="/settings" element={<StaticPage type="settings"/>}/>
        <Route path="*" element={<Navigate to="/dashboard" replace/>}/>
      </Routes>
    </div>
    {modal && <CreateModal onClose={()=>setModal(false)} onCreate={create}/>}
  </div>
}