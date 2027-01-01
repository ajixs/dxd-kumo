<script>
  import { Tabs } from '@dxd/kumo/components/tabs';

  let { label, items, value = $bindable(), panel, class: klass = '' } = $props();
</script>

{#if items.length}
  <div class={`views ${klass}`}>
    <Tabs.Root variant="underline" bind:value>
      <Tabs.List aria-label={label}>
        {#each items as item (item.value)}
          <Tabs.Trigger value={item.value} disabled={!!item.disabled}>{item.label}</Tabs.Trigger>
        {/each}
      </Tabs.List>
      {#each items as item (item.value)}
        <Tabs.Content value={item.value}>{@render panel(item.value)}</Tabs.Content>
      {/each}
    </Tabs.Root>
  </div>
{/if}

<style>
  .views { min-width: 0; }
  .views :global([data-kumo-part="root"][data-kumo-component="Tabs"]) { display: block; width: 100%; }
  .views :global([role="tablist"]) {
    display: flex;
    gap: 1rem;
    overflow-x: auto;
    border-bottom: 1px solid var(--color-kumo-line);
  }
  .views :global([role="tab"]) {
    flex: none;
    min-height: 2.5rem;
    font-size: 0.875rem;
    color: var(--text-color-kumo-subtle);
    border-bottom: 2px solid transparent;
    cursor: pointer;
  }
  .views :global([role="tab"]:focus-visible) { outline: 2px solid currentColor; outline-offset: -3px; }
  .views :global([role="tab"][aria-selected="true"]) {
    font-weight: 600;
    color: var(--text-color-kumo-default);
    border-bottom-color: var(--text-color-kumo-link);
  }
  .views :global([role="tab"]:disabled) { opacity: 0.5; cursor: default; }
  .views :global([role="tabpanel"]) { padding-top: 1rem; }
</style>
