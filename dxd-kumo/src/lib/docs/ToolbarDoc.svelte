<script>
  // Toolbar docs page — mirrors upstream
  // packages/kumo-docs-astro/src/pages/components/toolbar.mdx (+ ToolbarDemo.tsx).
  import Toolbar from '../custom/toolbar-compound.js';
  import { TOOLBAR_CONTROL_STYLES } from '../custom/toolbar-variants.js';
  import { cn } from '../../utils/cn.js';
  import InputGroupAddon from '../custom/InputGroupAddon.svelte';
  import InputGroupInput from '../custom/InputGroupInput.svelte';
  import InputGroupSuffix from '../custom/InputGroupSuffix.svelte';
  import { Select } from '../components/select.js';
  import { Combobox } from '../components/combobox.js';
  import Icon from '../custom/Icon.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const barrelCode = `import { Toolbar } from "@dxd/kumo";`;
  const granularCode = `import { Toolbar } from "@dxd/kumo/components/toolbar";`;

  const usageCode = `<script>
  import { Icon, InputGroupAddon, InputGroupInput, Toolbar } from '@dxd/kumo';
<\/script>

<Toolbar>
  <Toolbar.InputGroup aria-label="Search DNS records">
    <InputGroupAddon>
      <Icon name="magnifying-glass" />
    </InputGroupAddon>
    <InputGroupInput placeholder="Search DNS records" />
  </Toolbar.InputGroup>
  <Toolbar.Button icon="funnel-simple" aria-label="Filter" />
</Toolbar>`;

  const selectCode = `<script>
  import { Select, Toolbar, TOOLBAR_CONTROL_STYLES } from '@dxd/kumo';
<\/script>

<Toolbar>
  <Toolbar.Button icon="funnel-simple">Filter</Toolbar.Button>
  <Select
    aria-label="Sort records"
    defaultValue="name"
    items={{ name: "Name", created: "Created date", status: "Status" }}
    class={TOOLBAR_CONTROL_STYLES}
  />
  <Toolbar.Button icon="gear-six" aria-label="View settings" />
</Toolbar>`;

  const comboboxCode = `<script>
  import { Combobox, Toolbar } from '@dxd/kumo';
<\/script>

<Toolbar class="w-full max-w-md">
  <Toolbar.Button icon="funnel-simple">Status</Toolbar.Button>
  <Combobox items={['All records', 'Active', 'Paused', 'Failed']}>
    <Combobox.TriggerInput
      aria-label="Filter status"
      class="flex-1"
      placeholder="Filter status…"
    />
    <Combobox.Content>
      <Combobox.List>
        {#each ['All records', 'Active', 'Paused', 'Failed'] as item}
          <Combobox.Item value={item}>{item}</Combobox.Item>
        {/each}
      </Combobox.List>
      <Combobox.Empty>No matching statuses.</Combobox.Empty>
    </Combobox.Content>
  </Combobox>
</Toolbar>`;

  const mixedControlsCode = `<script>
  import { Toolbar } from '@dxd/kumo';
<\/script>

<Toolbar class="w-full max-w-md">
  <Toolbar.Input
    aria-label="Search DNS records"
    placeholder="Search DNS records"
    class="flex-1"
  />
  <Toolbar.Button icon="funnel-simple" aria-label="Filter" />
  <Toolbar.Button icon="gear-six" aria-label="Settings" />
</Toolbar>`;

  const inputGroupCode = `<script>
  import { InputGroupInput, InputGroupSuffix, Toolbar } from '@dxd/kumo';
<\/script>

<Toolbar class="w-full max-w-lg">
  <Toolbar.InputGroup aria-label="Worker subdomain" class="flex-1">
    <InputGroupInput placeholder="my-worker" />
    <InputGroupSuffix>.workers.dev</InputGroupSuffix>
  </Toolbar.InputGroup>
  <Toolbar.Button>Visit</Toolbar.Button>
</Toolbar>`;

  const sizesCode = `<script>
  import { Toolbar } from '@dxd/kumo';
<\/script>

{#each ['xs', 'sm', 'base', 'lg'] as size}
  <div class="flex items-center gap-3">
    <span class="w-10 text-sm text-kumo-subtle">{size}</span>
    <Toolbar {size} class="w-fit">
      <Toolbar.Input aria-label="{size} search" placeholder="Search..." />
      <Toolbar.Button>Apply</Toolbar.Button>
    </Toolbar>
  </div>
{/each}`;

  const actionsCode = `<script>
  import { Toolbar } from '@dxd/kumo';
<\/script>

<Toolbar>
  <Toolbar.Button icon="upload-simple">Upload</Toolbar.Button>
  <Toolbar.Button icon="download-simple">Download</Toolbar.Button>
</Toolbar>`;

  const linksCode = `<script>
  import { Toolbar } from '@dxd/kumo';
<\/script>

<Toolbar>
  <Toolbar.Link href="/components/button" icon="book-open">
    Button documentation
  </Toolbar.Link>
  <Toolbar.Button icon="download-simple">Download</Toolbar.Button>
</Toolbar>`;

  const labelsCode = `<script>
  import { Toolbar } from '@dxd/kumo';
<\/script>

<Toolbar class="w-full max-w-lg">
  <Toolbar.Input
    aria-label="Search records"
    class="flex-1"
    placeholder="Search"
  />
  <Toolbar.Button icon="magnifying-glass" aria-label="Search" />
</Toolbar>`;

  const selectCompositionCode = `<script>
  import { Select, Toolbar, TOOLBAR_CONTROL_STYLES } from '@dxd/kumo';
<\/script>

<Toolbar>
  <Select
    aria-label="Sort records"
    disabled
    items={{ name: "Name" }}
    class={TOOLBAR_CONTROL_STYLES}
  />
</Toolbar>`;

  const comboboxCompositionCode = `<script>
  import { Combobox, Toolbar, TOOLBAR_CONTROL_STYLES } from '@dxd/kumo';

  const items = ['All records', 'Active', 'Paused', 'Failed'];
<\/script>

<Toolbar>
  <Combobox items={items}>
    <Combobox.TriggerInput
      aria-label="Filter records"
      class={TOOLBAR_CONTROL_STYLES}
    />
    <Combobox.Content>
      <Combobox.List>
        {#snippet children(item)}<Combobox.Item value={item}>{item}</Combobox.Item>{/snippet}
      </Combobox.List>
    </Combobox.Content>
  </Combobox>
</Toolbar>`;

  const toolbarSizes = ['xs', 'sm', 'base', 'lg'];
  const comboboxItems = ['All records', 'Active', 'Paused', 'Failed'];
