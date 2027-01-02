<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import DialogWithActions from './demos/dialog/WithActions.svelte';
  import DialogBasic from './demos/dialog/Basic.svelte';
  import DialogSizes from './demos/dialog/Sizes.svelte';
  import DialogAlert from './demos/dialog/Alert.svelte';
  import DialogConfirmation from './demos/dialog/Confirmation.svelte';
  import DialogMaxWidth from './demos/dialog/MaxWidth.svelte';
  import DialogWithSelect from './demos/dialog/WithSelect.svelte';
  import DialogWithCombobox from './demos/dialog/WithCombobox.svelte';
  import DialogWithDropdown from './demos/dialog/WithDropdown.svelte';
  import withActionsCode from './demos/dialog/WithActions.svelte?raw';
  import basicCode from './demos/dialog/Basic.svelte?raw';
  import sizesCode from './demos/dialog/Sizes.svelte?raw';
  import alertCode from './demos/dialog/Alert.svelte?raw';
  import confirmationCode from './demos/dialog/Confirmation.svelte?raw';
  import maxWidthCode from './demos/dialog/MaxWidth.svelte?raw';
  import withSelectCode from './demos/dialog/WithSelect.svelte?raw';
  import withComboboxCode from './demos/dialog/WithCombobox.svelte?raw';
  import withDropdownCode from './demos/dialog/WithDropdown.svelte?raw';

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










</script>

<h1>Dialog</h1>
<p>
  A window overlaid on either the primary window or another dialog window,
  rendering the content underneath inert.
</p>

<!-- Hero: with actions -->
<ComponentExample code={withActionsCode}>
  <DialogWithActions />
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
  <DialogBasic />
</ComponentExample>

<h3>Sizes</h3>
<p>
  The <code>size</code> prop controls the fixed width of the dialog on desktop.
  Content that overflows the dialog width will scroll horizontally within the
  dialog rather than stretching it.
</p>
<ComponentExample code={sizesCode}>
  <DialogSizes />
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
  <DialogAlert />
</ComponentExample>

<h3>Confirmation Dialog (with <code>disablePointerDismissal</code>)</h3>
<p>
  For confirmation dialogs that should not be dismissed by clicking outside,
  use <code>disablePointerDismissal</code> on <code>Dialog.Root</code>. This
  can be combined with <code>role="alertdialog"</code> for proper
  accessibility.
</p>
<ComponentExample code={confirmationCode}>
  <DialogConfirmation />
</ComponentExample>

<h3>With Actions</h3>
<p>Dialog with a primary action and a cancel button in the footer, alongside a header close button.</p>
<ComponentExample code={withActionsCode}>
  <DialogWithActions />
</ComponentExample>

<h3>Custom Max Width</h3>
<p>
  Consumer max-width utilities such as <code>max-w-lg</code> should cap the
  dialog on desktop, even when the dialog contains wide intrinsic content.
</p>
<ComponentExample code={maxWidthCode}>
  <DialogMaxWidth />
</ComponentExample>

<h3>With Select</h3>
<p>Dialog containing a Select dropdown.</p>
<ComponentExample code={withSelectCode}>
  <DialogWithSelect />
</ComponentExample>

<h3>With Combobox</h3>
<p>Dialog containing a Combobox for searchable selection.</p>
<ComponentExample code={withComboboxCode}>
  <DialogWithCombobox />
</ComponentExample>

<h3>With Dropdown</h3>
<p>Dialog containing a Dropdown menu.</p>
<ComponentExample code={withDropdownCode}>
  <DialogWithDropdown />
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
