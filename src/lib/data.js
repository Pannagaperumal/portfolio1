export const sections = [
  { id: 'hero', label: 'about' },
  { id: 'experience', label: 'experience' },
  { id: 'projects', label: 'projects' },
  { id: 'skills', label: 'skills' },
  { id: 'writing', label: 'writing & talks' },
  { id: 'contact', label: 'contact' },
]

export const primaryNav = sections.filter((s) => s.id !== 'hero')

export const services = [
  { name: 'presence-detection.service', detail: 'Multi-sensor fusion — DoA audio, mmWave radar, camera. Triggers engagement with no wake word.' },
  { name: 'voxa.service', detail: 'Real-time speech-to-speech pipeline — realtime voice, MCP tool routing, long-term memory.' },
  { name: 'mosaic.service', detail: 'NATS-driven robot face and kiosk UI — GLTF animation with automatic reconnect resilience.' },
  { name: 'event-bus.nats', detail: 'Decouples presence, speech, UI, and scheduling into async, retry-safe services.' },
  { name: 'llm-gateway.service', detail: 'Setu — provider failover, budgets that hold, and usage billed once.' },
  { name: 'agent-trust-layer.service', detail: 'Suraksha — policy-gated allow/block/human-approval for autonomous agent actions.' },
]

export const experience = [
  {
    company: 'Machani Robotics',
    role: 'Robotics Software Engineer',
    location: 'Bengaluru, KA',
    period: 'Nov 2025 — Present',
    status: 'active',
    summary: 'Building the real-time nervous system of a social robot — perception, voice, UI, and the event bus holding it together.',
    bullets: [
      'Built a multi-sensor presence detection system fusing DoA (XMOS) audio, mmWave radar, and camera input to trigger proactive engagement — the robot greets users without a wake word.',
      "Own Voxa, the robot's production speech-to-speech pipeline — full-duplex realtime voice with an MCP tool router and long-term memory, plus a standard STT→LLM→TTS fallback path. Fixed hard concurrency bugs in mic capture and tuned barge-in so the robot can be interrupted mid-sentence like a person.",
      "Built Mosaic, the robot's face and kiosk UI in Svelte/Tauri over NATS — GLTF facial animation streamed as morphs and bones, with automatic reconnect and consumer resubscribe so the face keeps animating through dropped connections.",
      'Designed the event-driven backbone on NATS and Redis, decoupling presence detection, voice, UI, and scheduling into async services — including fixing event-replay duplication bugs so state stays correct when messages get redelivered.',
    ],
  },
  {
    company: 'Deep Cognition',
    role: 'Software Engineer',
    location: 'Bengaluru, KA',
    period: 'Feb 2024 — Aug 2025',
    status: 'archived',
    summary: 'Kept production backend systems running through zero-downtime deploys, resilient integrations, and config-driven business logic.',
    bullets: [
      'Engineered zero-downtime deployments using a blue-green strategy, eliminating release windows across 5 backend services and sustaining 99.9% uptime.',
      'Built resilient API integrations with 3 external Transportation Management System (TMS) platforms — idempotent, rate-limit aware — syncing almost 5,000 records/day without manual reconciliation.',
      'Designed a dynamic rule-processing pipeline letting operations teams change business logic via configuration instead of code deploys, cutting manual intervention by 40%.',
      'Built CI/CD pipelines (GitHub Actions) that reduced release cycle time from 2 days to 12 hours and made rollbacks a single-command operation.',
    ],
  },
]