</script>

<h1>Toolbar</h1>
<p>Compose explicit toolbar controls into one clean grouped card.</p>

<!-- Hero: basic toolbar with an InputGroup and adjacent action buttons. -->
<ComponentExample code={usageCode} controlled>
  <Toolbar class="w-full max-w-md">
    <Toolbar.InputGroup aria-label="Search DNS records" class="flex-1">
      <InputGroupAddon>
        <Icon name="magnifying-glass" />
      </InputGroupAddon>
      <InputGroupInput placeholder="Search DNS records" />
    </Toolbar.InputGroup>
    <Toolbar.Button aria-label="Filter">
      {#snippet icon()}<Icon name="funnel-simple" />{/snippet}
    </Toolbar.Button>
    <Toolbar.Button aria-label="Settings">
      {#snippet icon()}<Icon name="gear-six" />{/snippet}
    </Toolbar.Button>
  </Toolbar>
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<p>
  Use <code>Toolbar</code> when multiple controls should read as one compact toolbar or
  filter card. Use <code>Toolbar.Button</code>, <code>Toolbar.Link</code>,
  <code>Toolbar.Input</code>, and <code>Toolbar.InputGroup</code> directly. Compose Select
  and Combobox triggers with those toolbar controls by rendering them inside the toolbar
  with the toolbar control classes.
</p>
<Snippet code={usageCode} lang="svelte" />

<h2>Behavior</h2>
<p>Toolbar item components intentionally own grouped control presentation:</p>
<ul>
  <li>Every <code>Toolbar.*</code> control uses the <code>base</code> size by default.</li>
  <li>
    The Toolbar <code>size</code> prop remains available for compatibility but is
    deprecated; omit it for the base size.
  </li>
  <li>
    <code>Toolbar.Button</code> always renders with quiet toolbar button styling and stays
    in the roving focus order while disabled (<code>aria-disabled</code>).
  </li>
  <li>
    <code>Toolbar.Link</code> renders a <code>LinkButton</code> with quiet toolbar styling
    and participates in arrow-key navigation.
  </li>
  <li>
    <code>Toolbar.InputGroup</code> passes props directly to <code>InputGroup</code> with
    the resolved toolbar size.
  </li>
  <li>Adjacent toolbar items share borders and only the Toolbar's outer corners are rounded.</li>
  <li>
    Select and Combobox retain their value behavior, popup portals, filtering, and form
    inputs while joining toolbar arrow-key navigation.
  </li>
  <li>
    <strong>Note for this port:</strong> a Select or Combobox rendered <em>without</em> the
    toolbar control classes still joins the roving focus order. The React version gates
    focus participation on a <code>render</code> prop that swaps in a real
    <code>Toolbar.Button</code>, but this port derives the roving order from the rendered
    DOM, so any focusable child participates.
    What the classes control is purely visual: without them the control keeps its own
    border, ring, and shadow and reads as a separate control sitting inside the group.
  </li>
</ul>

<h2>Examples</h2>

<h3>Select</h3>
<p>
  Select keeps its regular root props, including <code>items</code>. Give the trigger the
  toolbar control classes so that trigger becomes a toolbar item without replacing the
  Select root.
</p>
<ComponentExample code={selectCode} controlled>
  <Toolbar>
    <Toolbar.Button>
      {#snippet icon()}<Icon name="funnel-simple" />{/snippet}
      Filter
    </Toolbar.Button>
    <Select
      aria-label="Sort records"
      defaultValue="name"
      items={{ name: 'Name', created: 'Created date', status: 'Status' }}
      class={TOOLBAR_CONTROL_STYLES}
    />
    <Toolbar.Button aria-label="View settings">
      {#snippet icon()}<Icon name="gear-six" />{/snippet}
    </Toolbar.Button>
  </Toolbar>
</ComponentExample>

<h3>Combobox</h3>
<p>
  Compose an editable Combobox trigger with the toolbar control classes. In a horizontal
  toolbar, place an editable trigger last so left and right arrows can continue to serve
  both text-cursor and toolbar navigation predictably.
</p>
<ComponentExample code={comboboxCode} controlled>
  <Toolbar class="w-full max-w-md">
    <Toolbar.Button>
      {#snippet icon()}<Icon name="funnel-simple" />{/snippet}
      Status
    </Toolbar.Button>
    <Combobox items={comboboxItems}>
      <Combobox.TriggerInput
        aria-label="Filter status"
        class={cn(TOOLBAR_CONTROL_STYLES, 'flex-1')}
        placeholder="Filter status…"
      />
      <Combobox.Content>
        <Combobox.List>
          {#each comboboxItems as item (item)}
            <Combobox.Item value={item}>{item}</Combobox.Item>
          {/each}
        </Combobox.List>
        <Combobox.Empty>No matching statuses.</Combobox.Empty>
      </Combobox.Content>
    </Combobox>
  </Toolbar>
</ComponentExample>

<h3>Input Shorthand</h3>
<p>Use <code>Toolbar.Input</code> for simple text inputs that do not need addons.</p>
<ComponentExample code={mixedControlsCode} controlled>
  <Toolbar class="w-full max-w-md">
    <Toolbar.Input
      aria-label="Search DNS records"
      placeholder="Search DNS records"
      class="flex-1"
    />
    <Toolbar.Button aria-label="Filter">
      {#snippet icon()}<Icon name="funnel-simple" />{/snippet}
    </Toolbar.Button>
    <Toolbar.Button aria-label="Settings">
      {#snippet icon()}<Icon name="gear-six" />{/snippet}
    </Toolbar.Button>
  </Toolbar>
</ComponentExample>

<h3>Input Group</h3>
<p>
  Use <code>Toolbar.InputGroup</code> when one toolbar item needs its own inline addon or
  suffix.
</p>
<ComponentExample code={inputGroupCode} controlled>
  <Toolbar class="w-full max-w-lg">
    <Toolbar.InputGroup aria-label="Worker subdomain" class="flex-1">
      <InputGroupInput placeholder="my-worker" />
      <InputGroupSuffix>.workers.dev</InputGroupSuffix>
    </Toolbar.InputGroup>
    <Toolbar.Button>Visit</Toolbar.Button>
  </Toolbar>
</ComponentExample>

<h3>Deprecated sizing</h3>
<p>
  The <code>size</code> prop still supports <code>xs</code>, <code>sm</code>,
  <code>base</code>, and <code>lg</code> for compatibility, but it is deprecated and will
  be removed in a future major release. Omit it to use the default <code>base</code> size.
</p>
<ComponentExample code={sizesCode} controlled>
  <div class="grid gap-3">
    {#each toolbarSizes as size (size)}
      <div class="flex items-center gap-3">
        <span class="w-10 text-sm text-kumo-subtle">{size}</span>
        <Toolbar {size} class="w-fit">
          <Toolbar.Input aria-label={`${size} search`} class="w-32" placeholder="Search..." />
          <Toolbar.Button>Apply</Toolbar.Button>
        </Toolbar>
      </div>
    {/each}
  </div>
</ComponentExample>

<h3>Button Actions</h3>
<p>Toolbar buttons use quiet styling so grouped actions remain visually quiet and consistent.</p>
<ComponentExample code={actionsCode} controlled>
  <Toolbar>
    <Toolbar.Button>
      {#snippet icon()}<Icon name="upload-simple" />{/snippet}
      Upload
    </Toolbar.Button>
    <Toolbar.Button>
      {#snippet icon()}<Icon name="download-simple" />{/snippet}
      Download
    </Toolbar.Button>
  </Toolbar>
</ComponentExample>

<h3>Links</h3>
<p>
  Use <code>Toolbar.Link</code> for navigation actions. It accepts <code>LinkButton</code>
  props except for <code>size</code> and <code>variant</code>, which are controlled by the
  Toolbar.
</p>
<!-- overflow-x-auto: the two wide controls cannot fit beside each other on a
     320px viewport, so this demo scrolls horizontally instead of overflowing
     the page. -->
<ComponentExample code={linksCode} controlled>
  <div class="w-full overflow-x-auto">
    <Toolbar>
    <Toolbar.Link href="/components/button">
      {#snippet icon()}<Icon name="book-open" />{/snippet}
      Button documentation
    </Toolbar.Link>
    <Toolbar.Button>
      {#snippet icon()}<Icon name="download-simple" />{/snippet}
      Download
    </Toolbar.Button>
  </Toolbar>
  </div>
</ComponentExample>

<h3>Accessible Labels</h3>
<p>
  Use <code>aria-label</code> or <code>aria-labelledby</code> for compact controls without
  visible labels. A Select trigger and each Combobox trigger still need an accessible
  name. For editable inputs, toolbar focus moves only when the caret is already at the
  relevant text boundary; while a popup is open, arrow keys navigate its options instead.
</p>
<ComponentExample code={labelsCode} controlled>
  <Toolbar class="w-full max-w-lg">
    <Toolbar.Input
      aria-label="Search records"
      class="flex-1"
      placeholder="Search"
    />
    <Toolbar.Button aria-label="Search">
      {#snippet icon()}<Icon name="magnifying-glass" />{/snippet}
    </Toolbar.Button>
  </Toolbar>
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="Toolbar" />

<h3>Select composition</h3>
<p>
  Give Select the toolbar control classes so its trigger joins the toolbar. The port has no
  <code>render</code> prop, so Select keeps its own root and trigger;
  <code>TOOLBAR_CONTROL_STYLES</code> drops the trigger's border, shadow, and ring so the
  Toolbar root stays the one grouped card. Configure disabled-focus behavior on the rendered
  toolbar control with <code>focusableWhenDisabled</code>.
</p>
<Snippet code={selectCompositionCode} lang="svelte" />

<h3>Combobox composition</h3>
<p>
  Give <code>Combobox.TriggerInput</code> the toolbar control classes for an editable toolbar
  combobox, or give <code>Combobox.TriggerValue</code> the same classes for a button-style
  one. Continue to compose the popup from regular <code>Combobox.*</code> components.
</p>
<Snippet code={comboboxCompositionCode} lang="svelte" />
<p>
  <code>Toolbar.Button</code> and <code>Toolbar.Input</code> accept
  <code>focusableWhenDisabled</code> (default <code>true</code>) to control whether a disabled
  trigger remains in the toolbar's roving focus order.
</p>
