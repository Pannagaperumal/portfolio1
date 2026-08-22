<script>
  import { social } from './data.js'
  import { reveal } from './reveal.js'
  import { unlock } from './achievements.svelte.js'

  let copied = $state(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(social.email)
    } catch {
      // clipboard unavailable — fall through, mailto link still works
    }
    copied = true
    unlock('operator')
    setTimeout(() => (copied = false), 1800)
  }
</script>

<section id="contact" class="section">
  <div class="container">
    <div class="panel wrap reveal" use:reveal>
      <p class="eyebrow">contact --init</p>
      <h2>Building something that needs to not fall over? Let's talk.</h2>

      <div class="actions">
        <button class="btn icon-btn" class:copied onclick={copyEmail} aria-label={copied ? 'email copied' : `copy email — ${social.email}`} title={social.email}>
          {#if copied}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          {:else}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-10 6L2 7"></path></svg>
          {/if}
        </button>
        <a class="btn icon-btn" href={social.github} target="_blank" rel="noreferrer" onclick={() => unlock('operator')} aria-label="GitHub" title="GitHub">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.73.5.98 5.24.98 11.52c0 5.02 3.26 9.28 7.79 10.78.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.11-3.17.69-3.84-1.35-3.84-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.69.08-.69 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.72-1.53-2.53-.29-5.19-1.27-5.19-5.63 0-1.24.44-2.26 1.17-3.06-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.14 1.17a10.9 10.9 0 0 1 5.72 0c2.18-1.48 3.14-1.17 3.14-1.17.62 1.57.23 2.73.11 3.02.73.8 1.17 1.82 1.17 3.06 0 4.37-2.67 5.34-5.21 5.62.41.36.77 1.06.77 2.14 0 1.54-.01 2.79-.01 3.17 0 .3.2.66.79.55A11.03 11.03 0 0 0 23.02 11.5C23.02 5.24 18.27.5 12 .5Z"></path></svg>
        </a>
        <a class="btn icon-btn" href={social.linkedin} target="_blank" rel="noreferrer" onclick={() => unlock('operator')} aria-label="LinkedIn" title="LinkedIn">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z"></path></svg>
        </a>
        <a class="btn icon-btn" href={social.resume} download onclick={() => unlock('operator')} aria-label="Download résumé" title="Download résumé">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"></path><path d="m7 10 5 5 5-5"></path><path d="M5 21h14"></path></svg>
        </a>
      </div>
    </div>

    <footer class="foot mono">
      <span>built with svelte, designed to look like the systems i ship.</span>
      <span>© 2026 Pannaga PS</span>
    </footer>
  </div>
</section>

<style>
  .wrap {
    padding: 56px 40px;
    text-align: center;
  }

  .wrap .eyebrow {
    justify-content: center;
  }

  h2 {
    font-size: clamp(24px, 3.4vw, 34px);
    max-width: 640px;
    margin: 0 auto 32px;
  }

  .actions {
    display: flex;
    justify-content: center;
    gap: 12px;
    flex-wrap: wrap;
  }

  .icon-btn {
    width: 48px;
    height: 48px;
    padding: 0;
    justify-content: center;
  }

  .icon-btn svg {
    width: 20px;
    height: 20px;
  }

  .icon-btn.copied {
    border-color: var(--accent-dim);
    color: var(--accent);
  }

  .foot {
    margin-top: 48px;
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;
    font-size: 11.5px;
    color: var(--text-faint);
  }

  @media (max-width: 600px) {
    .wrap {
      padding: 40px 20px;
    }
  }
</style>
