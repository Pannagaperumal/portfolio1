<script>
  import { sections, social } from './data.js'
  import { unlock } from './achievements.svelte.js'
  import TerminalGame from './TerminalGame.svelte'

  let open = $state(false)
  let showHint = $state(false)
  let activeGame = $state(null)
  let input = $state('')
  let history = $state([])
  let cmdHistory = $state([])
  let histIndex = $state(-1)
  let inputEl = $state(null)
  let scrollEl = $state(null)

  const banner = "pannaga's terminal. type 'help' to see what's available."

  function print(text) {
    history = [...history, text]
  }

  function scrollBottom() {
    requestAnimationFrame(() => {
      if (scrollEl) scrollEl.scrollTop = scrollEl.scrollHeight
    })
  }

  function toggle() {
    open = !open
    dismissHint()
    if (open) {
      unlock('terminal')
      if (history.length === 0) print(banner)
      requestAnimationFrame(() => inputEl?.focus())
    }
  }

  function dismissHint() {
    showHint = false
    try {
      sessionStorage.setItem('pannaga-terminal-hint-seen', '1')
    } catch {
      // storage unavailable — hint just won't be remembered across visits
    }
  }

  const sectionNames = sections.map((s) => s.label)

  function goTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  function run(raw) {
    const trimmed = raw.trim()
    print(`pannaga@systems:~$ ${raw}`)
    if (!trimmed) return
    unlock('root')

    const [cmd, ...rest] = trimmed.split(/\s+/)
    const arg = rest.join(' ')

    switch (cmd.toLowerCase()) {
      case 'help':
        print([
          'commands',
          '────────────────────────────',
          '  <section>      jump to a section',
          '  ls             list all sections',
          '  whoami         who is running this system',
          '  resume         download résumé',
          '  echo <text>    print text',
          '  sudo ...       try it',
          '  snake          play snake',
          '  blocks         play a falling-blocks game',
          '  clear          clear this terminal',
          '  exit           close terminal',
          '',
          'sections: about, philosophy, experience,',
          '          skills, projects, elsewhere, contact',
        ].join('\n'))
        break

      case 'snake':
        activeGame = 'snake'
        break

      case 'blocks':
      case 'tetris':
        activeGame = 'blocks'
        break

      case 'whoami':
        print('pannaga — systems engineer, currently teaching a robot to greet people without a wake word.')
        break

      case 'about':
      case 'philosophy':
      case 'experience':
      case 'projects':
      case 'skills':
      case 'elsewhere':
      case 'contact':
        goTo(cmd === 'about' ? 'hero' : cmd)
        print(`scrolling to #${cmd}...`)
        if (cmd === 'contact') print(`email: ${social.email}`)
        break

      case 'resume':
        print('downloading resume.pdf...')
        window.open(social.resume, '_blank')
        break

      case 'ls':
        print(sectionNames.join('  '))
        break

      case 'sudo':
        if (arg === 'make-coffee') {
          print('☕ brewing... coffee.service failed to start.')
          print("(i'm not a coffee maker, i just build backend systems for robots)")
        } else {
          print('Nice try. Permission denied — you are not root.')
        }
        break

      case 'echo':
        print(arg || '')
        break

      case 'date':
        print(new Date().toString())
        break

      case 'clear':
        history = []
        break

      case 'exit':
        open = false
        break

      default:
        print(`command not found: ${cmd} — type 'help'`)
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    run(input)
    if (input.trim()) {
      cmdHistory = [...cmdHistory, input]
    }
    histIndex = cmdHistory.length
    input = ''
    scrollBottom()
  }

  function handleKeydown(e) {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (cmdHistory.length === 0) return
      histIndex = Math.max(0, histIndex - 1)
      input = cmdHistory[histIndex] ?? ''
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (cmdHistory.length === 0) return
      histIndex = Math.min(cmdHistory.length, histIndex + 1)
      input = cmdHistory[histIndex] ?? ''
    } else if (e.key === 'Escape') {
      open = false
    }
  }

  $effect(() => {
    if (history.length) scrollBottom()
  })

  $effect(() => {
    let seen
    try {
      seen = sessionStorage.getItem('pannaga-terminal-hint-seen')
    } catch {
      seen = null
    }
    if (seen || open) return

    const showTimer = setTimeout(() => (showHint = true), 3500)
    const hideTimer = setTimeout(() => dismissHint(), 10000)
    return () => {
      clearTimeout(showTimer)
      clearTimeout(hideTimer)
    }
  })
