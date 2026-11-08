<script>
  import Icon from '../custom/Icon.svelte';

  let { mode = 'light', onToggle } = $props();
</script>

<button type="button" class="theme-toggle" onclick={() => onToggle?.()} aria-label="Toggle dark mode">
  {#if mode === 'light'}
    <Icon name="moon" size={16} />
  {:else}
    <Icon name="sun" size={16} />
  {/if}
</button>

<style>
  .theme-toggle {
    background: var(--color-kumo-fill);
    border: 1px solid var(--color-kumo-line);
    border-radius: 6px;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: var(--text-color-kumo-default);
  }
</style>
