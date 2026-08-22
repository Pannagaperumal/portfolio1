<script>
  import { projects } from './data.js'
  import { reveal } from './reveal.js'
  import { unlock } from './achievements.svelte.js'
  import FlowDiagram from './FlowDiagram.svelte'

  let expanded = $state(new Set())
  let inspected = new Set()

  function toggle(slug) {
    const next = new Set(expanded)
    next.has(slug) ? next.delete(slug) : next.add(slug)
    expanded = next

    inspected.add(slug)
    if (inspected.size >= projects.length) unlock('architect')
  }
</script>

<section id="projects" class="section">
  <div class="container">
    <div class="section-head reveal" use:reveal>
      <p class="eyebrow">projects</p>
      <h2 class="section-title">Systems I built because I wanted to understand them fully.</h2>
    </div>

    <div class="stack">
      {#each projects as p, i}
        <div
          class="card panel reveal"
          class:expanded={expanded.has(p.slug)}
          use:reveal={{ delay: i * 100 }}
          role="button"
          tabindex="0"
          aria-expanded={expanded.has(p.slug)}
          onclick={() => toggle(p.slug)}
          onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(p.slug) } }}
        >
          <a class="source-link mono" href={p.href} target="_blank" rel="noreferrer" onclick={(e) => e.stopPropagation()}>source ↗</a>
          <div class="top">
            <div>
              <p class="tagline mono">{p.tagline}</p>
              <h3>{p.name}</h3>
              <p class="pitch">{p.pitch}</p>
            </div>
          </div>

          <div class="metrics">
            {#each p.metrics as m}
              <span class="tag mono">{m}</span>
            {/each}
          </div>

          <div class="expand-cue mono">
            <span>{expanded.has(p.slug) ? 'architecture' : 'view architecture'}</span>
            <span class="chevron" aria-hidden="true">⌄</span>
          </div>

          {#if expanded.has(p.slug)}
            <div class="detail">
              <p>{p.detail}</p>
              <div class="diagram-wrap">
                <FlowDiagram slug={p.slug} />
              </div>
              <div class="stackTags">
                {#each p.stack as s}
                  <span class="tag mono">{s}</span>
                {/each}
              </div>
            </div>
          {/if}
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .stack {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .card {
    position: relative;
    padding: 28px;
    cursor: pointer;
    transition: border-color 0.15s ease;
  }

  .card:hover {
    border-color: var(--accent-dim);
  }

  .card:focus-visible {
    outline: 2px solid var(--accent-dim);
    outline-offset: 2px;
  }

  .source-link {
    position: absolute;
    top: 20px;
    right: 22px;
    font-size: 12px;
    color: var(--text-faint);
    text-decoration: none;
    transition: color 0.15s ease;
  }

  .source-link:hover {
    color: var(--accent);
  }

  .top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 20px;
    flex-wrap: wrap;
  }

  .tagline {
    font-size: 12px;
    color: var(--accent);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin-bottom: 8px;
  }

  h3 {
    font-size: 24px;
    margin-bottom: 10px;
  }

  .pitch {
    font-size: 16px;
    line-height: 1.65;
    max-width: 520px;
  }

  .metrics {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-top: 20px;
  }

  .expand-cue {
    margin-top: 20px;
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--text-faint);
    font-size: 12.5px;
    transition: color 0.15s ease;
  }

  .card:hover .expand-cue,
  .card.expanded .expand-cue {
    color: var(--accent);
  }

  .chevron {
    display: inline-block;
    transition: transform 0.2s ease;
  }

  .card.expanded .chevron {
    transform: rotate(180deg);
  }

  .detail {
    margin-top: 22px;
    padding-top: 22px;
    border-top: 1px solid var(--border-soft);
    animation: open 0.3s ease;
  }

  @keyframes open {
    from { opacity: 0; transform: translateY(-6px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .detail p {
    font-size: 16px;
    line-height: 1.7;
    margin-bottom: 22px;
  }

  .diagram-wrap {
    background: var(--panel-2);
    border: 1px solid var(--border-soft);
    border-radius: var(--radius);
    padding: 20px 16px 8px;
    margin-bottom: 20px;
    overflow-x: auto;
  }

  .diagram-wrap :global(.diagram) {
    min-width: 480px;
  }

  .stackTags {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }
</style>
