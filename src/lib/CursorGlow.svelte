<script>
  let mx = $state(50)
  let my = $state(50)

  let lastX = 0
  let lastY = 0
  let ticking = false

  function handleMove(e) {
    lastX = e.clientX
    lastY = e.clientY
    if (ticking) return
    ticking = true
    requestAnimationFrame(() => {
      mx = (lastX / window.innerWidth) * 100
      my = (lastY / window.innerHeight) * 100
      ticking = false
    })
  }

  $effect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    window.addEventListener('pointermove', handleMove, { passive: true })
    return () => window.removeEventListener('pointermove', handleMove)
  })
</script>

<div class="cursor-glow" style="--mx: {mx}%; --my: {my}%" aria-hidden="true"></div>

<style>
  @property --mx {
    syntax: '<percentage>';
    inherits: true;
    initial-value: 50%;
  }
  @property --my {
    syntax: '<percentage>';
    inherits: true;
    initial-value: 50%;
  }

  .cursor-glow {
    position: fixed;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background: radial-gradient(circle 560px at var(--mx) var(--my), rgba(74, 222, 128, 0.06), transparent 70%);
    transition: background 0.15s ease-out;
  }
</style>
