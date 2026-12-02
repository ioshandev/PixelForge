import type { Project } from '../types/project'

const DB_NAME = 'pixelforge-local'
const STORE = 'projects'
const FALLBACK_KEY = 'pixelforge.projects.v1'

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) return reject(new Error('IndexedDB unavailable'))
    const request = indexedDB.open(DB_NAME, 1)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' })
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error ?? new Error('Could not open local database'))
  })
}

export async function getProjects(): Promise<Project[]> {
  try {
    const db = await openDatabase()
    const rows = await new Promise<Project[]>((resolve, reject) => {
      const request = db.transaction(STORE, 'readonly').objectStore(STORE).getAll()
      request.onsuccess = () => resolve(request.result as Project[])
      request.onerror = () => reject(request.error)
    })
    db.close()
    return rows
  } catch {
    try { return JSON.parse(localStorage.getItem(FALLBACK_KEY) ?? '[]') as Project[] } catch { return [] }
  }
}

export async function putProjects(projects: Project[]): Promise<void> {
  try {
    const db = await openDatabase()
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite')
      const store = tx.objectStore(STORE)
      store.clear()
      projects.forEach(project => store.put(project))
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
      tx.onabort = () => reject(tx.error)
    })
    db.close()
  } catch {
    localStorage.setItem(FALLBACK_KEY, JSON.stringify(projects))
  }
}