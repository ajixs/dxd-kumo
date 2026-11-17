<script>
  // Fixture that mirrors the Collapsible docs snippets verbatim, using the
  // compound API from the barrel entry point, so the documented examples are
  // compile-checked and exercised against the real components.
  import { Collapsible } from '@dxd/kumo';
  import Button from '../../src/lib/custom/Button.svelte';
  import Input from '../../src/lib/custom/Input.svelte';

  let {
    mode = 'default',
    open = $bindable(false),
    onOpenChange = undefined,
  } = $props();

  let items = $state([
    { open: false, title: 'What is Kumo?', content: "Kumo is Cloudflare's new design system." },
    { open: false, title: 'How do I use it?', content: 'Install the components and import them.' },
  ]);
  let active = $state(0);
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
</script>

{#if mode === 'default'}
  <!-- docs: defaultCode -->
  <Collapsible.Root bind:open>
    <Collapsible.DefaultTrigger>Show details</Collapsible.DefaultTrigger>
    <Collapsible.DefaultPanel>
      Content with border-left accent styling.
    </Collapsible.DefaultPanel>
  </Collapsible.Root>
{:else if mode === 'custom-trigger'}
  <!-- docs: customTriggerCode -->
  <Collapsible.Root bind:open>
    <Collapsible.Trigger>
      {#snippet render(props)}
        <Button variant="secondary" size="sm" {...props}>
          {open ? 'Hide details' : 'Show details'}
        </Button>
      {/snippet}
    </Collapsible.Trigger>
    <Collapsible.Panel class="mt-3 rounded-lg bg-kumo-tint p-4">
      Custom styled panel content.
    </Collapsible.Panel>
  </Collapsible.Root>
{:else if mode === 'keep-mounted'}
  <!-- docs: keepMountedCode -->
  <Collapsible.Root bind:open>
    <Collapsible.DefaultTrigger>Edit details</Collapsible.DefaultTrigger>
    <Collapsible.DefaultPanel keepMounted>
      <Input label="Name" placeholder="Type here…" />
    </Collapsible.DefaultPanel>
  </Collapsible.Root>
{:else if mode === 'multiple'}
  <!-- docs: multipleCode -->
  {#each items as item (item.title)}
    <Collapsible.Root bind:open={item.open}>
      <Collapsible.DefaultTrigger>{item.title}</Collapsible.DefaultTrigger>
      <Collapsible.DefaultPanel>{item.content}</Collapsible.DefaultPanel>
    </Collapsible.Root>
  {/each}
{:else if mode === 'accordion'}
  <!-- docs: accordionCode -->
  {#each accordionItems as item, i (item.title)}
    <Collapsible.Root open={active === i} onOpenChange={(o) => (active = o ? i : -1)}>
      <Collapsible.DefaultTrigger>{item.title}</Collapsible.DefaultTrigger>
      <Collapsible.DefaultPanel>{item.content}</Collapsible.DefaultPanel>
    </Collapsible.Root>
  {/each}
{:else}
  <!-- docs: basicCode -->
  <Collapsible.Root bind:open>
    <Collapsible.DefaultTrigger>What is Kumo?</Collapsible.DefaultTrigger>
    <Collapsible.DefaultPanel>
      <p>Kumo is Cloudflare's new design system.</p>
    </Collapsible.DefaultPanel>
  </Collapsible.Root>
{/if}
