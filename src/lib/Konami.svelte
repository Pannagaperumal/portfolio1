<script>
  import { unlock } from './achievements.svelte.js'

  const sequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']
  let progress = 0
  let unlocked = $state(false)

  function handleKey(e) {
    const expected = sequence[progress]
    if (e.key.toLowerCase() === expected.toLowerCase()) {
      progress++
      if (progress === sequence.length) {
        unlocked = true
        unlock('debug')
        progress = 0
      }
    } else {
      progress = e.key === sequence[0] ? 1 : 0
    }
  }

  $effect(() => {
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  })
</script>

{#if unlocked}
  <div class="overlay" role="dialog" aria-label="easter egg">
    <div class="panel box">
      <p class="mono title">🎮 debug mode unlocked</p>
      <p class="fact">
        Fun fact: this boot sequence runs faster than Moxy's bytecode VM computes fib(30) —
        and Moxy is already 3x faster than a tree-walking interpreter.
      </p>
      <button class="btn primary mono" onclick={() => (unlocked = false)}>close</button>
    </div>
  </div>
{/if}

<style>
  .overlay {
    position: fixed;
    inset: 0;
    background: rgba(5, 7, 10, 0.82);
    backdrop-filter: blur(4px);
    z-index: 300;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    animation: fadeIn 0.25s ease;
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  .box {
    max-width: 420px;
    padding: 32px;
    text-align: center;
  }

  .title {
    font-size: 15px;
    color: var(--accent);
    margin-bottom: 14px;
  }

  .fact {
    font-size: 14px;
    line-height: 1.6;
    margin-bottom: 24px;
  }
</style>
