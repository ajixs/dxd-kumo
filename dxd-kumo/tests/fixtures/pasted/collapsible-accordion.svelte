<script>
  import { Collapsible, Text } from '@dxd/kumo';

  const accordionItems = [
    {
      title: 'What is Kumo?',
      content: "Kumo is Cloudflare's new design system built on Base UI and Tailwind CSS v4.",
    },
    {
      title: 'How do I install it?',
      content: 'Run `npm install @cloudflare/kumo` and import the components you need.',
    },
    {
      title: 'Is it accessible?',
      content:
        'Yes! Kumo is built on Base UI which provides excellent accessibility out of the box.',
    },
  ];
  let active = $state(0);
</script>

<div class="w-full space-y-2">
  {#each accordionItems as item, i (item.title)}
    <Collapsible
      class="w-full"
      open={active === i}
      onOpenChange={(o) => (active = o ? i : -1)}
    >
      <Collapsible.DefaultTrigger>{item.title}</Collapsible.DefaultTrigger>
      <Collapsible.DefaultPanel keepMounted>
        <Text>{item.content}</Text>
      </Collapsible.DefaultPanel>
    </Collapsible>
  {/each}
</div>
