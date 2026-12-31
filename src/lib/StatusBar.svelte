<script>
  import { tick } from 'svelte'
  import { primaryNav, social } from './data.js'

  let menuOpen = $state(false)

  async function go(id) {
    menuOpen = false
    await tick() // closing the menu moves the page, so scroll after it
    document.getElementById(id)?.scrollIntoView()
  }
</script>

<header class="bar">
  <div class="container inner">
    <button class="brand mono" onclick={() => go('hero')}>
      <span class="dot"></span>
      pannaga@systems
    </button>

    <nav class="links">
      {#each primaryNav as s}
        <button class="mono" onclick={() => go(s.id)}>{s.label}</button>
      {/each}
    </nav>

    <div class="divider" aria-hidden="true"></div>

    <a class="mono resume" href={social.resume} download>resume.pdf ↓</a>

    <button class="burger" aria-label="menu" aria-expanded={menuOpen} onclick={() => (menuOpen = !menuOpen)}>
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
    white-space: nowrap;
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

  @media (max-width: 900px) {
    .links {
      display: none;
    }
    .divider,
    .resume {
      display: none;
    }
    .burger {
      display: flex;
      margin-left: auto;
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
      font-size: 13px;
      color: var(--text-faint);
    }
    .more-hint .accent {
      color: var(--accent);
    }
  }
</style>
