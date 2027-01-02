<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import LayerDialogAction from './demos/layer-dialog/Action.svelte';
  import LayerDialogInformational from './demos/layer-dialog/Informational.svelte';
  import LayerDialogForm from './demos/layer-dialog/Form.svelte';
  import LayerDialogSearch from './demos/layer-dialog/Search.svelte';
  import LayerDialogSeparator from './demos/layer-dialog/Separator.svelte';
  import LayerDialogSplitAction from './demos/layer-dialog/SplitAction.svelte';
  import LayerDialogCancel from './demos/layer-dialog/Cancel.svelte';
  import LayerDialogAlert from './demos/layer-dialog/Alert.svelte';
  import LayerDialogNested from './demos/layer-dialog/Nested.svelte';
  import LayerDialogPending from './demos/layer-dialog/Pending.svelte';
  import LayerDialogCleanup from './demos/layer-dialog/Cleanup.svelte';
  import LayerDialogSize from './demos/layer-dialog/Size.svelte';
  import LayerDialogTopAlign from './demos/layer-dialog/TopAlign.svelte';
  import LayerDialogMaxHeight from './demos/layer-dialog/MaxHeight.svelte';
  import actionCode from './demos/layer-dialog/Action.svelte?raw';
  import informationalCode from './demos/layer-dialog/Informational.svelte?raw';
  import formCode from './demos/layer-dialog/Form.svelte?raw';
  import searchCode from './demos/layer-dialog/Search.svelte?raw';
  import separatorCode from './demos/layer-dialog/Separator.svelte?raw';
  import splitActionCode from './demos/layer-dialog/SplitAction.svelte?raw';
  import cancelCode from './demos/layer-dialog/Cancel.svelte?raw';
  import alertCode from './demos/layer-dialog/Alert.svelte?raw';
  import nestedCode from './demos/layer-dialog/Nested.svelte?raw';
  import pendingCode from './demos/layer-dialog/Pending.svelte?raw';
  import cleanupCode from './demos/layer-dialog/Cleanup.svelte?raw';
  import sizeCode from './demos/layer-dialog/Size.svelte?raw';
  import topAlignCode from './demos/layer-dialog/TopAlign.svelte?raw';
  import maxHeightCode from './demos/layer-dialog/MaxHeight.svelte?raw';

  const barrelCode = `import { LayerDialog } from '@dxd/kumo';`;
  const granularCode = `import { LayerDialog } from '@dxd/kumo/components/layer-dialog';`;

  const usageCode = `<script>
  import { Button, LayerDialog } from '@dxd/kumo';

  function save() {
    // send the new hostname to your API
  }
<\/script>

<LayerDialog.Root>
  <LayerDialog.Trigger>
    {#snippet render({ props })}
      <Button {...props}>Open settings</Button>
    {/snippet}
  </LayerDialog.Trigger>
  <LayerDialog.Content>
    <LayerDialog.Title>Configure custom hostname</LayerDialog.Title>
    <LayerDialog.Description>
      Route requests for this hostname to your Worker.
    </LayerDialog.Description>
    <LayerDialog.Body>
      <p>Add your form fields here.</p>
    </LayerDialog.Body>
    <LayerDialog.Actions>
      <LayerDialog.Action onclick={save}>
        Save hostname
      </LayerDialog.Action>
    </LayerDialog.Actions>
  </LayerDialog.Content>
</LayerDialog.Root>`;















  const localizationCode = `<script>
  import { KumoLocaleProvider } from '@dxd/kumo';
<\/script>

<KumoLocaleProvider
  translations={{ layerDialog: { close: 'Schließen', cancel: 'Abbrechen' } }}
>
  <main>Your app</main>
</KumoLocaleProvider>`;

</script>

<h1>Layer Dialog</h1>
<p>
  A strict responsive dialog composition with a sticky title inside its
  scrollable body. On mobile it renders as a bottom sheet; on desktop it renders
  as a centered (or top-aligned) dialog.
</p>

<!-- Hero: standard action -->
<ComponentExample code={actionCode}>
  <LayerDialogAction />
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Composition rules</h2>
<p>
  <code>LayerDialog.Content</code> accepts exactly one <code>Title</code>, one
  <code>Body</code>, an optional <code>Description</code>, and an optional
  <code>Actions</code>. It chooses its dismissal UI automatically:
</p>
<ul>
  <li>Without <code>Actions</code>: show an X in the title frame and no footer.</li>
  <li>
    With <code>Actions</code>: remove the X and show <strong>Close</strong> or
    <strong>Cancel</strong> plus one primary action. On mobile, they remain
    visible beneath the scrolling body behind a hairline divider; on desktop,
    they remain in the fixed footer.
  </li>
