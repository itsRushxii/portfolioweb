import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Copy, FolderKanban, Search, X } from 'lucide-react'
import { PROFILE, PROJECTS } from '../data/portfolioData'

const SECTIONS = [
  { id: 'sec-top', label: 'Back to Top', href: '#top', group: 'Sections' },
  { id: 'sec-work', label: 'Selected Work', href: '#work', group: 'Sections' },
  { id: 'sec-exp', label: 'Experience', href: '#experience', group: 'Sections' },
  { id: 'sec-cap', label: 'Core Stack & Tooling', href: '#capabilities', group: 'Sections' },
  { id: 'sec-contact', label: 'Contact', href: '#contact', group: 'Sections' },
]

export default function CommandPalette({ open, onClose, onSelectProject, onCopyEmail }) {
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!open) {
      setQuery('')
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return SECTIONS
    return SECTIONS.filter((s) => s.label.toLowerCase().includes(q))
  }, [query])

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return PROJECTS
    return PROJECTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.stack.some((tech) => tech.toLowerCase().includes(q)),
    )
  }, [query])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-zinc-950/80 px-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation command palette"
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-zinc-800 px-4 py-3">
          <Search className="h-4 w-4 text-zinc-500" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, project, or stack..."
            className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-500 outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200"
            aria-label="Close quick jump"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          <div className="px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
            Quick Action
          </div>
          <button
            type="button"
            onClick={() => {
              onCopyEmail()
              onClose()
            }}
            className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm text-zinc-200 transition hover:bg-zinc-800/80"
          >
            <span className="flex items-center gap-2.5">
              <Copy className="h-4 w-4 text-indigo-400" />
              <span>Copy email ({PROFILE.email})</span>
            </span>
            <span className="font-mono text-[11px] text-zinc-500">Action</span>
          </button>

          {filteredSections.length > 0 && (
            <>
              <div className="mt-2 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Sections
              </div>
              {filteredSections.map((section) => (
                <a
                  key={section.id}
                  href={section.href}
                  onClick={onClose}
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-zinc-300 transition hover:bg-zinc-800/80 hover:text-white"
                >
                  <span>{section.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-zinc-500" />
                </a>
              ))}
            </>
          )}

          {filteredProjects.length > 0 && (
            <>
              <div className="mt-2 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Case Studies
              </div>
              {filteredProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    onClose()
                    onSelectProject(project)
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm text-zinc-300 transition hover:bg-zinc-800/80 hover:text-white"
                >
                  <span className="flex items-center gap-2.5">
                    <FolderKanban className="h-4 w-4 text-zinc-500" />
                    <span>{project.title}</span>
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500">{project.category}</span>
                </button>
              ))}
            </>
          )}

          {filteredSections.length === 0 && filteredProjects.length === 0 && (
            <div className="px-3 py-6 text-center text-xs text-zinc-500">
              No matching sections or projects.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
