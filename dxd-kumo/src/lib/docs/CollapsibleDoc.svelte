<script>
  import Collapsible from '../custom/Collapsible.svelte';
  import CollapsibleTrigger from '../custom/CollapsibleTrigger.svelte';
  import CollapsiblePanel from '../custom/CollapsiblePanel.svelte';
  import CollapsibleDefaultTrigger from '../custom/CollapsibleDefaultTrigger.svelte';
  import CollapsibleDefaultPanel from '../custom/CollapsibleDefaultPanel.svelte';
  import { COLLAPSIBLE_PANEL_TRANSITION_CLASS } from '../custom/collapsible-variants.js';
  import Button from '../custom/Button.svelte';
  import Input from '../custom/Input.svelte';
  import Text from '../custom/Text.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  let heroOpen = $state(true);
  let basicOpen = $state(false);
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
  let customOpen = $state(false);
  let keepOpen = $state(true);
  let formOpen = $state(true);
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

  const barrelCode = `import { Collapsible } from '@dxd/kumo';`;
  const granularCode = `import { Collapsible } from '@dxd/kumo/components/collapsible';`;
  const usageCode = `<script>
  import { Collapsible } from '@dxd/kumo';
<\/script>

<Collapsible.Root>
  <Collapsible.Trigger>Show details</Collapsible.Trigger>
  <Collapsible.Panel>Content here</Collapsible.Panel>
</Collapsible.Root>`;
  const defaultCode = `<script>
  import { Collapsible } from '@dxd/kumo';

  let open = $state(false);
<\/script>

<Collapsible.Root bind:open={open}>
  <Collapsible.DefaultTrigger>Show details</Collapsible.DefaultTrigger>
  <Collapsible.DefaultPanel>
    Content with border-left accent styling.
  </Collapsible.DefaultPanel>
</Collapsible.Root>`;
  const customTriggerCode = `<script>
  import { Button, Collapsible } from '@dxd/kumo';

  let open = $state(false);
<\/script>

<Collapsible.Root bind:open={open}>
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
</Collapsible.Root>`;
  const basicCode = `<script>
  import { Collapsible } from '@dxd/kumo';

  let open = $state(false);
<\/script>

<Collapsible.Root bind:open={open}>
  <Collapsible.DefaultTrigger>What is Kumo?</Collapsible.DefaultTrigger>
  <Collapsible.DefaultPanel>
    <p>Kumo is Cloudflare's new design system.</p>
  </Collapsible.DefaultPanel>
</Collapsible.Root>`;
  const multipleCode = `<script>
  import { Collapsible } from '@dxd/kumo';

  let items = $state([
    { open: false, title: 'What is Kumo?', content: "Kumo is Cloudflare's new design system." },
    { open: false, title: 'How do I use it?', content: 'Install the components and import them.' },
  ]);
<\/script>

{#each items as item}
  <Collapsible.Root bind:open={item.open}>
    <Collapsible.DefaultTrigger>{item.title}</Collapsible.DefaultTrigger>
    <Collapsible.DefaultPanel>{item.content}</Collapsible.DefaultPanel>
  </Collapsible.Root>
{/each}`;
  const keepMountedCode = `<script>
  import { Collapsible, Input } from '@dxd/kumo';

  let open = $state(false);
<\/script>

<Collapsible.Root bind:open={open}>
  <Collapsible.DefaultTrigger>Edit details</Collapsible.DefaultTrigger>
  <Collapsible.DefaultPanel keepMounted>
    <Input label="Name" placeholder="Type here…" />
  </Collapsible.DefaultPanel>
</Collapsible.Root>`;
  const formCode = `<script>
  import { Button, Collapsible, Input } from '@dxd/kumo';

  let open = $state(false);
<\/script>

<Collapsible.Root bind:open={open}>
  <Collapsible.DefaultTrigger>Contact settings</Collapsible.DefaultTrigger>
  <Collapsible.DefaultPanel>
    <form class="flex max-w-sm flex-col gap-4">
      <Input label="Email" placeholder="user@example.com" type="email" />
      <Input label="Team name" placeholder="Design engineering" />
      <Button type="submit">Save settings</Button>
    </form>
  </Collapsible.DefaultPanel>
</Collapsible.Root>`;
  const accordionCode = `<script>
  import { Collapsible, Text } from '@dxd/kumo';

  const accordionItems = [
    {
      title: 'What is Kumo?',
      content: "Kumo is Cloudflare's new design system built on Base UI and Tailwind CSS v4.",
    },
    {
      title: 'How do I install it?',
      content: 'Run \`npm install @cloudflare/kumo\` and import the components you need.',
    },
    {
      title: 'Is it accessible?',
      content:
        'Yes! Kumo is built on Base UI which provides excellent accessibility out of the box.',
    },
  ];
  let active = $state(0);
<\/script>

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
</div>`;
</script>

