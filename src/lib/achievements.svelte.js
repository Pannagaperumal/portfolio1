const KEY = 'pannaga-achievements'

export const achievementDefs = [
  { id: 'init', title: 'System Initialized', desc: 'Made it past boot.' },
  { id: 'terminal', title: 'Hands on the Keyboard', desc: 'Opened the terminal.' },
  { id: 'root', title: 'Root Access... Almost', desc: 'Ran a command.' },
  { id: 'architect', title: 'Systems Architect', desc: 'Inspected both project architectures.' },
  { id: 'scan', title: 'Full System Scan', desc: 'Scrolled through the entire site.' },
  { id: 'operator', title: 'Reached Out', desc: 'Copy the email or click a contact link.' },
  { id: 'debug', title: 'Debug Mode', desc: 'Enter the Konami code: ↑ ↑ ↓ ↓ ← → ← → b a.' },
  { id: 'snake', title: 'Snake Charmer', desc: "Score 100+ in the terminal's snake game." },
  { id: 'blocks', title: 'Block Party', desc: "Score 100+ in the terminal's blocks game." },
]

function load() {
  try {
    return new Set(JSON.parse(localStorage.getItem(KEY) || '[]'))
  } catch {
    return new Set()
  }
}

export const state = $state({
  unlocked: load(),
  toast: null,
})

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify([...state.unlocked]))
  } catch {
    // storage unavailable — achievements just won't persist across visits
  }
}

let toastTimer

export function unlock(id) {
  if (state.unlocked.has(id)) return
  state.unlocked = new Set(state.unlocked).add(id)
  persist()
  const def = achievementDefs.find((a) => a.id === id)
  if (!def) return
  state.toast = def
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (state.toast = null), 3600)
}
