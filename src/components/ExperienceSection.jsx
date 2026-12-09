import { useState } from 'react'
import { Briefcase, Cpu } from 'lucide-react'
import { CAPABILITIES, EXPERIENCE } from '../data/portfolioData'

export default function ExperienceSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeRole = EXPERIENCE[activeIndex]

  return (
    <>
      <section id="experience" className="border-b border-zinc-800/70 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-mono text-xs uppercase tracking-widest text-indigo-400">
            Background
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
            Where I&apos;ve Built &amp; Shipped
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="flex flex-col gap-2 lg:col-span-4" role="tablist" aria-label="Experience">
              {EXPERIENCE.map((item, index) => {
                const isActive = index === activeIndex
                return (
                  <button
                    key={item.company}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(index)}
                    className={`rounded-xl border p-4 text-left transition ${
                      isActive
                        ? 'border-indigo-500/40 bg-zinc-900 text-zinc-100'
                        : 'border-zinc-800/60 bg-zinc-900/30 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium">{item.company}</span>
                      <span className="font-mono text-[11px] text-zinc-500">{item.period}</span>
                    </div>
                    <div className="mt-1 text-xs text-zinc-400">{item.role}</div>
                  </button>
                )
              })}
            </div>

            <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-6 sm:p-8 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-indigo-400">
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-100">
                      {activeRole.role}{' '}
                      <span className="text-indigo-400">@ {activeRole.company}</span>
                    </h3>
                  </div>
                </div>
                <span className="rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 font-mono text-xs text-zinc-400">
                  {activeRole.period}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-300">{activeRole.summary}</p>

              <ul className="mt-6 space-y-3 border-t border-zinc-800/80 pt-5">
                {activeRole.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-sm text-zinc-400">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="capabilities" className="border-b border-zinc-800/70 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-indigo-400">
                Capabilities
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
                Core Stack &amp; Tooling
              </h2>
            </div>
            <p className="text-sm text-zinc-400">
              Focused on clarity, latency, and maintainability.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CAPABILITIES.map((group) => (
              <div
                key={group.group}
                className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
                  <Cpu className="h-4 w-4 text-indigo-400" />
                  <span>{group.group}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-zinc-800 bg-zinc-950/90 px-3 py-1.5 text-xs text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
