<script>
  import { Button, Collapsible, Text } from '@dxd/kumo';

  let open = $state(false);
</script>

<Collapsible class="w-full" bind:open={open}>
  <Collapsible.Trigger>
    {#snippet render(props)}
      <Button variant="secondary" size="sm" {...props}>
        {open ? 'Hide details' : 'Show details'}
      </Button>
    {/snippet}
  </Collapsible.Trigger>
  <Collapsible.Panel
    keepMounted
    class='mt-3 rounded-lg bg-kumo-tint p-4 h-[var(--collapsible-panel-height,var(--bits-collapsible-content-height,auto))] overflow-hidden transition-[height,opacity] duration-100 ease-out data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0 [&[hidden]:not([hidden="until-found"])]:hidden'
  >
    <div class="min-h-0 overflow-hidden">
      <Text>This panel uses custom styling instead of the default border-left accent.</Text>
    </div>
  </Collapsible.Panel>
</Collapsible>
