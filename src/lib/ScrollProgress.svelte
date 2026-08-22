<script>
  import { unlock } from './achievements.svelte.js'

  let pct = $state(0)
  let ticking = false

  function measure() {
    const h = document.documentElement
    const scrolled = h.scrollTop
    const max = h.scrollHeight - h.clientHeight
    pct = max > 0 ? Math.min(100, Math.round((scrolled / max) * 100)) : 0
    if (pct >= 96) unlock('scan')
    ticking = false
  }

  function onScroll() {
    if (ticking) return
    ticking = true
    requestAnimationFrame(measure)
  }

  $effect(() => {
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  })
</script>

<div class="track" aria-hidden="true">
  <div class="fill" style="width: {pct}%"></div>
</div>

<style>
  .track {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    z-index: 250;
    background: transparent;
  }

  .fill {
    height: 100%;
    background: linear-gradient(90deg, var(--accent-dim), var(--accent));
    box-shadow: 0 0 8px 0 rgba(74, 222, 128, 0.6);
    transition: width 0.1s linear;
  }
</style>
