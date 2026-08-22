<script>
  import { principles } from './data.js'
  import { reveal } from './reveal.js'
</script>

<section id="philosophy" class="section">
  <div class="container">
    <div class="section-head reveal" use:reveal>
      <p class="eyebrow">what i stand for</p>
      <h2 class="section-title">Things I won't compromise on.</h2>
    </div>

    <div class="grid">
      {#each principles as p, i}
        <div class="card reveal" use:reveal={{ delay: i * 90 }}>
          <div class="card-head mono">
            <span class="num">0{i + 1}</span>
            <h3>{p.title}</h3>
          </div>
          <p>{p.body}</p>
          <div class="tags">
            {#each p.tags as t}
              <span class="tag mono">{t}</span>
            {/each}
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }

  @media (max-width: 800px) {
    .grid {
      grid-template-columns: 1fr;
    }
  }

  .card {
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 28px;
    transition: border-color 0.2s ease, transform 0.2s ease;
  }

  .card:hover {
    border-color: var(--accent-dim);
    transform: translateY(-2px);
  }

  .card-head {
    display: flex;
    align-items: baseline;
    gap: 14px;
    margin-bottom: 14px;
  }

  .num {
    color: var(--accent);
    font-size: 13px;
  }

  .card h3 {
    font-size: 19px;
  }

  .card p {
    font-size: 16px;
    line-height: 1.7;
    margin-bottom: 18px;
  }

  .tags {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }
</style>
