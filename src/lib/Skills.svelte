<script>
  import { skills } from './data.js'
  import { reveal } from './reveal.js'
</script>

<section id="skills" class="section">
  <div class="container">
    <div class="section-head reveal" use:reveal>
      <p class="eyebrow">skills</p>
      <h2 class="section-title">Everything currently running.</h2>
    </div>

    <div class="panel console reveal" use:reveal>
      <div class="list">
        {#each skills as g}
          <div class="group">
            <p class="mono group-label"># {g.group}</p>
            {#each g.items as item}
              <div class="row">
                <span class="dot"></span>
                <span class="mono name">{item}</span>
              </div>
            {/each}
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>

<style>
  .console {
    padding: 22px 24px;
  }

  .list {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }

  @media (max-width: 800px) {
    .list {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 520px) {
    .list {
      grid-template-columns: 1fr;
    }
  }

  .group-label {
    font-size: 11.5px;
    color: var(--text-faint);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 10px;
  }

  .row {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 0;
  }

  .name {
    font-size: 14.5px;
    color: var(--text);
    flex: 1;
  }
</style>
