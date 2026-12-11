export const PROFILE = {
  name: 'Lin Kai-Er',
  initials: 'LKE',
  role: 'Design Engineer & Full-Stack Developer',
  location: 'Yongkang, Tainan',
  availability: 'Available for select projects',
  email: 'rdsclanpros@gmail.com',
  headline: 'Crafting fast, tactile web products with engineering rigor.',
  subheadline:
    'I bridge product design and full-stack architecture—building accessible interfaces, resilient APIs, and design systems that feel effortless to use.',
  socials: [
    { label: 'GitHub', href: 'https://github.com', handle: '@alexrivera' },
    { label: 'LinkedIn', href: 'https://linkedin.com', handle: 'in/alexrivera' },
    { label: 'X / Twitter', href: 'https://x.com', handle: '@alexrivera_dev' },
  ],
  highlights: [
    { value: '6+ yrs', label: 'Shipping production web apps' },
    { value: '24+', label: 'Products & design systems' },
    { value: '99.9%', label: 'Core Web Vitals pass rate' },
  ],
}

export const PROJECT_CATEGORIES = ['All', 'Full-Stack', 'UI Systems', 'Developer Tools']

export const PROJECTS = [
  {
    id: 'pulse-telemetry',
    title: 'Pulse Telemetry',
    category: 'Full-Stack',
    year: '2026',
    tagline: 'Real-time observability dashboard for distributed edge workers.',
    summary:
      'Designed and built an ingestion pipeline and streaming React interface capable of rendering 50k+ live metric points per second at 60fps.',
    challenge:
      'Existing monitoring tools introduced 4–8 second lag during traffic spikes and overwhelmed engineers with noisy alerts.',
    solution:
      'Implemented WebSocket delta batching with a canvas-backed time-series renderer and deterministic anomaly grouping.',
    impact: 'Reduced p95 incident triage time by 42% across 18 engineering squads.',
    stack: ['React', 'TypeScript', 'WebSockets', 'ClickHouse', 'Tailwind CSS'],
    liveUrl: 'https://example.com/pulse',
    repoUrl: 'https://github.com',
    accent: 'from-indigo-500/20 via-violet-500/10 to-transparent',
    metrics: ['< 120ms latency', '50k pts/sec'],
  },
  {
    id: 'monolith-ui',
    title: 'Monolith Design System',
    category: 'UI Systems',
    year: '2025',
    tagline: 'Accessible, token-driven component library for dark-first apps.',
    summary:
      'Architected a zero-runtime-overhead React component suite with WCAG AA contrast guarantees, keyboard navigation, and Figma token sync.',
    challenge:
      'Three product teams maintained diverging button, dialog, and form implementations with inconsistent focus states.',
    solution:
      'Consolidated 44 primitives on headless accessibility patterns with automated visual regression testing in CI.',
    impact: 'Adopted by 100% of frontend repositories, cutting UI build time in half.',
    stack: ['React', 'Tailwind CSS', 'Radix Primitives', 'Storybook', 'Vitest'],
    liveUrl: 'https://example.com/monolith',
    repoUrl: 'https://github.com',
    accent: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    metrics: ['44 components', '100% WCAG AA'],
  },
  {
    id: 'forge-cli',
    title: 'Forge Env',
    category: 'Developer Tools',
    year: '2025',
    tagline: 'Encrypted local environment manager with zero-config team sync.',
    summary:
      'Built a developer-friendly web console and CLI companion for managing scoped secrets, audit trails, and ephemeral preview variables.',
    challenge:
      'Sharing `.env` files in chat created security blind spots and frequent onboarding errors for new hires.',
    solution:
      'Paired client-side WebCrypto key wrapping with a clean browser dashboard for role-based secret rotation.',
    impact: 'Eliminated plaintext secret sharing across 120+ active developer workstations.',
    stack: ['Vite', 'React', 'WebCrypto API', 'Node.js', 'PostgreSQL'],
    liveUrl: 'https://example.com/forge',
    repoUrl: 'https://github.com',
    accent: 'from-sky-500/20 via-cyan-500/10 to-transparent',
    metrics: ['E2E encrypted', '1.8s setup'],
  },
  {
    id: 'cadence-notes',
    title: 'Cadence Workspace',
    category: 'Full-Stack',
    year: '2024',
    tagline: 'Local-first markdown knowledge base with instant command palette.',
    summary:
      'Created a keyboard-centric writing and project spec workspace backed by IndexedDB sync and conflict-free document merging.',
    challenge:
      'Cloud-only note tools felt sluggish offline and lacked fast keyboard-first navigation.',
    solution:
      'Combined optimistic local persistence with CRDT sync and sub-10ms fuzzy search across thousands of notes.',
    impact: '4.9/5 user satisfaction across 3,200+ weekly active writers.',
    stack: ['React', 'IndexedDB', 'CRDTs', 'Tailwind CSS', 'Web Workers'],
    liveUrl: 'https://example.com/cadence',
    repoUrl: 'https://github.com',
    accent: 'from-amber-500/20 via-orange-500/10 to-transparent',
    metrics: ['Offline-first', '< 10ms search'],
  },
]

export const EXPERIENCE = [
  {
    role: 'Senior Design Engineer',
    company: 'Vektor Labs',
    period: '2024 — Present',
    summary:
      'Leading frontend architecture and core product UX for real-time developer analytics tools.',
    bullets: [
      'Architected the React 19 dashboard shell and streaming chart primitives.',
      'Established performance budgets cutting initial JS bundle size by 38%.',
      'Mentored 5 engineers across accessibility, state modeling, and motion.',
    ],
  },
  {
    role: 'Full-Stack Software Engineer',
    company: 'Northstar Cloud',
    period: '2022 — 2024',
    summary:
      'Built customer-facing deployment workflows, billing portals, and internal design tooling.',
    bullets: [
      'Shipped self-serve cluster provisioning UI used by 15k+ monthly developers.',
      'Designed REST & WebSocket APIs with end-to-end TypeScript schema validation.',
      'Automated design-token publishing from Figma directly to Tailwind presets.',
    ],
  },
  {
    role: 'Frontend Engineer',
    company: 'Studio Frame',
    period: '2020 — 2022',
    summary:
      'Partnered with early-stage founders to take web products from zero to launch.',
    bullets: [
      'Delivered 10+ responsive marketing sites, interactive demos, and SaaS MVPs.',
      'Improved Lighthouse performance scores from 68 to 99 across client properties.',
    ],
  },
]  
  
export const CAPABILITIES = [
  {
    group: 'Frontend & UI',
    items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Framer / CSS Motion', 'Accessibility (WCAG)'],
  },
  {
    group: 'Backend & Systems',
    items: ['Node.js', 'PostgreSQL', 'REST & GraphQL', 'WebSockets', 'Edge Workers', 'Auth & Security'],
  },
  {
    group: 'Design & Workflow',
    items: ['Design Systems', 'Figma Prototyping', 'CI/CD', 'Vitest & Playwright', 'Performance Profiling'],
  },
]
