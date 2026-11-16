<script>
  import { Dialog, Button, Select, Combobox, DropdownMenu, Icon } from '@dxd/kumo';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const barrelCode = `import { Dialog } from '@dxd/kumo';`;
  const granularCode = `import { Dialog } from '@dxd/kumo/components/dialog';`;

  const usageCode = `<script>
  import { Button, Dialog } from '@dxd/kumo';
<\/script>

<Dialog.Root>
  <Dialog.Trigger>
    {#snippet render({ props })}
      <Button {...props}>Open</Button>
    {/snippet}
  </Dialog.Trigger>
  <Dialog class="p-8">
    <Dialog.Title>Dialog Title</Dialog.Title>
    <Dialog.Description>Dialog content goes here.</Dialog.Description>
    <div class="mt-4 flex justify-end gap-2">
      <Dialog.Close>
        {#snippet render({ props })}
          <Button variant="secondary" {...props}>Cancel</Button>
        {/snippet}
      </Dialog.Close>
    </div>
  </Dialog>
</Dialog.Root>`;

  const basicCode = `<script>
  import { Button, Dialog } from '@dxd/kumo';
<\/script>

<Dialog.Root>
  <Dialog.Trigger>
    {#snippet render({ props })}<Button {...props}>Click me</Button>{/snippet}
  </Dialog.Trigger>
  <Dialog class="p-8">
    <div class="mb-4 flex items-start justify-between gap-4">
      <Dialog.Title class="text-2xl font-semibold">Modal Title</Dialog.Title>
      <Dialog.Close aria-label="Close">
        {#snippet render({ props })}
          <Button {...props} variant="secondary" shape="square" icon="x" aria-label="Close" />
        {/snippet}
      </Dialog.Close>
    </div>
    <Dialog.Description class="text-kumo-subtle">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
      eiusmod tempor incididunt ut labore et dolore magna aliqua.
    </Dialog.Description>
  </Dialog>
</Dialog.Root>`;

  const sizesCode = `<script>
  import { Button, Dialog } from '@dxd/kumo';
<\/script>

<Dialog.Root>
  <Dialog.Trigger>
    {#snippet render({ props })}<Button variant="secondary" {...props}>Small (288px)</Button>{/snippet}
  </Dialog.Trigger>
  <Dialog size="sm" class="p-8">
    <Dialog.Title class="text-2xl font-semibold">Small Dialog</Dialog.Title>
  </Dialog>
</Dialog.Root>`;

  const alertCode = `<script>
  import { Button, Dialog, Icon } from '@dxd/kumo';
<\/script>

<Dialog.Root role="alertdialog">
  <Dialog.Trigger>
    {#snippet render({ props })}
      <Button {...props} variant="destructive">Delete Account</Button>
    {/snippet}
  </Dialog.Trigger>
  <Dialog class="p-8">
    <div class="mb-4 flex items-center gap-3">
      <div class="flex h-10 w-10 items-center justify-center rounded-full bg-kumo-danger/20">
        <Icon name="warning-fill" size={20} class="text-kumo-danger" />
      </div>
      <Dialog.Title class="text-xl font-semibold">Delete Account?</Dialog.Title>
    </div>
    <Dialog.Description class="text-kumo-subtle">
      This action cannot be undone. All your data will be permanently
      removed from our servers. Are you sure you want to proceed?
    </Dialog.Description>
    <div class="mt-8 flex justify-end gap-2">
      <Dialog.Close>
        {#snippet render({ props })}
          <Button variant="secondary" {...props}>Cancel</Button>
        {/snippet}
      </Dialog.Close>
      <Dialog.Close>
        {#snippet render({ props })}
          <Button variant="destructive" {...props}>Delete Account</Button>
        {/snippet}
      </Dialog.Close>
    </div>
  </Dialog>
</Dialog.Root>`;

  const confirmationCode = `<script>
  import { Button, Dialog, Icon } from '@dxd/kumo';
<\/script>

<Dialog.Root disablePointerDismissal>
  <Dialog.Trigger>
    {#snippet render({ props })}
      <Button {...props} variant="destructive">Delete Project</Button>
    {/snippet}
  </Dialog.Trigger>
  <Dialog class="p-8">
    <div class="mb-4 flex items-center gap-3">
      <div class="flex h-10 w-10 items-center justify-center rounded-full bg-kumo-danger/20">
        <Icon name="warning" size={20} class="text-kumo-danger" />
      </div>
      <Dialog.Title class="text-xl font-semibold">Delete Project?</Dialog.Title>
    </div>
    <Dialog.Description class="text-kumo-subtle">
      This action cannot be undone. This will permanently delete the project
      and all associated data.
    </Dialog.Description>
    <div class="mt-8 flex justify-end gap-2">
      <Dialog.Close>
        {#snippet render({ props })}
          <Button variant="secondary" {...props}>Cancel</Button>
        {/snippet}
      </Dialog.Close>
      <Dialog.Close>
        {#snippet render({ props })}
          <Button variant="destructive" {...props}>Delete</Button>
        {/snippet}
      </Dialog.Close>
    </div>
  </Dialog>
</Dialog.Root>`;

  const withActionsCode = `<script>
  import { Button, Dialog } from '@dxd/kumo';
<\/script>

<Dialog.Root>
  <Dialog.Trigger>
    {#snippet render({ props })}<Button {...props}>Delete</Button>{/snippet}
  </Dialog.Trigger>
  <Dialog class="p-8">
    <div class="mb-4 flex items-start justify-between gap-4">
      <Dialog.Title class="text-2xl font-semibold">Modal Title</Dialog.Title>
      <Dialog.Close aria-label="Close">
        {#snippet render({ props })}
          <Button {...props} variant="secondary" shape="square" icon="x" aria-label="Close" />
        {/snippet}
      </Dialog.Close>
    </div>
    <Dialog.Description class="text-kumo-subtle">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
      eiusmod tempor incididunt ut labore et dolore magna aliqua.
    </Dialog.Description>
    <div class="mt-8 flex justify-end gap-2">
      <Dialog.Close>
        {#snippet render({ props })}
          <Button variant="secondary" {...props}>Cancel</Button>
        {/snippet}
      </Dialog.Close>
      <Dialog.Close>
        {#snippet render({ props })}
          <Button variant="destructive" {...props}>Delete</Button>
        {/snippet}
      </Dialog.Close>
    </div>
  </Dialog>
</Dialog.Root>`;

  const maxWidthCode = `<script>
  import { Button, Dialog } from '@dxd/kumo';
<\/script>

<Dialog.Root>
  <Dialog.Trigger>
    {#snippet render({ props })}<Button {...props}>Open capped dialog</Button>{/snippet}
  </Dialog.Trigger>
  <Dialog class="max-w-lg p-8">
    <div class="mb-4 flex items-start justify-between gap-4">
      <Dialog.Title class="text-2xl font-semibold">Max width override</Dialog.Title>
      <Dialog.Close aria-label="Close">
        {#snippet render({ props })}
          <Button {...props} variant="secondary" shape="square" icon="x" aria-label="Close" />
        {/snippet}
      </Dialog.Close>
    </div>
    <Dialog.Description class="text-kumo-subtle">
      This dialog uses <code>class="max-w-lg"</code> and should stay
      capped around 512px on desktop.
    </Dialog.Description>
    <div class="mt-4 truncate rounded-md border border-kumo-line bg-kumo-recessed p-3 font-mono text-sm">
      abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789
    </div>
  </Dialog>
</Dialog.Root>`;

  const withSelectCode = `<script>
  import { Button, Dialog, Select } from '@dxd/kumo';
<\/script>

<Dialog.Root>
  <Dialog.Trigger>
    {#snippet render({ props })}<Button {...props}>Open Form</Button>{/snippet}
  </Dialog.Trigger>
  <Dialog class="p-8">
    <Dialog.Title class="text-2xl font-semibold">Create Resource</Dialog.Title>
    <Dialog.Description class="mb-4 text-kumo-subtle">
      Select a region for your new resource.
    </Dialog.Description>
    <Select
      class="w-full"
      placeholder="Select region..."
      items={{
        'us-east': 'US East',
        'us-west': 'US West',
        'eu-west': 'EU West',
        'ap-south': 'AP South',
      }}
    />
    <div class="mt-8 flex justify-end gap-2">
      <Dialog.Close>
        {#snippet render({ props })}
          <Button variant="secondary" {...props}>Cancel</Button>
        {/snippet}
      </Dialog.Close>
      <Button variant="primary">Create</Button>
    </div>
  </Dialog>
</Dialog.Root>`;

  const withComboboxCode = `<script>
  import { Button, Combobox, Dialog } from '@dxd/kumo';

  const regions = [
    { value: 'us-east', label: 'US East' },
    { value: 'us-west', label: 'US West' },
    { value: 'eu-west', label: 'EU West' },
    { value: 'ap-south', label: 'AP South' },
  ];

  let value = $state(null);
<\/script>

<Dialog.Root>
  <Dialog.Trigger>
    {#snippet render({ props })}<Button {...props}>Open Form</Button>{/snippet}
  </Dialog.Trigger>
  <Dialog class="p-8">
    <Dialog.Title class="text-2xl font-semibold">Create Resource</Dialog.Title>
    <Dialog.Description class="mb-4 text-kumo-subtle">
      Search and select a region for your new resource.
    </Dialog.Description>
    <Combobox bind:value items={regions}>
      <Combobox.TriggerInput class="w-full" placeholder="Search regions..." />
      <Combobox.Content>
        <Combobox.Empty>No regions found</Combobox.Empty>
        <Combobox.List>
          {#snippet children(item)}
            <Combobox.Item value={item}>{item.label}</Combobox.Item>
          {/snippet}
        </Combobox.List>
      </Combobox.Content>
    </Combobox>
    <div class="mt-8 flex justify-end gap-2">
      <Dialog.Close>
        {#snippet render({ props })}
          <Button variant="secondary" {...props}>Cancel</Button>
        {/snippet}
      </Dialog.Close>
      <Button variant="primary">Create</Button>
    </div>
  </Dialog>
</Dialog.Root>`;

  const withDropdownCode = `<script>
  import { Button, Dialog, DropdownMenu } from '@dxd/kumo';
<\/script>

<Dialog.Root>
  <Dialog.Trigger>
    {#snippet render({ props })}<Button {...props}>Open Form</Button>{/snippet}
  </Dialog.Trigger>
  <Dialog class="p-8">
    <Dialog.Title class="text-2xl font-semibold">Resource Actions</Dialog.Title>
    <Dialog.Description class="mb-4 text-kumo-subtle">
      Choose an action for the selected resource.
    </Dialog.Description>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet render({ props })}<Button {...props}>Actions</Button>{/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>Edit</DropdownMenu.Item>
        <DropdownMenu.Item>Duplicate</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item variant="danger">Delete</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
    <div class="mt-8 flex justify-end">
      <Dialog.Close>
        {#snippet render({ props })}
          <Button variant="secondary" {...props}>Close</Button>
        {/snippet}
      </Dialog.Close>
    </div>
  </Dialog>
</Dialog.Root>`;

  const sizes = [
    { size: 'sm', label: 'Small', width: '288px' },
    { size: 'base', label: 'Base', width: '384px' },
    { size: 'lg', label: 'Large', width: '512px' },
    { size: 'xl', label: 'Extra Large', width: '768px' },
  ];

  const regions = [
    { value: 'us-east', label: 'US East' },
    { value: 'us-west', label: 'US West' },
    { value: 'eu-west', label: 'EU West' },
    { value: 'ap-south', label: 'AP South' },
  ];

  let comboboxValue = $state(null);
