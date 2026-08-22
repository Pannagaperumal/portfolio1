<script>
  import { primaryNav, careerStart, social } from './data.js'
  import { achievementDefs, state as achState } from './achievements.svelte.js'

  let uptime = $state('')
  let menuOpen = $state(false)
  let achOpen = $state(false)

  function tick() {
    const diff = Date.now() - careerStart.getTime()
    const days = Math.floor(diff / 86400000)
    const h = String(Math.floor((diff / 3600000) % 24)).padStart(2, '0')
    const m = String(Math.floor((diff / 60000) % 60)).padStart(2, '0')
    const s = String(Math.floor((diff / 1000) % 60)).padStart(2, '0')
    uptime = `${days}d ${h}:${m}:${s}`
  }

  $effect(() => {
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  })

  function go(id) {
    menuOpen = false
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }
</script>

<header class="bar">
  <div class="container inner">
    <div class="identity">
      <button class="brand mono" onclick={() => go('hero')}>
        <span class="dot"></span>
        pannaga@systems
      </button>
      <span class="uptime mono" title="career uptime, ticking since Feb 2024">up {uptime}</span>
    </div>

    <nav class="links">
      {#each primaryNav as s}
        <button class="mono" onclick={() => go(s.id)}>{s.label}</button>
      {/each}
    </nav>

    <div class="divider" aria-hidden="true"></div>

    <a class="mono resume" href={social.resume} download>resume.pdf ↓</a>

    <div class="ach-wrap">
      <button class="ach-badge mono" onclick={() => (achOpen = !achOpen)} aria-expanded={achOpen}>
        🏆 {achState.unlocked.size}/{achievementDefs.length}
      </button>

      {#if achOpen}
        <button class="backdrop" aria-label="close" onclick={() => (achOpen = false)}></button>
        <div class="ach-panel panel">
          <p class="ach-head mono">achievements — {achState.unlocked.size}/{achievementDefs.length}</p>
          <ul>
            {#each achievementDefs as a}
              {@const done = achState.unlocked.has(a.id)}
              <li class:done>
                <span class="mark">{done ? '✓' : '·'}</span>
                <div>
                  <p class="a-title mono">{a.title}</p>
                  <p class="a-desc">{a.desc}</p>
                </div>
              </li>
            {/each}
          </ul>
        </div>
      {/if}
    </div>

    <button class="burger" aria-label="menu" onclick={() => (menuOpen = !menuOpen)}>
      <span></span><span></span><span></span>
    </button>
  </div>

  {#if menuOpen}
    <div class="mobile-menu">
      {#each primaryNav as s}
        <button class="mono" onclick={() => go(s.id)}>{s.label}</button>
      {/each}
      <a class="mono" href={social.resume} download onclick={() => (menuOpen = false)}>resume.pdf ↓</a>
      <p class="more-hint mono">full site map: type <span class="accent">help</span> in the terminal →</p>
    </div>
  {/if}
</header>

<style>
  .bar {
    position: sticky;
    top: 0;
    z-index: 100;
    background: rgba(5, 7, 10, 0.85);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--border-soft);
  }

  .inner {
    display: flex;
    align-items: center;
    gap: 24px;
    height: 56px;
  }

  .identity {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 8px;
    background: none;
    border: none;
    color: var(--text);
    font-size: 13px;
    font-weight: 600;
    padding: 0;
  }

  .uptime {
    font-size: 11.5px;
    color: var(--text-faint);
    white-space: nowrap;
    padding-left: 10px;
    border-left: 1px solid var(--border-soft);
  }

  .links {
    display: flex;
    align-items: center;
    gap: 4px;
    margin-left: auto;
  }

  .links button {
    background: none;
    border: none;
    color: var(--text-dim);
    font-size: 13px;
    padding: 8px 12px;
    border-radius: 6px;
    text-decoration: none;
    transition: color 0.15s ease, background 0.15s ease;
  }

  .links button:hover {
    color: var(--accent);
    background: var(--accent-soft);
  }

  .divider {
    width: 1px;
    height: 20px;
    background: var(--border);
  }

  .resume {
    border: 1px solid var(--accent);
    color: #04140c !important;
    background: var(--accent);
    font-weight: 600;
    font-size: 13px;
    padding: 8px 12px;
    border-radius: 6px;
    text-decoration: none;
    transition: background 0.15s ease, transform 0.15s ease;
  }

  .resume:hover {
    background: #5ee893;
    transform: translateY(-1px);
  }

  .uptime {
    font-size: 12px;
    color: var(--text-faint);
    white-space: nowrap;
  }

  .ach-wrap {
    position: relative;
  }

  .ach-badge {
    background: var(--panel-2);
    border: 1px solid var(--border);
    color: var(--text-dim);
    font-size: 12px;
    padding: 6px 10px;
    border-radius: 100px;
    white-space: nowrap;
    transition: border-color 0.15s ease, color 0.15s ease;
  }

  .ach-badge:hover {
    color: var(--amber);
    border-color: var(--amber-soft);
  }

  .backdrop {
    position: fixed;
    inset: 0;
    background: none;
    border: none;
    z-index: 109;
    cursor: default;
  }

  .ach-panel {
    position: absolute;
    top: calc(100% + 10px);
    right: 0;
    width: 300px;
    max-height: 380px;
    overflow-y: auto;
    z-index: 110;
    padding: 16px;
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
    animation: dropIn 0.18s ease;
  }

  @keyframes dropIn {
    from { opacity: 0; transform: translateY(-6px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .ach-head {
    font-size: 11px;
    color: var(--amber);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    padding-bottom: 10px;
    margin-bottom: 10px;
    border-bottom: 1px solid var(--border-soft);
  }

  .ach-panel ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .ach-panel li {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    opacity: 0.55;
  }

  .ach-panel li.done {
    opacity: 1;
  }

  .mark {
    color: var(--text-faint);
    font-size: 13px;
    line-height: 1.6;
    width: 14px;
    flex-shrink: 0;
  }

  .ach-panel li.done .mark {
    color: var(--amber);
  }

  .a-title {
    font-size: 12px;
    color: var(--text-dim);
  }

  .ach-panel li.done .a-title {
    color: var(--text);
  }

  .a-desc {
    font-size: 11.5px;
    color: var(--text-faint);
    margin-top: 2px;
  }

  @media (max-width: 800px) {
    .ach-wrap {
      display: none;
    }
  }

  .burger {
    display: none;
    flex-direction: column;
    gap: 4px;
    background: none;
    border: none;
    padding: 8px;
  }

  .burger span {
    width: 18px;
    height: 2px;
    background: var(--text-dim);
  }

  .mobile-menu {
    display: none;
  }

  @media (max-width: 800px) {
    .links {
      display: none;
    }
    .divider,
    .resume {
      display: none;
    }
    .uptime {
      display: none;
    }
    .burger {
      display: flex;
    }
    .mobile-menu {
      display: flex;
      flex-direction: column;
      padding: 8px 20px 16px;
      border-top: 1px solid var(--border-soft);
    }
    .mobile-menu button, .mobile-menu a {
      background: none;
      border: none;
      color: var(--text-dim);
      text-align: left;
      padding: 12px 0;
      font-size: 14px;
      text-decoration: none;
      border-bottom: 1px solid var(--border-soft);
    }
    .more-hint {
      padding: 12px 0 0;
      font-size: 11.5px;
      color: var(--text-faint);
    }
    .more-hint .accent {
      color: var(--accent);
    }
  }
</style>
