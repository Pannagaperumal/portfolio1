<script>
  import { social } from './data.js'

  function go(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }
</script>

<section id="hero" class="section hero">
  <div class="container grid">
    <div class="copy">
      <p class="eyebrow">backend engineer — event-driven distributed systems</p>
      <h1>I build systems that expect to fail — and keep running anyway.</h1>
      <p class="lede">
        At <strong>Machani Robotics</strong>, I built the NATS/Redis event backbone
        behind a robot's real-time speech pipeline and multi-sensor presence
        detection. Deep enough that I've also built a bytecode VM from scratch,
        just to see how language runtimes really work.
      </p>
      <div class="cta">
        <button class="btn primary" onclick={() => go('projects')}>View the systems →</button>
        <a class="btn" href={social.resume} download>Download résumé</a>
      </div>
      <p class="hint mono">psst — there's a terminal in the corner. try typing <span class="accent">help</span>.</p>
    </div>
  </div>
</section>

<style>
  .hero {
    padding-top: 96px;
    padding-bottom: 80px;
    overflow: hidden;
  }

  .grid {
    max-width: 720px;
  }

  h1 {
    font-size: clamp(32px, 5vw, 52px);
    margin-bottom: 24px;
  }

  .lede {
    font-size: 18px;
    line-height: 1.65;
    max-width: 580px;
    margin-bottom: 36px;
  }

  .lede strong {
    color: var(--text);
  }

  .cta {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 28px;
  }

  .hint {
    font-size: 12.5px;
    color: var(--text-faint);
  }

  .hint .accent {
    color: var(--accent);
  }
</style>