</script>

<h1>Dialog</h1>
<p>
  A window overlaid on either the primary window or another dialog window,
  rendering the content underneath inert.
</p>

<!-- Hero: with actions -->
<ComponentExample code={withActionsCode}>
  <Dialog.Root>
    <Dialog.Trigger>
      {#snippet render({ props })}<Button {...props}>Delete</Button>{/snippet}
    </Dialog.Trigger>
    <Dialog class="p-8">
      <div class="mb-4 flex items-start justify-between gap-4">
        <Dialog.Title class="text-2xl font-semibold">Modal Title</Dialog.Title>
        <Dialog.Close aria-label="Close">
          {#snippet render({ props })}
            <Button {...props} variant="secondary" shape="square" icon="x" aria-label="Close" />
          {/snippet}
        </Dialog.Close>
      </div>
      <Dialog.Description class="text-kumo-subtle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
        eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </Dialog.Description>
      <div class="mt-8 flex justify-end gap-2">
        <Dialog.Close>
          {#snippet render({ props })}<Button variant="secondary" {...props}>Cancel</Button>{/snippet}
        </Dialog.Close>
        <Dialog.Close>
          {#snippet render({ props })}<Button variant="destructive" {...props}>Delete</Button>{/snippet}
        </Dialog.Close>
      </div>
    </Dialog>
  </Dialog.Root>
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Dialog vs Alert Dialog</h2>
<p>
  The Dialog component supports two ARIA roles to properly convey semantic
  meaning to assistive technologies:
</p>

<div class="overflow-x-auto not-prose">
  <div class="w-max min-w-full overflow-hidden rounded-lg border border-kumo-hairline">
    <table class="w-full text-sm">
      <thead class="bg-kumo-elevated">
        <tr>
          <th class="px-4 py-3 text-left font-medium">Role</th>
          <th class="px-4 py-3 text-left font-medium">Use Case</th>
          <th class="px-4 py-3 text-left font-medium">Behavior</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-kumo-hairline">
        <tr>
          <td class="px-4 py-3">
            <code>role="dialog"</code>
            <span class="ml-2 text-kumo-subtle">(default)</span>
          </td>
          <td class="px-4 py-3">General-purpose modals, forms, content display</td>
          <td class="px-4 py-3">Dismissible by default</td>
        </tr>
        <tr>
          <td class="px-4 py-3"><code>role="alertdialog"</code></td>
          <td class="px-4 py-3">Destructive actions, confirmations, critical warnings</td>
          <td class="px-4 py-3">Requires explicit user acknowledgment</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<h2>Examples</h2>

<h3>Basic Dialog</h3>
<ComponentExample code={basicCode}>
  <Dialog.Root>
    <Dialog.Trigger>
      {#snippet render({ props })}<Button {...props}>Click me</Button>{/snippet}
    </Dialog.Trigger>
    <Dialog class="p-8">
      <div class="mb-4 flex items-start justify-between gap-4">
        <Dialog.Title class="text-2xl font-semibold">Modal Title</Dialog.Title>
        <Dialog.Close aria-label="Close">
          {#snippet render({ props })}
            <Button {...props} variant="secondary" shape="square" icon="x" aria-label="Close" />
          {/snippet}
        </Dialog.Close>
      </div>
      <Dialog.Description class="text-kumo-subtle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
        eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </Dialog.Description>
    </Dialog>
  </Dialog.Root>
</ComponentExample>

<h3>Sizes</h3>
<p>
  The <code>size</code> prop controls the fixed width of the dialog on desktop.
  Content that overflows the dialog width will scroll horizontally within the
  dialog rather than stretching it.
</p>
<ComponentExample code={sizesCode}>
  <div class="flex w-full flex-wrap gap-2">
    {#each sizes as { size, label, width } (size)}
      <Dialog.Root>
        <Dialog.Trigger>
          {#snippet render({ props })}
            <Button variant="secondary" {...props}>{label} ({width})</Button>
          {/snippet}
        </Dialog.Trigger>
        <Dialog {size} class="p-8">
          <div class="mb-4 flex items-start justify-between gap-4">
            <Dialog.Title class="text-2xl font-semibold">{label} Dialog</Dialog.Title>
            <Dialog.Close aria-label="Close">
              {#snippet render({ props })}
                <Button {...props} variant="secondary" shape="square" icon="x" aria-label="Close" />
              {/snippet}
            </Dialog.Close>
          </div>
          <Dialog.Description class="text-kumo-subtle">
            This <code>size="{size}"</code> dialog should stay at {width} wide
            regardless of the content below.
          </Dialog.Description>
          <div class="mt-4 overflow-auto rounded-md border border-kumo-line">
            <table class="w-max text-sm">
              <thead class="bg-kumo-elevated text-left">
                <tr>
                  <th class="px-3 py-2">Resource</th>
                  <th class="px-3 py-2">Region</th>
                  <th class="px-3 py-2">Status</th>
                  <th class="px-3 py-2">Latency</th>
                  <th class="px-3 py-2">Requests</th>
                  <th class="px-3 py-2">Last Deployed</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-kumo-hairline">
                <tr>
                  <td class="px-3 py-2">api-gateway-prod</td>
                  <td class="px-3 py-2">us-east-1</td>
                  <td class="px-3 py-2 text-kumo-success">Healthy</td>
                  <td class="px-3 py-2">12ms</td>
                  <td class="px-3 py-2">1,234,567</td>
                  <td class="px-3 py-2">2026-06-23</td>
                </tr>
                <tr>
                  <td class="px-3 py-2">worker-analytics</td>
                  <td class="px-3 py-2">eu-west-1</td>
                  <td class="px-3 py-2 text-kumo-warning">Degraded</td>
                  <td class="px-3 py-2">89ms</td>
                  <td class="px-3 py-2">456,789</td>
                  <td class="px-3 py-2">2026-06-22</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="mt-6 flex justify-end gap-2">
            <Dialog.Close>
              {#snippet render({ props })}<Button variant="secondary" {...props}>Close</Button>{/snippet}
            </Dialog.Close>
          </div>
        </Dialog>
      </Dialog.Root>
    {/each}
  </div>
</ComponentExample>

<h3>Alert Dialog (<code>role="alertdialog"</code>)</h3>
<p>
  For destructive or confirmation dialogs, use <code>role="alertdialog"</code>
  on <code>Dialog.Root</code>. This provides proper accessibility semantics by
  rendering the dialog with <code>role="alertdialog"</code> instead of
  <code>role="dialog"</code>.
</p>
<div class="mb-4 rounded-lg border border-kumo-info/30 bg-kumo-info/10 p-4 text-sm text-kumo-info not-prose">
  <p class="mb-2 text-sm font-medium">When to use <code>role="alertdialog"</code>:</p>
  <ul class="ml-2 mb-0 list-inside list-disc space-y-1">
    <li>Destructive actions (delete, discard, remove)</li>
    <li>Confirmation flows requiring explicit user acknowledgment</li>
    <li>Actions that cannot be undone</li>
    <li>Critical warnings or errors</li>
  </ul>
</div>
<ComponentExample code={alertCode}>
  <Dialog.Root role="alertdialog">
    <Dialog.Trigger>
      {#snippet render({ props })}
        <Button {...props} variant="destructive">Delete Account</Button>
      {/snippet}
    </Dialog.Trigger>
    <Dialog class="p-8">
      <div class="mb-4 flex items-center gap-3">
        <div class="flex h-10 w-10 items-center justify-center rounded-full bg-kumo-danger/20">
          <Icon name="warning-fill" size={20} class="text-kumo-danger" />
        </div>
        <Dialog.Title class="text-xl font-semibold">Delete Account?</Dialog.Title>
      </div>
      <Dialog.Description class="text-kumo-subtle">
        This action cannot be undone. All your data will be permanently
        removed from our servers. Are you sure you want to proceed?
      </Dialog.Description>
      <div class="mt-8 flex justify-end gap-2">
        <Dialog.Close>
          {#snippet render({ props })}<Button variant="secondary" {...props}>Cancel</Button>{/snippet}
        </Dialog.Close>
        <Dialog.Close>
          {#snippet render({ props })}<Button variant="destructive" {...props}>Delete Account</Button>{/snippet}
        </Dialog.Close>
      </div>
    </Dialog>
  </Dialog.Root>
</ComponentExample>

<h3>Confirmation Dialog (with <code>disablePointerDismissal</code>)</h3>
<p>
  For confirmation dialogs that should not be dismissed by clicking outside,
  use <code>disablePointerDismissal</code> on <code>Dialog.Root</code>. This
  can be combined with <code>role="alertdialog"</code> for proper
  accessibility.
</p>
<ComponentExample code={confirmationCode}>
  <Dialog.Root disablePointerDismissal>
    <Dialog.Trigger>
      {#snippet render({ props })}
        <Button {...props} variant="destructive">Delete Project</Button>
      {/snippet}
    </Dialog.Trigger>
    <Dialog class="p-8">
      <div class="mb-4 flex items-center gap-3">
        <div class="flex h-10 w-10 items-center justify-center rounded-full bg-kumo-danger/20">
          <Icon name="warning" size={20} class="text-kumo-danger" />
        </div>
        <Dialog.Title class="text-xl font-semibold">Delete Project?</Dialog.Title>
      </div>
      <Dialog.Description class="text-kumo-subtle">
        This action cannot be undone. This will permanently delete the project
        and all associated data.
      </Dialog.Description>
      <div class="mt-8 flex justify-end gap-2">
        <Dialog.Close>
          {#snippet render({ props })}<Button variant="secondary" {...props}>Cancel</Button>{/snippet}
        </Dialog.Close>
        <Dialog.Close>
          {#snippet render({ props })}<Button variant="destructive" {...props}>Delete</Button>{/snippet}
        </Dialog.Close>
      </div>
    </Dialog>
  </Dialog.Root>
</ComponentExample>

<h3>With Actions</h3>
<ComponentExample code={withActionsCode}>
  <Dialog.Root>
    <Dialog.Trigger>
      {#snippet render({ props })}<Button {...props}>Delete</Button>{/snippet}
    </Dialog.Trigger>
    <Dialog class="p-8">
      <div class="mb-4 flex items-start justify-between gap-4">
        <Dialog.Title class="text-2xl font-semibold">Modal Title</Dialog.Title>
        <Dialog.Close aria-label="Close">
          {#snippet render({ props })}
            <Button {...props} variant="secondary" shape="square" icon="x" aria-label="Close" />
          {/snippet}
        </Dialog.Close>
      </div>
      <Dialog.Description class="text-kumo-subtle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
        eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </Dialog.Description>
      <div class="mt-8 flex justify-end gap-2">
        <Dialog.Close>
          {#snippet render({ props })}<Button variant="secondary" {...props}>Cancel</Button>{/snippet}
        </Dialog.Close>
        <Dialog.Close>
          {#snippet render({ props })}<Button variant="destructive" {...props}>Delete</Button>{/snippet}
        </Dialog.Close>
      </div>
    </Dialog>
  </Dialog.Root>
</ComponentExample>

<h3>Custom Max Width</h3>
<p>
  Consumer max-width utilities such as <code>max-w-lg</code> should cap the
  dialog on desktop, even when the dialog contains wide intrinsic content.
</p>
<ComponentExample code={maxWidthCode}>
  <Dialog.Root>
    <Dialog.Trigger>
      {#snippet render({ props })}<Button {...props}>Open capped dialog</Button>{/snippet}
    </Dialog.Trigger>
    <Dialog class="max-w-lg p-8">
      <div class="mb-4 flex items-start justify-between gap-4">
        <Dialog.Title class="text-2xl font-semibold">Max width override</Dialog.Title>
        <Dialog.Close aria-label="Close">
          {#snippet render({ props })}
            <Button {...props} variant="secondary" shape="square" icon="x" aria-label="Close" />
          {/snippet}
        </Dialog.Close>
      </div>
      <Dialog.Description class="text-kumo-subtle">
        This dialog uses <code>class="max-w-lg"</code> and should stay
        capped around 512px on desktop.
      </Dialog.Description>
      <div class="mt-4 truncate rounded-md border border-kumo-line bg-kumo-recessed p-3 font-mono text-sm">
        abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789
      </div>
    </Dialog>
  </Dialog.Root>
</ComponentExample>

<h3>With Select</h3>
<p>Dialog containing a Select dropdown.</p>
<ComponentExample code={withSelectCode}>
  <Dialog.Root>
    <Dialog.Trigger>
      {#snippet render({ props })}<Button {...props}>Open Form</Button>{/snippet}
    </Dialog.Trigger>
    <Dialog class="p-8">
      <div class="mb-4 flex items-start justify-between gap-4">
        <Dialog.Title class="text-2xl font-semibold">Create Resource</Dialog.Title>
        <Dialog.Close aria-label="Close">
          {#snippet render({ props })}
            <Button {...props} variant="secondary" shape="square" icon="x" aria-label="Close" />
          {/snippet}
        </Dialog.Close>
      </div>
      <Dialog.Description class="mb-4 text-kumo-subtle">
        Select a region for your new resource.
      </Dialog.Description>
      <Select
        class="w-full"
        placeholder="Select region..."
        items={{
          'us-east': 'US East',
          'us-west': 'US West',
          'eu-west': 'EU West',
          'ap-south': 'AP South',
        }}
      />
      <div class="mt-8 flex justify-end gap-2">
        <Dialog.Close>
          {#snippet render({ props })}<Button variant="secondary" {...props}>Cancel</Button>{/snippet}
        </Dialog.Close>
        <Button variant="primary">Create</Button>
      </div>
    </Dialog>
  </Dialog.Root>
</ComponentExample>

<h3>With Combobox</h3>
<p>Dialog containing a Combobox for searchable selection.</p>
<ComponentExample code={withComboboxCode}>
  <Dialog.Root>
    <Dialog.Trigger>
      {#snippet render({ props })}<Button {...props}>Open Form</Button>{/snippet}
    </Dialog.Trigger>
    <Dialog class="p-8">
      <div class="mb-4 flex items-start justify-between gap-4">
        <Dialog.Title class="text-2xl font-semibold">Create Resource</Dialog.Title>
        <Dialog.Close aria-label="Close">
          {#snippet render({ props })}
            <Button {...props} variant="secondary" shape="square" icon="x" aria-label="Close" />
          {/snippet}
        </Dialog.Close>
      </div>
      <Dialog.Description class="mb-4 text-kumo-subtle">
        Search and select a region for your new resource.
      </Dialog.Description>
      <Combobox bind:value={comboboxValue} items={regions}>
        <Combobox.TriggerInput class="w-full" placeholder="Search regions..." />
        <Combobox.Content>
          <Combobox.Empty>No regions found</Combobox.Empty>
          <Combobox.List>
            {#snippet children(item)}
              <Combobox.Item value={item}>{item.label}</Combobox.Item>
            {/snippet}
          </Combobox.List>
        </Combobox.Content>
      </Combobox>
      <div class="mt-8 flex justify-end gap-2">
        <Dialog.Close>
          {#snippet render({ props })}<Button variant="secondary" {...props}>Cancel</Button>{/snippet}
        </Dialog.Close>
        <Button variant="primary">Create</Button>
      </div>
    </Dialog>
  </Dialog.Root>
</ComponentExample>

<h3>With Dropdown</h3>
<p>Dialog containing a Dropdown menu.</p>
<ComponentExample code={withDropdownCode}>
  <Dialog.Root>
    <Dialog.Trigger>
      {#snippet render({ props })}<Button {...props}>Open Form</Button>{/snippet}
    </Dialog.Trigger>
    <Dialog class="p-8">
      <div class="mb-4 flex items-start justify-between gap-4">
        <Dialog.Title class="text-2xl font-semibold">Resource Actions</Dialog.Title>
        <Dialog.Close aria-label="Close">
          {#snippet render({ props })}
            <Button {...props} variant="secondary" shape="square" icon="x" aria-label="Close" />
          {/snippet}
        </Dialog.Close>
      </div>
      <Dialog.Description class="mb-4 text-kumo-subtle">
        Choose an action for the selected resource.
      </Dialog.Description>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger>
          {#snippet render({ props })}<Button {...props}>Actions</Button>{/snippet}
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Edit</DropdownMenu.Item>
          <DropdownMenu.Item>Duplicate</DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item variant="danger">Delete</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
      <div class="mt-8 flex justify-end">
        <Dialog.Close>
          {#snippet render({ props })}<Button variant="secondary" {...props}>Close</Button>{/snippet}
        </Dialog.Close>
      </div>
    </Dialog>
  </Dialog.Root>
</ComponentExample>

<h2>API Reference</h2>

<h3>Dialog</h3>
<p>The main dialog container that renders the modal overlay and popup.</p>
<PropsTable component="Dialog" />

<h3>Dialog.Root</h3>
<p>Controls the open state of the dialog. Doesn't render its own HTML element.</p>
<PropsTable component="Dialog.Root" />

<h3>Dialog.Trigger</h3>
<p>A button that opens the dialog when clicked.</p>
<PropsTable component="Dialog.Trigger" />

<h3>Dialog.Title</h3>
<p>A heading that labels the dialog for accessibility.</p>
<PropsTable component="Dialog.Title" />

<h3>Dialog.Description</h3>
<p>A paragraph providing additional context about the dialog.</p>
<PropsTable component="Dialog.Description" />

<h3>Dialog.Close</h3>
<p>A button that closes the dialog when clicked.</p>
<PropsTable component="Dialog.Close" />
