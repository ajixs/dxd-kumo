<script>
  let { mode = 'light', onToggle } = $props();
</script>

<button type="button" class="theme-toggle" onclick={() => onToggle?.()} aria-label="Toggle dark mode">
  {#if mode === 'light'}☾{:else}☀{/if}
</button>

<style>
  .theme-toggle {
    background: var(--color-kumo-fill);
    border: 1px solid var(--color-kumo-line);
    border-radius: 6px;
    width: 32px; height: 32px;
    cursor: pointer;
    font-size: 16px;
    color: var(--text-color-kumo-default);
  }
</style>
