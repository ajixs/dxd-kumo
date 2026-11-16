<script>
  import { Collapsible } from '@dxd/kumo';

  let items = $state([
    { open: false, title: 'What is Kumo?', content: "Kumo is Cloudflare's new design system." },
    { open: false, title: 'How do I use it?', content: 'Install the components and import them.' },
  ]);
</script>

{#each items as item}
  <Collapsible.Root bind:open={item.open}>
    <Collapsible.DefaultTrigger>{item.title}</Collapsible.DefaultTrigger>
    <Collapsible.DefaultPanel>{item.content}</Collapsible.DefaultPanel>
  </Collapsible.Root>
{/each}
