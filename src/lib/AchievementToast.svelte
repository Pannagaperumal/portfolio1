<script>
  import { state } from './achievements.svelte.js'
</script>

{#if state.toast}
  <div class="toast panel mono" role="status">
    <span class="icon">🏆</span>
    <div>
      <p class="label">achievement unlocked</p>
      <p class="title">{state.toast.title}</p>
      <p class="desc">{state.toast.desc}</p>
    </div>
  </div>
{/if}

<style>
  .toast {
    position: fixed;
    top: 72px;
    right: 20px;
    z-index: 220;
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 14px 18px;
    max-width: 300px;
    animation: slideIn 0.35s cubic-bezier(0.16, 1, 0.3, 1);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
  }

  @keyframes slideIn {
    from { opacity: 0; transform: translateY(-12px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .icon {
    font-size: 20px;
    line-height: 1;
  }

  .label {
    font-size: 10px;
    color: var(--accent);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin-bottom: 4px;
  }

  .title {
    font-size: 13px;
    color: var(--text);
    font-weight: 600;
    margin-bottom: 2px;
  }

  .desc {
    font-size: 11.5px;
    color: var(--text-dim);
  }

  @media (max-width: 480px) {
    .toast {
      left: 12px;
      right: 12px;
      transform: none;
      max-width: none;
    }
    @keyframes slideIn {
      from { opacity: 0; transform: translateY(-12px); }
      to { opacity: 1; transform: translateY(0); }
    }
  }
</style>
