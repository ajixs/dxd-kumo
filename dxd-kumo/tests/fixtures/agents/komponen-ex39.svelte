<script>
  import { Collapsible } from '@dxd/kumo';

  const items = ['What is Kumo?', 'How do I install it?', 'Is it accessible?'];
  let active = $state(0);
</script>

{#each items as item, i (item)}
  <Collapsible
    open={active === i}
    onOpenChange={(open) => (active = open ? i : -1)}
  >
    <Collapsible.DefaultTrigger>{item}</Collapsible.DefaultTrigger>
    <Collapsible.DefaultPanel>{item}</Collapsible.DefaultPanel>
  </Collapsible>
{/each}
