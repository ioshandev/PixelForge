import { useState } from 'react'
import type { FormEvent } from 'react'
import { X, Sparkles } from 'lucide-react'

export function CreateModal({ onClose, onCreate }: { onClose: () => void; onCreate: (name: string, category: string) => void }) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('Portfolio')
  function submit(event: FormEvent) { event.preventDefault(); onCreate(name || 'Untitled website', category) }
  return <div className="modal-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
    <form className="create-modal" onSubmit={submit}>
      <button type="button" className="modal-close" onClick={onClose} aria-label="Close"><X size={18}/></button>
      <div className="modal-symbol"><Sparkles size={22}/></div><div className="eyebrow">NEW PROJECT</div><h2>What are we creating?</h2><p>Give your project a name. You can shape the details in the editor.</p>
      <label>Project name<input autoFocus value={name} onChange={e => setName(e.target.value)} placeholder="e.g. My creative portfolio" maxLength={64}/></label>
      <label>Website type<select value={category} onChange={e => setCategory(e.target.value)}><option>Portfolio</option><option>Agency</option><option>Business</option><option>Blog</option><option>Landing page</option></select></label>
      <button className="button-primary full" type="submit">Create project <span>→</span></button>
    </form>
  </div>
}