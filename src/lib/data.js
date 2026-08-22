export const sections = [
  { id: 'hero', label: 'about' },
  { id: 'philosophy', label: 'philosophy' },
  { id: 'experience', label: 'experience' },
  { id: 'skills', label: 'skills' },
  { id: 'projects', label: 'projects' },
  { id: 'elsewhere', label: 'elsewhere' },
  { id: 'contact', label: 'contact' },
]

export const primaryNav = sections.filter((s) =>
  ['hero', 'experience', 'projects', 'contact'].includes(s.id)
)

export const careerStart = new Date('2024-02-01T00:00:00')

export const services = [
  { name: 'presence-detection.service', detail: 'Multi-sensor fusion — DoA audio, mmWave radar, camera. Triggers engagement with no wake word.' },
  { name: 'voxa.service', detail: 'Real-time speech-to-speech pipeline — realtime voice, MCP tool routing, long-term memory.' },
  { name: 'mosaic.service', detail: 'NATS-driven robot face and kiosk UI — GLTF animation with automatic reconnect resilience.' },
  { name: 'event-bus.nats', detail: 'Decouples presence, speech, UI, and scheduling into async, retry-safe services.' },
  { name: 'agent-trust-layer.service', detail: 'Suraksha — policy-gated allow/block/human-approval for autonomous agent actions.' },
]

export const principles = [
  {
    title: 'Design for failure, not for demos',
    body: "Every system I ship assumes something downstream will break — a sensor drops out, an API rate-limits, a deploy goes sideways. Blue-green deployments, idempotent syncs, retry-safe event buses: reliability isn't bolted on at the end, it's the architecture.",
    tags: ['#zero-downtime', '#idempotency', '#event-driven'],
  },
  {
    title: 'Depth over dependencies',
    body: "I don't just wire up frameworks — I've built a compiler and a bytecode VM from scratch to understand what's happening underneath. That's the difference between using a tool and knowing exactly how it behaves when it breaks at 2am.",
    tags: ['#compilers', '#bytecode-vm', '#first-principles'],
  },
  {
    title: 'AI that acts needs a leash',
    body: 'Autonomous agents that can touch databases, send emails, or move money need more than a good prompt. I build the policy layer that decides what an agent is allowed to do — and who has to say yes first.',
    tags: ['#agent-safety', '#opa', '#human-in-the-loop'],
  },
  {
    title: 'Real-time is a promise to a human',
    body: "When a robot listens, thinks, and speaks back in one loop, every millisecond is a latency budget a person is standing in front of. I design for that moment — not just for the system passing tests.",
    tags: ['#speech-to-speech', '#sensor-fusion', '#low-latency'],
  },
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
    slug: 'suraksha',
    name: 'Suraksha',
    tagline: 'AI Agent Trust Layer',
    pitch: 'A security middleware that stands between an autonomous agent and the real world.',
    detail: "Intercepts every tool call an AI agent tries to make and enforces an allow / block / human-approval decision before it executes. The control plane runs on FastAPI, PostgreSQL, Redis, and Celery for policy evaluation, async approvals, and complete audit logging — adding just 50ms of overhead per call. An OPA-backed rule engine governs databases, APIs, email, files, and financial workflows, with high-risk actions routed to a human via Slack, gated by risk-score thresholds.",
    metrics: ['+50ms overhead / call', 'OPA policy engine', 'Slack human-in-the-loop'],
    stack: ['FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'OPA'],
    href: 'https://github.com/pannagaperumal/Suraksha',
  },
  {
    slug: 'moxy',
    name: 'Moxy',
    tagline: 'Embeddable Go-Native Scripting Language',
    pitch: 'A programming language, built from the lexer up, so host apps can run business logic without recompiling.',
    detail: 'Full pipeline written in Go — lexer, parser, AST, compiler, symbol table, and a stack-based bytecode VM. Benchmarked at 3x faster than tree-walking evaluation on recursive fibonacci and loop-heavy workloads. Exposes native host bindings and an embeddable API, enabling plugin systems, rules engines, and runtime customization without recompiling the host application.',
    metrics: ['3x faster than tree-walking', 'bytecode VM', 'zero-recompile plugins'],
    stack: ['Go', 'Compiler Design', 'Bytecode VM'],
    href: 'https://github.com/pannagaperumal/moxy',
  },
  {
    slug: 'trakio',
    name: 'Trakio',
    tagline: 'ESP32 Motorcycle Navigation Device',
    pitch: "A dedicated turn-by-turn navigation device for riders, built because phones weren't made for the road.",
    detail: "Phones make poor motorcycle navigators — poor visibility, battery drain, vibration, weather exposure. Trakio is a purpose-built rider display running on an ESP32 with a square TFT screen, handling real-time map rendering and a glanceable UI on constrained embedded hardware, from the communication layer through the display driver.",
    metrics: ['ESP32 embedded platform', 'real-time map rendering', 'built because I ride'],
    stack: ['C++', 'ESP32', 'Embedded Systems'],
    href: 'https://github.com/pannagaperumal/trakio',
  },
  {
    slug: 'daksha',
    name: 'Daksha',
    tagline: 'AI Legal Document Assistant',
    pitch: 'Turns dense legal documents into plain-language answers you can act on.',
    detail: 'An NLP-driven assistant that reads legal documents and lets you interrogate them directly — extracting key clauses, summarizing complex language, and answering questions through a chat-with-document interface, cutting down the time spent parsing contracts line by line.',
    metrics: ['clause extraction', 'chat-with-document', 'NLP summarization', 'legal query answering'],
    stack: ['TypeScript', 'NLP', 'LLMs'],
    href: 'https://github.com/pannagaperumal/Daksha',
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
  {
    title: 'Demystifying Block Chain and Web 3.0',
    date: '2024-02-12',
    href: 'https://dev.to/pannagaperumal/demystifying-block-chain-and-web-30-2m65',
  },
]

export const talks = [
  {
    title: 'Intelligent Spider Robot to Diagnose Faults in Mega Machines',
    venue: 'Manthan 2k24',
    detail: 'Presented a technical talk on my research paper on a spider-legged robot for fault diagnosis in large industrial machines.',
  },
  {
    title: 'Google Cloud Practitioner Program',
    venue: 'College Google Cloud Campaign',
    detail: "Served as the college's Google Cloud practitioner — ran talks and organized the Google Cloud campaign on campus.",
  },
]

export const skills = [
  { group: 'Languages', items: ['Go', 'Python', 'SQL', 'JavaScript'] },
  { group: 'Backend', items: ['gRPC', 'REST', 'FastAPI', 'MCP'] },
  { group: 'Frontend', items: ['Svelte', 'React', 'Tauri'] },
  { group: 'Distributed Systems', items: ['NATS', 'Redis (Pub/Sub)', 'Redis (Streams)'] },
  { group: 'Databases', items: ['PostgreSQL', 'MongoDB', 'GraphQL'] },
  { group: 'DevOps', items: ['Docker', 'GitHub Actions', 'Bazel'] },
]

export const social = {
  email: 'pannagaperumal404@gmail.com',
  github: 'https://github.com/pannagaperumal',
  linkedin: 'https://linkedin.com/in/pannagaperumal',
  resume: '/resume.pdf',
}
