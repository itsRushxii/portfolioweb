import { useEffect } from 'react'
import { ArrowUpRight, FolderGit2, X } from 'lucide-react'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-indigo-400">
              <span>{project.category}</span>
              <span className="text-zinc-600">/</span>
              <span>{project.year}</span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-zinc-400">{project.tagline}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-zinc-800 bg-zinc-950 p-2 text-zinc-400 transition hover:text-zinc-100"
            aria-label="Close case study"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-5 border-t border-zinc-800 pt-6 text-sm leading-relaxed">
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              The Challenge
            </h4>
            <p className="mt-1.5 text-zinc-300">{project.challenge}</p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              Architecture & Solution
            </h4>
            <p className="mt-1.5 text-zinc-300">{project.solution}</p>
          </div>

          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
            <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-400">
              Measured Impact
            </h4>
            <p className="mt-1 text-zinc-200">{project.impact}</p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              Tech Stack
            </h4>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-zinc-800 pt-5">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-2 text-xs font-medium text-zinc-200 transition hover:border-zinc-700"
          >
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>View Source</span>
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-100 px-4 py-2 text-xs font-medium text-zinc-950 transition hover:bg-white"
          >
            <span>Open Live Demo</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  )
}
