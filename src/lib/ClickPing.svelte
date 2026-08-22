<script>
  let pings = $state([])
  let nextId = 0

  function spawn(e) {
    if (e.target.closest('input, textarea, .term')) return
    const id = nextId++
    pings.push({ id, x: e.clientX, y: e.clientY })
    setTimeout(() => {
      pings = pings.filter((p) => p.id !== id)
    }, 650)
  }

  $effect(() => {
    window.addEventListener('pointerdown', spawn)
    return () => window.removeEventListener('pointerdown', spawn)
  })
</script>

{#each pings as p (p.id)}
  <span class="ping" style="left: {p.x}px; top: {p.y}px" aria-hidden="true"></span>
{/each}

<style>
  .ping {
    position: fixed;
    width: 8px;
    height: 8px;
    margin: -4px 0 0 -4px;
    border-radius: 50%;
    border: 1.5px solid var(--accent);
    pointer-events: none;
    z-index: 260;
    animation: ping 0.65s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  @keyframes ping {
    0% {
      width: 8px;
      height: 8px;
      margin: -4px 0 0 -4px;
      opacity: 0.7;
    }
    100% {
      width: 46px;
      height: 46px;
      margin: -23px 0 0 -23px;
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ping {
      display: none;
    }
  }
</style>