export const projects = [
  {
    slug: 'setu',
    name: 'Setu',
    tagline: 'LLM Gateway',
    pitch: 'Sits between your apps and AI providers. When one provider fails, the next one answers, and every reply is billed once.',
    detail: "An OpenAI-compatible gateway in Go with streaming, per-user keys and hard monthly budgets. It reserves the highest possible cost in Redis before a request is sent and settles the real cost after, so requests that arrive together can't overspend. Usage travels through NATS JetStream into a PostgreSQL ledger that counts each request once, even when messages are delivered again.",
    fails: 'A test in CI kills a provider, PostgreSQL, NATS, Redis and a gateway during traffic. In the published run 8,979 replies were completed, and each was in the ledger once with the exact cost.',
    metrics: ['provider failover', 'budgets that hold', '6.5 ms added at p50, 50 clients'],
    stack: ['Go', 'PostgreSQL', 'Redis', 'NATS JetStream', 'Protobuf'],
    href: 'https://github.com/pannagaperumal/setu',
    proof: 'https://github.com/pannagaperumal/setu#results',
    video: '/videos/setu.mp4',
  },
  {
    slug: 'suraksha',
    name: 'Suraksha',
    tagline: 'AI Agent Trust Layer',
    pitch: 'A security layer that stands between an autonomous agent and the real world.',
    detail: "Checks every tool call it guards and answers allow, block or ask a person before the call runs. YAML policies, optional OPA rules and a risk score decide together, and the strictest answer wins. People approve by email, Slack or API with a key the agent never has. Each decision is saved before the agent hears it.",
    fails: "It fails closed. If the control plane, its database or the policy engine is down, or a policy file is broken, the action doesn't run.",
    metrics: ['17 ms p50 / 34 ms p99 per check', 'fails closed', 'human approval'],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'OPA'],
    href: 'https://github.com/pannagaperumal/Suraksha',
    proof: 'https://github.com/pannagaperumal/Suraksha#speed',
    video: '/videos/suraksha.mp4',
  },
  {
    slug: 'moxy',
    name: 'Moxy',
    tagline: 'Embeddable Scripting Language for Go',
    pitch: 'A programming language, built from the lexer up, so Go programs can change their rules without a rebuild.',
    detail: "Lexer, parser, compiler and a stack-based bytecode VM, written by hand with only Go's standard library. A script can call only the Go functions the host gives it. A second engine walks the syntax tree, and the tests run every program through both and require the same answer.",
    fails: 'A script stuck in an endless loop is stopped by a time limit, and the host program keeps running.',
    metrics: ['VM 2 to 7x faster than tree-walking', 'no dependencies', 'rules without a rebuild'],
    stack: ['Go', 'Compiler Design', 'Bytecode VM'],
    href: 'https://github.com/pannagaperumal/moxy',
    proof: 'https://github.com/pannagaperumal/moxy#speed',
    video: '/videos/moxy.mp4',
  },
]

export const alsoBuilt = [
  {
    name: 'Daksha',
    pitch: 'Ask questions across PDFs, images and web pages, and get answers with their sources, on your own computer.',
    href: 'https://github.com/pannagaperumal/Daksha-dev',
  },
  {
    name: 'Trakio',
    pitch: "Turn-by-turn navigation on the handlebar, built because phones weren't made for the road.",
    href: 'https://github.com/pannagaperumal/trakio-releases',
    linkLabel: 'downloads',
  },
]

export const writing = [
  {
    title: 'The Mic That Argued With Itself',
    date: '2026-08-22',
    href: 'https://dev.to/pannagaperumal/the-mic-that-argued-with-itself-3ogi',
  },
  {
    title: 'When the Kiosk Remembered Wrong',
    date: '2026-08-22',
    href: 'https://dev.to/pannagaperumal/when-the-kiosk-remembered-wrong-21p9',
  },
]

export const talks = [
  {
    title: 'Intelligent Spider Robot to Diagnose Faults in Mega Machines',
    venue: 'Manthan 2k24',
    detail: 'Presented a technical talk on my research paper on a spider-legged robot for fault diagnosis in large industrial machines.',
  },
]

export const skills = [
  { group: 'Languages', items: ['Go', 'Python', 'SQL', 'JavaScript'] },
  { group: 'Backend', items: ['gRPC', 'REST', 'GraphQL', 'FastAPI', 'MCP'] },
  { group: 'Frontend', items: ['Svelte', 'React', 'Tauri'] },
  { group: 'Distributed Systems', items: ['NATS', 'Redis (Pub/Sub, Streams)'] },
  { group: 'Databases', items: ['PostgreSQL', 'MongoDB'] },
  { group: 'DevOps', items: ['Docker', 'GitHub Actions', 'Bazel'] },
]

export const social = {
  email: 'pannagaperumal404@gmail.com',
  github: 'https://github.com/pannagaperumal',
  linkedin: 'https://linkedin.com/in/pannagaperumal',
  resume: '/resume.pdf',
}
