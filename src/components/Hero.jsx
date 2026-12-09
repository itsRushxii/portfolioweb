import { ArrowDownRight, Check, Copy, MapPin } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export default function Hero({ copied, onCopyEmail }) {
  return (
    <section id="top" className="relative overflow-hidden border-b border-zinc-800/70">
      <div className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-60" />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-indigo-500/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:py-32">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {PROFILE.availability}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900/80 px-3 py-1 text-xs text-zinc-400">
            <MapPin className="h-3.5 w-3.5 text-zinc-500" />
            {PROFILE.location}
          </span>
        </div>

        <h1 className="mt-7 max-w-3xl text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl lg:leading-[1.08]">
          {PROFILE.headline}
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          {PROFILE.subheadline}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3.5">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-white"
          >
            <span>Explore Selected Work</span>
            <ArrowDownRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onCopyEmail}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/80 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-900"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-400" />
                <span className="text-emerald-300">Copied {PROFILE.email}</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-zinc-400" />
                <span>Copy {PROFILE.email}</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 border-t border-zinc-800/80 pt-10 sm:grid-cols-3">
          {PROFILE.highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-zinc-800/70 bg-zinc-900/40 p-5"
            >
              <div className="font-mono text-2xl font-semibold tracking-tight text-zinc-100">
                {item.value}
              </div>
              <div className="mt-1 text-sm text-zinc-400">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