</ul>
<p>
  Consumers cannot mix these layouts or add unrelated footer controls.
  <code>Actions</code> accepts one <code>Action</code>, which can optionally
  expose related menu items. Use the X for read-only content, <code>Actions</code>
  when the user must commit a change, and <code>LayerDialog.Alert</code> for
  destructive or critical confirmations.
</p>
<p>
  <code>Description</code> renders directly beneath the title inside the sticky
  title frame and becomes the dialog's accessible description. Without one, the
  body copy describes the dialog instead.
</p>

<h2>Informational dialog</h2>
<p>
  <code>Title</code> and <code>Description</code> always live in the bordered
  body surface. The title frame remains visible while the body scrolls and has
  the sole automatic X dismissal action. Once the body scrolls past the top, the
  description folds away beneath the title to give the content more room, and
  unfolds again at the top. The content edge mask signals overflow.
</p>
<ComponentExample code={informationalCode}>
  <LayerDialogInformational />
</ComponentExample>

<h2>Standard action</h2>
<p>
  Adding <code>Actions</code> selects exactly one Kumo primary action and an
  automatic <strong>Close</strong> button. On mobile, the actions stay visible beneath
  the scrolling body behind a hairline divider; on desktop, they occupy the fixed
  footer. Consumers cannot add unrelated footer controls or extra CTAs. The primary
  action accepts <code>variant="primary"</code> (default) or
  <code>variant="destructive"</code>.
</p>
<ComponentExample code={actionCode}>
  <LayerDialogAction />
</ComponentExample>

<h2>Native forms</h2>
<p>
  <code>Body</code> and <code>Actions</code> are separate slots, so the native
  <code>&lt;form&gt;</code> belongs inside <code>Body</code> while its submit
  button belongs in <code>Actions</code>. Give the form an ID, then associate
  the primary action using its HTML <code>form</code> attribute. This preserves
  built-in validation and supports uncontrolled form fields without component
  state.
</p>
<ComponentExample code={formCode}>
  <LayerDialogForm />
</ComponentExample>

<h2>Search and pickers</h2>
<p>
  A control can be the first element in <code>Body</code>. Here an unlabeled
  search input sits directly beneath the title frame, so give it an
  <code>aria-label</code>. The body leaves room above its content, so the
  input's border and focus ring are not clipped by the scroll area.
</p>
<ComponentExample code={searchCode}>
  <LayerDialogSearch />
</ComponentExample>

<h2>Dividing body content</h2>
<p>
  Use <code>LayerDialog.Separator</code> between sections in
  <code>LayerDialog.Body</code>. The divider extends through the body's
  horizontal padding to span the full content surface.
</p>
<ComponentExample code={separatorCode}>
  <LayerDialogSeparator />
</ComponentExample>

<h2>Multiple primary actions</h2>
<p>
  Pass related actions through <code>LayerDialog.Action</code>'s
  <code>menu</code> prop. It renders a standardized split-button caret beside
  the action. Keep the automatic dismiss button separate. For example,
  <strong>Save and deploy</strong> can expose <strong>Save as draft</strong>
  without turning the footer into three peer actions.
</p>
<ComponentExample code={splitActionCode}>
  <LayerDialogSplitAction />
</ComponentExample>

<h2>Cancellation wording</h2>
<p>
  When <code>LayerDialog.Actions</code> is present, LayerDialog renders a
  dismiss button. It uses the secondary button treatment on mobile and the ghost
  treatment in the desktop footer. Its default label is "Close", or "Cancel" for
  <code>LayerDialog.Alert</code>.
</p>
<p>
  Use <code>dismissLabel</code> only when this dialog needs more specific
  wording, such as "Keep editing" or "Discard changes". The label does not
  change the button's behavior: it always closes the dialog.
</p>
<ComponentExample code={cancelCode}>
  <LayerDialogCancel />
</ComponentExample>

<h2>Confirmation and destructive actions</h2>
<p>
  <code>LayerDialog.Alert</code> follows the alert dialog pattern: it supplies
  <code>role="alertdialog"</code>, an automatic <strong>Cancel</strong>, no X,
  is always modal, and blocks backdrop dismissal. Escape still cancels, matching
  the ARIA alert dialog pattern.
</p>
<p>
  Pass <code>variant="destructive"</code> to the primary action when the
  confirmation is irreversible. Alerts that confirm a non-destructive but
  critical step keep the default primary styling.
</p>
<ComponentExample code={alertCode}>
  <LayerDialogAlert />
</ComponentExample>

<h2>Nested dialogs</h2>
<p>
  Nest one <code>LayerDialog.Root</code> or <code>LayerDialog.Alert</code>
  inside the parent dialog's body when the user must confirm a related action.
  Each dialog portals independently; the nested dialog renders its own backdrop
  over the parent, so the parent remains intact but clearly inactive. No
  z-index overrides are needed.
</p>
<ComponentExample code={nestedCode}>
  <LayerDialogNested />