<h1>Collapsible</h1>
<p>A composable disclosure component for showing and hiding content.</p>

<ComponentExample code={defaultCode} controlled>
  <Collapsible class="w-full" open={heroOpen} onOpenChange={(o) => (heroOpen = o)}>
    <CollapsibleDefaultTrigger>What is Kumo?</CollapsibleDefaultTrigger>
    <CollapsibleDefaultPanel keepMounted>
      <Text>Kumo is Cloudflare's new design system.</Text>
    </CollapsibleDefaultPanel>
  </Collapsible>
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<p>Collapsible uses a compound component pattern for full composition control.</p>

<h3>With Default Styling</h3>
<p>Use <code>DefaultTrigger</code> and <code>DefaultPanel</code> for the classic Kumo style:</p>
<Snippet code={defaultCode} lang="svelte" />

<h3>Custom Trigger</h3>
<p>
  Use the <code>render</code> snippet on <code>Trigger</code> for full control over the trigger
  element. The snippet receives the primitive props (aria attributes and event handlers) and must
  spread them onto your own element.
</p>
<Snippet code={customTriggerCode} lang="svelte" />

<h2>Examples</h2>

<h3>Basic</h3>
<ComponentExample code={basicCode} controlled>
  <Collapsible class="w-full" open={basicOpen} onOpenChange={(o) => (basicOpen = o)}>
    <CollapsibleDefaultTrigger>What is Kumo?</CollapsibleDefaultTrigger>
    <CollapsibleDefaultPanel keepMounted>
      <Text>Kumo is Cloudflare's new design system.</Text>
    </CollapsibleDefaultPanel>
  </Collapsible>
</ComponentExample>

