<script>
  let { onComplete } = $props()

  const lines = [
    { text: 'pannaga@systems:~$ ./init.sh', pause: 250 },
    { text: '[ 0.001s ] booting pannaga.dev kernel...', pause: 120 },
    { text: '[ 0.042s ] loading identity ..................... PANNAGA PS', pause: 90 },
    { text: '[ 0.098s ] loading role ......................... Backend Engineer, Distributed Systems', pause: 90 },
    { text: '[ 0.156s ] mounting /experience ................. 2 companies, 0 rollback disasters', pause: 90 },
    { text: '[ 0.203s ] starting presence-detection.service .. OK', pause: 70 },
    { text: '[ 0.241s ] starting s2s-pipeline.service ........ OK', pause: 70 },
    { text: '[ 0.279s ] starting event-bus.nats .............. OK', pause: 70 },
    { text: '[ 0.298s ] starting llm-gateway.service ......... OK', pause: 70 },
    { text: '[ 0.318s ] starting agent-trust-layer.service ... OK', pause: 70 },
    { text: '[ 0.372s ] running self-check ................... expecting failure', pause: 200 },
    { text: '', pause: 80 },
    { text: 'system online.', pause: 0, accent: true },
  ]

  let visibleLines = $state([])
  let doneTyping = $state(false)
  let leaving = $state(false)
  let root = $state(null)

  let skipped = false

  async function play() {
    for (const line of lines) {
      if (skipped) break
      visibleLines.push(line)
      await new Promise((r) => setTimeout(r, line.pause))
    }
    doneTyping = true
  }

  function finish() {
    leaving = true
    setTimeout(() => onComplete?.(), 320)
  }

  function handleKey() {
    if (doneTyping) finish()
    else {
      skipped = true
      visibleLines = lines
      doneTyping = true
    }
  }

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) handleKey()
  else play()

  $effect(() => {
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  })
</script>

<div class="boot" class:leaving bind:this={root} onclick={handleKey} role="presentation">
  <button class="skip" onclick={(e) => { e.stopPropagation(); finish() }}>skip →</button>
  <div class="log" role="log" aria-live="polite">
    {#each visibleLines as line}
      <div class="line" class:accent={line.accent}>{line.text || ' '}</div>
    {/each}
    {#if doneTyping}
      <div class="prompt">press any key or click to continue<span class="cursor"></span></div>
    {/if}
  </div>
</div>

<style>
  .boot {
    position: fixed;
    inset: 0;
    background: #05070a;
    color: #4ade80;
    font-family: var(--mono);
    z-index: 200;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    cursor: pointer;
    transition: opacity 0.32s ease;
  }

  .boot.leaving {
    opacity: 0;
  }

  .log {
    width: 100%;
    max-width: 640px;
    font-size: 13.5px;
    line-height: 1.9;
  }

  @media (min-width: 640px) {
    .log {
      font-size: 14.5px;
    }
  }

  .line {
    white-space: pre-wrap;
    opacity: 0.92;
    animation: fadeIn 0.25s ease;
  }

  .line.accent {
    color: #f0b429;
    font-weight: 700;
    margin-top: 6px;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(2px); }
    to { opacity: 0.92; transform: translateY(0); }
  }

  .prompt {
    margin-top: 18px;
    color: #8b95a5;
  }

  .cursor {
    display: inline-block;
    width: 8px;
    height: 14px;
    background: #4ade80;
    margin-left: 6px;
    vertical-align: middle;
    animation: blink 1s step-end infinite;
  }

  @keyframes blink {
    50% { opacity: 0; }
  }

  .skip {
    position: absolute;
    top: 24px;
    right: 28px;
    background: none;
    border: 1px solid #1c2430;
    color: #8b95a5;
    font-family: var(--mono);
    font-size: 13px;
    padding: 6px 12px;
    border-radius: 100px;
  }

  .skip:hover {
    color: #4ade80;
    border-color: #2a6b47;
  }
</style>