</ComponentExample>

<h2>Pending work</h2>
<p>
  <code>dismissDisabled</code> blocks every user-initiated dismissal together
  while asynchronous work is in flight. Programmatic closes, through a bound
  <code>open</code> prop, still work so a successful action can dismiss the
  dialog. The single primary action owns its separate loading or disabled state.
</p>
<ComponentExample code={pendingCode}>
  <LayerDialogPending />
</ComponentExample>

<h2>Cleanup</h2>
<p>
  Put cleanup in <code>onOpenChange</code>, rather than in a dismissal click
  handler, so it runs for X, Close, Escape, and backdrop.
</p>
<ComponentExample code={cleanupCode}>
  <LayerDialogCleanup />
</ComponentExample>

<h2>Localization</h2>
<p>
  The dialog renders two strings of its own. Configure their application-wide
  defaults with <code>KumoLocaleProvider</code>:
</p>
<ul>
  <li>
    <code>layerDialog.close</code> is used for the automatic X button and the
    default footer dismiss button. Default: "Close".
  </li>
  <li>
    <code>layerDialog.cancel</code> is used for the default footer dismiss
    button inside an <code>Alert</code>.
  </li>
</ul>
<Snippet code={localizationCode} lang="svelte" />
<p>
  Use <code>closeLabel</code> on <code>Content</code> or
  <code>dismissLabel</code> on <code>Actions</code> when one dialog needs custom
  copy; explicit props override provider defaults.
</p>

<h2>Desktop width</h2>
<p>
  Desktop dialogs use <code>size="base"</code> (576px) by default. Use
  <code>sm</code> (448px), <code>lg</code> (672px), or <code>xl</code> (768px)
  when the content needs a different width. Mobile dialogs remain full-width at
  every size.
</p>
<ComponentExample code={sizeCode}>
  <LayerDialogSize />
</ComponentExample>

<h2>Desktop placement</h2>
<p>
  Desktop dialogs center by default. Use the narrow
  <code>verticalAlign="top"</code> override only when its content benefits from
  top alignment; mobile remains a bottom sheet.
</p>
<ComponentExample code={topAlignCode}>
  <LayerDialogTopAlign />
</ComponentExample>

<h2>Maximum height</h2>
<p>
  Height is derived from content and capped by the viewport. The viewport
  reserves the vertical breathing room for each placement and the popup fills
  it, so a top-aligned dialog can never extend past the bottom edge. Past the
  cap, only the body scrolls while the title frame and actions stay pinned.
  Mobile sheets cap at 85% of the viewport instead. There are no height props:
  consumers control height only through the content they render.
</p>
<ComponentExample code={maxHeightCode}>
  <LayerDialogMaxHeight />
</ComponentExample>

<h2>API Reference</h2>

<h3>LayerDialog.Root</h3>
<p>
  Controls the open state. Accepts <code>open</code>, <code>onOpenChange</code>,
  and <code>dismissDisabled</code>. Doesn't render its own HTML element.
</p>
<PropsTable component="LayerDialog.Root" />

<h3>LayerDialog.Alert</h3>
<p>
  Same props as <code>LayerDialog.Root</code>. Forces a modal alert dialog,
  blocks pointer dismissal, renders <code>role="alertdialog"</code>, and
  requires <code>LayerDialog.Actions</code>.
</p>

<h3>LayerDialog.Trigger</h3>
<p>A button that opens the dialog when clicked.</p>
<PropsTable component="LayerDialog.Trigger" />

<h3>LayerDialog.Content</h3>
<p>Portals the backdrop and popup and validates the composition.</p>
<PropsTable component="LayerDialog.Content" />

<h3>LayerDialog.Title</h3>
<p>A heading that labels the dialog for accessibility.</p>
<PropsTable component="LayerDialog.Title" />

<h3>LayerDialog.Description</h3>
<p>
  Optional supporting copy beneath the title. Becomes the dialog's accessible
  description.
</p>
<PropsTable component="LayerDialog.Description" />

<h3>LayerDialog.Body</h3>
<p>The scrollable content region.</p>
<PropsTable component="LayerDialog.Body" />

<h3>LayerDialog.Separator</h3>
<p>A full-width divider between sections of body content.</p>
<PropsTable component="LayerDialog.Separator" />

<h3>LayerDialog.Actions</h3>
<p>
  A footer with an automatic dismiss button and exactly one
  <code>LayerDialog.Action</code>.
</p>
<PropsTable component="LayerDialog.Actions" />

<h3>LayerDialog.Action</h3>
<p>
  The primary action. Renders a Kumo <code>Button</code> and accepts standard
  button attributes such as <code>onclick</code>, <code>disabled</code>, and
  <code>type</code>. Pass menu items through <code>menu</code> to render a
  matching split-button menu.
</p>
<PropsTable component="LayerDialog.Action" />