<h3>Multiple Items</h3>
<ComponentExample code={multipleCode} controlled>
  <div class="w-full space-y-2">
    {#each items as item (item.title)}
      <Collapsible class="w-full" open={item.open} onOpenChange={(o) => (item.open = o)}>
        <CollapsibleDefaultTrigger>{item.title}</CollapsibleDefaultTrigger>
        <CollapsibleDefaultPanel keepMounted>
          <Text>{item.content}</Text>
        </CollapsibleDefaultPanel>
      </Collapsible>
    {/each}
  </div>
</ComponentExample>

<h3>Custom Trigger</h3>
<p>Use <code>Collapsible.Trigger</code> with the <code>render</code> snippet for full control:</p>
<ComponentExample code={customTriggerCode} controlled>
  <Collapsible class="w-full" open={customOpen} onOpenChange={(o) => (customOpen = o)}>
    <CollapsibleTrigger>
      {#snippet render(props)}
        <Button variant="secondary" size="sm" {...props}>
          {customOpen ? 'Hide details' : 'Show details'}
        </Button>
      {/snippet}
    </CollapsibleTrigger>
    <CollapsiblePanel
      keepMounted
      class={`${COLLAPSIBLE_PANEL_TRANSITION_CLASS} mt-3 rounded-lg bg-kumo-tint p-4`}
    >
      <div class="min-h-0 overflow-hidden">
        <Text>This panel uses custom styling instead of the default border-left accent.</Text>
      </div>
    </CollapsiblePanel>
  </Collapsible>
</ComponentExample>

<h3>Keep Mounted</h3>
<p>
  Use <code>keepMounted</code> on <code>DefaultPanel</code> (or <code>Panel</code>) to preserve
  internal state — such as form inputs — when the panel is collapsed:
</p>
<ComponentExample code={keepMountedCode} controlled>
  <Collapsible class="w-full" open={keepOpen} onOpenChange={(o) => (keepOpen = o)}>
    <CollapsibleDefaultTrigger>Edit details</CollapsibleDefaultTrigger>
    <CollapsibleDefaultPanel keepMounted>
      <Text>
        Type something below, then collapse and re-open — your input is preserved because the panel
        stays mounted.
      </Text>
      <Input label="Name" placeholder="Type here…" />
    </CollapsibleDefaultPanel>
  </Collapsible>
</ComponentExample>

<h3>Form Content</h3>
<p>
  Use <code>DefaultPanel</code> with form controls to verify focus rings have enough room inside the
  animated panel:
</p>
<ComponentExample code={formCode} controlled>
  <Collapsible class="w-full" open={formOpen} onOpenChange={(o) => (formOpen = o)}>
    <CollapsibleDefaultTrigger>Contact settings</CollapsibleDefaultTrigger>
    <CollapsibleDefaultPanel keepMounted>
      <form class="flex max-w-sm flex-col gap-4" onsubmit={(event) => event.preventDefault()}>
        <Input label="Email" placeholder="user@example.com" type="email" />
        <Input label="Team name" placeholder="Design engineering" />
        <Button type="submit">Save settings</Button>
      </form>
    </CollapsibleDefaultPanel>
  </Collapsible>
</ComponentExample>

<h3>Accordion Pattern</h3>
<p>Control which item is open to create an accordion where only one item can be expanded at a time:</p>
<ComponentExample code={accordionCode} controlled>
  <div class="w-full space-y-2">
    {#each accordionItems as item, i (item.title)}
      <Collapsible class="w-full" open={active === i} onOpenChange={(o) => (active = o ? i : -1)}>
        <CollapsibleDefaultTrigger>{item.title}</CollapsibleDefaultTrigger>
        <CollapsibleDefaultPanel keepMounted>
          <Text>{item.content}</Text>
        </CollapsibleDefaultPanel>
      </Collapsible>
    {/each}
  </div>
</ComponentExample>

<h2>Sub-components</h2>
<table>
  <thead>
    <tr><th>Component</th><th>Description</th></tr>
  </thead>
  <tbody>
    <tr>
      <td><code>Collapsible.Root</code></td>
      <td>Manages open state. Pass <code>open</code> and <code>onOpenChange</code> for controlled mode.</td>
    </tr>
    <tr>
      <td><code>Collapsible.Trigger</code></td>
      <td>Button that toggles visibility. Use the <code>render</code> snippet for custom elements.</td>
    </tr>
    <tr>
      <td><code>Collapsible.Panel</code></td>
      <td>Container for collapsible content.</td>
    </tr>
    <tr>
      <td><code>Collapsible.DefaultTrigger</code></td>
      <td>Pre-styled trigger with text label and animated caret icon.</td>
    </tr>
    <tr>
      <td><code>Collapsible.DefaultPanel</code></td>
      <td>Pre-styled panel with border-left accent and standard spacing.</td>
    </tr>
  </tbody>
</table>

<h2>API Reference</h2>
<h3>Collapsible.Root</h3>
<PropsTable component="Collapsible" />
<h3>Collapsible.Trigger</h3>
<PropsTable component="CollapsibleTrigger" />
<h3>Collapsible.Panel</h3>
<PropsTable component="CollapsiblePanel" />
<h3>Collapsible.DefaultTrigger</h3>
<PropsTable component="CollapsibleDefaultTrigger" />
<h3>Collapsible.DefaultPanel</h3>
<PropsTable component="CollapsibleDefaultPanel" />