</script>

<div class="term-wrap" class:open>
  {#if open}
    <div class="panel term">
      <div class="term-head">
        <span class="mono">pannaga@systems — terminal</span>
        <button class="close" onclick={toggle} aria-label="close terminal">✕</button>
      </div>
      {#if activeGame}
        <TerminalGame game={activeGame} onExit={() => { activeGame = null; requestAnimationFrame(() => inputEl?.focus()) }} />
      {:else}
        <div class="term-body mono" bind:this={scrollEl}>
          {#each history as line}
            <div class="line">{line}</div>
          {/each}
        </div>
        <form class="term-input mono" onsubmit={handleSubmit}>
          <span class="prompt">$</span>
          <input
            bind:this={inputEl}
            bind:value={input}
            onkeydown={handleKeydown}
            autocomplete="off"
            spellcheck="false"
            aria-label="terminal input"
          />
        </form>
      {/if}
    </div>
  {/if}

  {#if showHint}
    <div class="hint-bubble panel mono">
      Nerdy? Use the terminal <span class="arrow">↓</span>
      <button class="hint-close" onclick={dismissHint} aria-label="dismiss hint">✕</button>
    </div>
  {/if}

  <button class="launcher mono" onclick={toggle} aria-expanded={open}>
    <span class="dot"></span>
    {open ? 'close' : 'terminal'}
  </button>
</div>

<style>
  .term-wrap {
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 150;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 10px;
  }

  .launcher {
    background: var(--panel);
    border: 1px solid var(--border);
    color: var(--text-dim);
    font-size: 14.5px;
    padding: 14px 22px;
    border-radius: 100px;
    display: flex;
    align-items: center;
    gap: 10px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  }

  .launcher:hover {
    color: var(--accent);
    border-color: var(--accent-dim);
  }

  .term {
    width: min(560px, calc(100vw - 40px));
    height: 560px;
    max-height: 72vh;
    display: flex;
    flex-direction: column;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.55);
  }

  .hint-bubble {
    position: relative;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 16px;
    font-size: 12.5px;
    color: var(--text);
    border-color: var(--accent-dim);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
    animation: bubbleIn 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  }

  @keyframes bubbleIn {
    from { opacity: 0; transform: translateY(6px) scale(0.96); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }

  .hint-bubble .arrow {
    color: var(--accent);
    animation: bounce 1.2s ease-in-out infinite;
  }

  @keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(3px); }
  }

  .hint-close {
    background: none;
    border: none;
    color: var(--text-faint);
    font-size: 11px;
    padding: 2px;
    margin-left: 2px;
  }

  .hint-close:hover {
    color: var(--danger);
  }

  .term-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-soft);
    font-size: 12px;
    color: var(--text-dim);
  }

  .close {
    background: none;
    border: none;
    color: var(--text-faint);
    font-size: 13px;
  }

  .close:hover {
    color: var(--danger);
  }

  .term-body {
    flex: 1;
    overflow-y: auto;
    padding: 14px 16px;
    font-size: 12.5px;
    line-height: 1.7;
  }

  .line {
    white-space: pre-wrap;
    color: var(--text-dim);
    word-break: break-word;
  }

  .term-input {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-soft);
  }

  .prompt {
    color: var(--accent);
    font-size: 12.5px;
  }

  .term-input input {
    flex: 1;
    background: none;
    border: none;
    outline: none;
    color: var(--text);
    font-family: var(--mono);
    font-size: 12.5px;
    min-width: 0;
  }

  @media (max-width: 520px) {
    .term-wrap {
      right: 12px;
      bottom: 12px;
      left: 12px;
      align-items: stretch;
    }
    .term {
      width: 100%;
    }
    .launcher {
      align-self: flex-end;
    }
  }
</style>
