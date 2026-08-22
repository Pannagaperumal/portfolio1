<script>
  import { writing, talks } from './data.js'
  import { reveal } from './reveal.js'

  function formatDate(iso) {
    return new Date(iso).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
  }
</script>

<section id="elsewhere" class="section">
  <div class="container">
    <div class="section-head reveal" use:reveal>
      <p class="eyebrow">elsewhere</p>
      <h2 class="section-title">Outside the day job.</h2>
    </div>

    <div class="grid">
      <div class="panel col reveal" use:reveal>
        <p class="col-head mono"># writing</p>
        <ul>
          {#each writing as post}
            <li>
              <a href={post.href} target="_blank" rel="noreferrer">
                <span class="title">{post.title}</span>
                <span class="mono date">{formatDate(post.date)} ↗</span>
              </a>
            </li>
          {/each}
        </ul>
      </div>

      <div class="panel col reveal" use:reveal={{ delay: 90 }}>
        <p class="col-head mono"># talks</p>
        <ul>
          {#each talks as talk}
            <li class="talk">
              <span class="title">{talk.title}</span>
              <span class="mono venue">{talk.venue}</span>
              <p class="detail">{talk.detail}</p>
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </div>
</section>

<style>
  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }

  @media (max-width: 800px) {
    .grid {
      grid-template-columns: 1fr;
    }
  }

  .col {
    padding: 24px 26px;
  }

  .col-head {
    font-size: 11.5px;
    color: var(--accent);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    padding-bottom: 14px;
    margin-bottom: 14px;
    border-bottom: 1px solid var(--border-soft);
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  li a {
    display: flex;
    flex-direction: column;
    gap: 6px;
    text-decoration: none;
    color: var(--text-dim);
    transition: color 0.15s ease;
  }

  li a:hover {
    color: var(--text);
  }

  li a:hover .title {
    color: var(--accent);
  }

  .title {
    font-size: 16px;
    color: var(--text);
    line-height: 1.45;
    transition: color 0.15s ease;
  }

  .date, .venue {
    font-size: 11.5px;
    color: var(--text-faint);
  }

  .talk {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .detail {
    font-size: 14.5px;
    line-height: 1.5;
    margin-top: 4px;
  }
</style>
