import { useCallback, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProjectsSection from './components/ProjectsSection'
import ExperienceSection from './components/ExperienceSection'
import ContactSection from './components/ContactSection'
import ProjectModal from './components/ProjectModal'
import CommandPalette from './components/CommandPalette'
import { PROFILE } from './data/portfolioData'

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [commandOpen, setCommandOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setCommandOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      <main>
        <Hero copied={copied} onCopyEmail={handleCopyEmail} />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ExperienceSection />
        <ContactSection copied={copied} onCopyEmail={handleCopyEmail} />
      </main>

      <footer className="border-t border-zinc-800/70 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6">
          <span>
            &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React, Vite &amp; Tailwind
            CSS.
          </span>
          <span className="font-mono">Press ⌘K / Ctrl+K for quick jump</span>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={setSelectedProject}
        onCopyEmail={handleCopyEmail}
      />
    </div>
  )
}
