<script>
  import { experience } from './data.js'
  import { reveal } from './reveal.js'

  let expanded = $state(new Set([0]))

  function toggle(i) {
    const next = new Set(expanded)
    next.has(i) ? next.delete(i) : next.add(i)
    expanded = next
  }
</script>

<section id="experience" class="section">
  <div class="container">
    <div class="section-head reveal" use:reveal>
      <p class="eyebrow">experience</p>
      <h2 class="section-title">The pipeline so far.</h2>
    </div>

    <div class="timeline">
      <div class="line"></div>
      {#each experience as job, i}
        <div class="node reveal" use:reveal={{ delay: i * 100 }}>
          <div class="marker">
            <span class="dot" class:archived={job.status === 'archived'}></span>
          </div>
          <div class="card panel">
            <button class="head" onclick={() => toggle(i)} aria-expanded={expanded.has(i)}>
              <div>
                <div class="title-row">
                  <h3>{job.role}</h3>
                  <span class="status mono" class:archived={job.status === 'archived'}>
                    {job.status === 'active' ? '● running' : '○ archived'}
                  </span>
                </div>
                <p class="company mono">{job.company} · {job.location} · {job.period}</p>
              </div>
              <span class="chevron mono" class:open={expanded.has(i)}>{expanded.has(i) ? '−' : '+'}</span>
            </button>

            <p class="summary">{job.summary}</p>

            {#if expanded.has(i)}
              <ul class="bullets">
                {#each job.bullets as b}
                  <li>{b}</li>
                {/each}
              </ul>
            {/if}
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .timeline {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 28px;
  }

  .line {
    position: absolute;
    left: 5px;
    top: 6px;
    bottom: 6px;
    width: 1px;
    background: linear-gradient(var(--accent-dim), var(--border));
  }

  @media (max-width: 640px) {
    .line { display: none; }
  }

  .node {
    display: grid;
    grid-template-columns: 12px 1fr;
    gap: 24px;
  }

  @media (max-width: 640px) {
    .node { grid-template-columns: 1fr; }
  }

  .marker {
    padding-top: 26px;
    display: flex;
    justify-content: center;
  }

  @media (max-width: 640px) {
    .marker { display: none; }
  }

  .marker .dot.archived {
    background: var(--text-faint);
    box-shadow: none;
    animation: none;
  }

  .card {
    padding: 24px 26px;
  }

  .head {
    width: 100%;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    background: none;
    border: none;
    color: inherit;
    text-align: left;
    padding: 0;
  }

  .title-row {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
  }

  .title-row h3 {
    font-size: 19px;
  }

  .status {
    font-size: 12px;
    color: var(--accent);
  }

  .status.archived {
    color: var(--text-faint);
  }

  .company {
    font-size: 13px;
    color: var(--text-dim);
    margin-top: 6px;
  }

  .chevron {
    color: var(--accent);
    font-size: 20px;
    flex-shrink: 0;
    line-height: 1;
    padding-top: 2px;
  }

  .summary {
    margin-top: 14px;
    font-size: 16px;
    line-height: 1.65;
  }

  .bullets {
    margin: 18px 0 0;
    padding-left: 18px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .bullets li {
    font-size: 16px;
    color: var(--text-dim);
    line-height: 1.65;
  }
</style>
