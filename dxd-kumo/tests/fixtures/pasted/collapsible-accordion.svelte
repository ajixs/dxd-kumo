<script>
  import { Collapsible } from '@dxd/kumo';

  const accordionItems = [
    { title: 'What is Kumo?', content: "Cloudflare's design system." },
    { title: 'How do I install it?', content: 'npm install @dxd/kumo' },
  ];
  let active = $state(0);
</script>

{#each accordionItems as item, i}
  <Collapsible.Root open={active === i} onOpenChange={(o) => active = o ? i : -1}>
    <Collapsible.DefaultTrigger>{item.title}</Collapsible.DefaultTrigger>
    <Collapsible.DefaultPanel>{item.content}</Collapsible.DefaultPanel>
  </Collapsible.Root>
{/each}
