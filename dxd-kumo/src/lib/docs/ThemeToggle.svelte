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
    /* 1:1 dengan tombol topbar lain (drawer-btn-inline): flat, tanpa border */
    background: transparent;
    border: none;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: var(--text-color-kumo-default);
  }
</style>
