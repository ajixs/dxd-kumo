<script>
  import { Collapsible } from '@dxd/kumo';

  let { mode = 'controlled', onOpenChange = undefined, onBoundChange = undefined } = $props();
  let boundOpen = $state(undefined);

  $effect(() => {
    onBoundChange?.(boundOpen);
  });
</script>

{#if mode === 'controlled'}
  <Collapsible.Root open={false} {onOpenChange}>
    <Collapsible.DefaultTrigger>Toggle</Collapsible.DefaultTrigger>
    <Collapsible.DefaultPanel>Panel</Collapsible.DefaultPanel>
  </Collapsible.Root>
{:else if mode === 'bound-undefined'}
  <Collapsible.Root bind:open={boundOpen}>
    <Collapsible.DefaultTrigger>Toggle</Collapsible.DefaultTrigger>
    <Collapsible.DefaultPanel>Panel</Collapsible.DefaultPanel>
  </Collapsible.Root>
{:else}
  <Collapsible.Root>
    <Collapsible.Trigger onclick={(event) => event.preventDefault()}>Toggle</Collapsible.Trigger>
    <Collapsible.Panel>Panel</Collapsible.Panel>
  </Collapsible.Root>
{/if}
