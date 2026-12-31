<script>
  import { projects, alsoBuilt } from './data.js'
  import { reveal } from './reveal.js'
  import FlowDiagram from './FlowDiagram.svelte'

  let expanded = $state(new Set())

  function toggle(slug) {
    const next = new Set(expanded)
    next.has(slug) ? next.delete(slug) : next.add(slug)
    expanded = next
  }
</script>

<section id="projects" class="section">
  <div class="container">
    <div class="section-head reveal" use:reveal>
      <h2 class="section-title">Projects</h2>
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
          <a class="source-link mono" href={p.href} target="_blank" rel="noreferrer" aria-label="{p.name} source" onclick={(e) => e.stopPropagation()} onkeydown={(e) => e.stopPropagation()}>source ↗</a>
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
              <p><strong class="mono">when it breaks</strong> {p.fails}</p>
              <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions, a11y_media_has_caption -->
              <video
                controls
                preload="none"
                poster={p.video.replace('.mp4', '.jpg')}
                src={p.video}
                aria-label="{p.name} in 30 seconds. All of its information is shown as text."
                onclick={(e) => e.stopPropagation()}
                onkeydown={(e) => e.stopPropagation()}
              ></video>
              <div class="diagram-wrap">
                <FlowDiagram slug={p.slug} />
              </div>
              <div class="stackTags">
                {#each p.stack as s}
                  <span class="tag mono">{s}</span>
                {/each}
              </div>
              <a class="proof mono" href={p.proof} target="_blank" rel="noreferrer" onclick={(e) => e.stopPropagation()} onkeydown={(e) => e.stopPropagation()}>how the numbers were measured ↗</a>
            </div>
          {/if}
        </div>
      {/each}
    </div>

    <h3 class="also-head">Also built</h3>
    <ul class="also">
      {#each alsoBuilt as p}
        <li>
          <span class="name">{p.name}</span>
          <span class="desc">{p.pitch}</span>
          <a class="mono" href={p.href} target="_blank" rel="noreferrer" aria-label="{p.name} {p.linkLabel ?? 'source'}">{p.linkLabel ?? 'source'} ↗</a>
        </li>
      {/each}
    </ul>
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

  .source-link {
    position: absolute;
    top: 20px;
    right: 22px;
    font-size: 13px;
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
    padding-right: 72px; /* room for the source link */
    font-size: 13px;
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
    font-size: 13px;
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

  .detail strong {
    display: block;
    color: var(--accent);
    font-size: 13px;
    font-weight: 500;
  }

  .detail video {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    border: 1px solid var(--border-soft);
    border-radius: var(--radius);
    margin-bottom: 20px;
  }

  .proof {
    display: inline-block;
    margin-top: 18px;
    font-size: 13px;
    color: var(--accent);
  }

  .diagram-wrap {
    background: var(--panel-2);
    border: 1px solid var(--border-soft);
    border-radius: var(--radius);
    padding: 20px 16px 8px;
    margin-bottom: 20px;
    overflow-x: auto;
  }

  /* Keeps the 11px labels at 13px or more. Small screens scroll the diagram. */
  .diagram-wrap :global(.diagram) {
    min-width: 900px;
  }

  .stackTags {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }

  .also-head {
    font-size: 19px;
    margin: 32px 0 8px;
  }

  .also {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .also li {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 4px 16px;
    padding: 12px 0;
    border-top: 1px solid var(--border);
  }

  .also .name {
    font-weight: 600;
    width: 64px;
  }

  .also .desc {
    flex: 1 1 260px;
    color: var(--text-dim);
  }

  .also a {
    font-size: 13px;
    color: var(--text-faint);
    text-decoration: none;
  }

  .also a:hover {
    color: var(--accent);
  }
</style>
