<script>
  import BootSequence from './lib/BootSequence.svelte'
  import StatusBar from './lib/StatusBar.svelte'
  import Hero from './lib/Hero.svelte'
  import Philosophy from './lib/Philosophy.svelte'
  import Experience from './lib/Experience.svelte'
  import Projects from './lib/Projects.svelte'
  import Skills from './lib/Skills.svelte'
  import Elsewhere from './lib/Elsewhere.svelte'
  import Contact from './lib/Contact.svelte'
  import Terminal from './lib/Terminal.svelte'
  import Konami from './lib/Konami.svelte'
  import ScrollProgress from './lib/ScrollProgress.svelte'
  import ClickPing from './lib/ClickPing.svelte'
  import CursorGlow from './lib/CursorGlow.svelte'
  import AchievementToast from './lib/AchievementToast.svelte'
  import { unlock } from './lib/achievements.svelte.js'

  let booted = $state(sessionStorage.getItem('pannaga-booted') === '1')

  function complete() {
    sessionStorage.setItem('pannaga-booted', '1')
    booted = true
    unlock('init')
  }

  if (sessionStorage.getItem('pannaga-booted') === '1') unlock('init')
</script>

<ScrollProgress />
<ClickPing />
<CursorGlow />
<AchievementToast />

{#if !booted}
  <BootSequence onComplete={complete} />
{/if}

<div class="site" class:visible={booted}>
  <StatusBar />
  <Hero />
  <Philosophy />
  <Experience />
  <Skills />
  <Projects />
  <Elsewhere />
  <Contact />
</div>

<Terminal />
<Konami />

<style>
  .site {
    opacity: 0;
    transition: opacity 0.5s ease;
  }

  .site.visible {
    opacity: 1;
  }
</style>
