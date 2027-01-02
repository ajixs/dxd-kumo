<script>
  import { Collapsible, Text } from '@dxd/kumo';

  let items = $state([
    { open: false, title: 'What is Kumo?', content: "Kumo is Cloudflare's new design system." },
    {
      open: false,
      title: 'How do I use it?',
      content: 'Install the components and import them into your project.',
    },
    {
      open: false,
      title: 'Is it open source?',
      content: 'Check the repository for license information.',
    },
  ]);
</script>

<div class="w-full space-y-2">
  {#each items as item (item.title)}
    <Collapsible class="w-full" open={item.open} onOpenChange={(o) => (item.open = o)}>
      <Collapsible.DefaultTrigger>{item.title}</Collapsible.DefaultTrigger>
      <Collapsible.DefaultPanel keepMounted>
        <Text>{item.content}</Text>
      </Collapsible.DefaultPanel>
    </Collapsible>
  {/each}
</div>
