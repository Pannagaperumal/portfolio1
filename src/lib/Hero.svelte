<script>
  import { social } from './data.js'

  function go(id) {
    document.getElementById(id)?.scrollIntoView()
  }
</script>

<section id="hero" class="section hero">
  <div class="container">
    <div class="copy">
      <h1>Pannaga PS</h1>
      <p class="role">Backend engineer — real-time, event-driven systems</p>
      <p class="motto">I build systems that expect to fail — and keep running anyway.</p>
      <p class="lede">
        I work mainly in Go and Python. At Machani Robotics, I own the
        speech-to-speech pipeline and built the NATS/Redis backbone connecting a
        social robot's voice, sensors and UI. I also wrote Moxy, an embeddable
        scripting language for Go with its own bytecode VM.
      </p>
      <div class="cta">
        <button class="btn primary" onclick={() => go('projects')}>View the systems →</button>
        <a class="btn" href={social.resume} download>Download résumé</a>
      </div>
      <div class="links mono">
        <a href={social.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="mailto:{social.email}">Email</a>
      </div>
    </div>
  </div>
</section>

<style>
  .hero {
    padding-top: 72px;
    overflow: hidden;
  }

  .copy {
    max-width: 720px;
  }

  h1 {
    font-size: clamp(40px, 6vw, 64px);
    margin-bottom: 12px;
  }

  .role {
    font-size: clamp(19px, 2.4vw, 24px);
    line-height: 1.35;
    color: var(--text);
    margin-bottom: 20px;
  }

  .motto {
    font-size: 18px;
    font-weight: 600;
    color: var(--accent);
    margin-bottom: 16px;
  }

  .lede {
    font-size: 18px;
    line-height: 1.65;
    max-width: 620px;
    margin-bottom: 32px;
  }

  .cta {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 24px;
  }

  .links {
    display: flex;
    gap: 12px 24px;
    flex-wrap: wrap;
    font-size: 14px;
  }

  .links a {
    color: var(--text-dim);
    text-underline-offset: 4px;
  }

  .links a:hover {
    color: var(--accent);
  }
</style>
