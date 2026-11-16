<script>
  import { Button, Input, Text } from '@dxd/kumo';
  import LayerDialog from '../custom/layer-dialog-compound.js';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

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

  const informationalCode = `<script>
  import { Button, LayerDialog, Text } from '@dxd/kumo';
<\/script>

<LayerDialog.Root>
  <LayerDialog.Trigger>
    {#snippet render({ props})}<Button {...props}>Open keyboard shortcuts</Button>{/snippet}
  </LayerDialog.Trigger>
  <LayerDialog.Content>
    <LayerDialog.Title>Keyboard shortcuts</LayerDialog.Title>
    <LayerDialog.Description>
      Browse available shortcuts without changing a setting.
    </LayerDialog.Description>
    <LayerDialog.Body>
      <div class="flex flex-col gap-5">
        <div class="rounded-lg border border-kumo-line p-4 text-kumo-subtle">
          Navigation and command shortcuts
        </div>
        <Text variant="secondary">
          The title frame stays visible, receives a divider once content scrolls,
          and the scroll mask indicates more content below.
        </Text>
        <div class="h-96" />
      </div>
    </LayerDialog.Body>
  </LayerDialog.Content>
</LayerDialog.Root>`;

  const actionCode = `<script>
  import { Button, Input, LayerDialog } from '@dxd/kumo';

  let hostname = $state('api.example.com');
  let name = $state('Production API');
<\/script>

<LayerDialog.Root>
  <LayerDialog.Trigger>
    {#snippet render({ props})}<Button {...props}>Open settings</Button>{/snippet}
  </LayerDialog.Trigger>
  <LayerDialog.Content>
    <LayerDialog.Title>Configure custom hostname</LayerDialog.Title>
    <LayerDialog.Description>
      Route requests for this hostname to your Worker.
    </LayerDialog.Description>
    <LayerDialog.Body>
      <div class="flex flex-col gap-5">
        <Input label="Hostname" bind:value={hostname} />
        <Input label="Display name" bind:value={name} />
      </div>
    </LayerDialog.Body>
    <LayerDialog.Actions>
      <LayerDialog.Action disabled={!hostname || !name}>
        Save hostname
      </LayerDialog.Action>
    </LayerDialog.Actions>
  </LayerDialog.Content>
</LayerDialog.Root>`;

  const formCode = `<script>
  import { Button, Input, LayerDialog } from '@dxd/kumo';

  const formId = 'create-deployment-form';
<\/script>

<LayerDialog.Root>
  <LayerDialog.Trigger>
    {#snippet render({ props})}<Button {...props}>Create deployment</Button>{/snippet}
  </LayerDialog.Trigger>
  <LayerDialog.Content>
    <LayerDialog.Title>Create deployment</LayerDialog.Title>
    <LayerDialog.Description>
      The browser owns the form's native validation and submission state.
    </LayerDialog.Description>
    <LayerDialog.Body>
      <form id={formId} class="flex flex-col gap-5" onsubmit={(e) => e.preventDefault()}>
        <Input label="Service name" name="serviceName" placeholder="production-api" required />
        <Input label="Compatibility date" name="compatibilityDate" required type="date" />
      </form>
    </LayerDialog.Body>
    <LayerDialog.Actions dismissLabel="Cancel">
      <LayerDialog.Action form={formId} type="submit">Create deployment</LayerDialog.Action>
    </LayerDialog.Actions>
  </LayerDialog.Content>
</LayerDialog.Root>`;

  const searchCode = `<script>
  import { Button, Input, LayerDialog, Text } from '@dxd/kumo';

  const workers = [
    'production-api',
    'staging-api',
    'image-resizer',
    'auth-gateway',
  ];

  let query = $state('');
  const matches = $derived(
    workers.filter((worker) =>
      worker.toLowerCase().includes(query.trim().toLowerCase()),
    ),
  );
<\/script>

<LayerDialog.Root>
  <LayerDialog.Trigger>
    {#snippet render({ props})}<Button {...props}>Choose a Worker</Button>{/snippet}
  </LayerDialog.Trigger>
  <LayerDialog.Content>
    <LayerDialog.Title>Choose a Worker</LayerDialog.Title>
    <LayerDialog.Description>
      Select the Worker that handles requests for this route.
    </LayerDialog.Description>
    <LayerDialog.Body>
      <div class="flex flex-col gap-3">
        <Input
          aria-label="Search Workers"
          placeholder="Search Workers"
          bind:value={query}
          type="search"
        />
        {#if matches.length > 0}
          <ul class="flex flex-col divide-y divide-kumo-hairline rounded-lg border border-kumo-hairline">
            {#each matches as worker (worker)}
              <li class="px-3 py-2 text-kumo-default">{worker}</li>
            {/each}
          </ul>
        {:else}
          <Text variant="secondary">No Workers match "{query}".</Text>
        {/if}
      </div>
    </LayerDialog.Body>
  </LayerDialog.Content>
</LayerDialog.Root>`;

  const separatorCode = `<script>
  import { Button, LayerDialog, Text } from '@dxd/kumo';
<\/script>

<LayerDialog.Root>
  <LayerDialog.Trigger>
    {#snippet render({ props})}<Button {...props}>Review deployment</Button>{/snippet}
  </LayerDialog.Trigger>
  <LayerDialog.Content>
    <LayerDialog.Title>Deployment summary</LayerDialog.Title>
    <LayerDialog.Description>
      Review the configuration before deploying.
    </LayerDialog.Description>
    <LayerDialog.Body>
      <Text variant="secondary">
        production-api will deploy to the global network.
      </Text>
      <LayerDialog.Separator />
      <Text variant="secondary">
        The deployment uses compatibility date 2026-10-26.
      </Text>
    </LayerDialog.Body>
    <LayerDialog.Actions>
      <LayerDialog.Action>Deploy</LayerDialog.Action>
    </LayerDialog.Actions>
  </LayerDialog.Content>
</LayerDialog.Root>`;

  const splitActionCode = `<script>
  import { Button, LayerDialog, Text } from '@dxd/kumo';
<\/script>

{#snippet saveAsDraftSnippet()}
  Save as draft
{/snippet}

<div class="flex flex-wrap justify-center gap-3">
  <LayerDialog.Root>
    <LayerDialog.Trigger>
      {#snippet render({ props})}<Button {...props}>Edit deployment</Button>{/snippet}
    </LayerDialog.Trigger>
    <LayerDialog.Content>
      <LayerDialog.Title>Save deployment</LayerDialog.Title>
      <LayerDialog.Description>
        Deploy these changes now, or keep them as a draft.
      </LayerDialog.Description>
      <LayerDialog.Body>
        <Text variant="secondary">
          The alternate save outcome is related to the primary action, so it lives
          in its split-button menu rather than as an unrelated footer button.
        </Text>
      </LayerDialog.Body>
      <LayerDialog.Actions>
        <LayerDialog.Action menu={[saveAsDraftSnippet]} menuLabel="Save options">
          Save and deploy
        </LayerDialog.Action>
      </LayerDialog.Actions>
    </LayerDialog.Content>
  </LayerDialog.Root>

  <LayerDialog.Alert>
    <LayerDialog.Trigger>
      {#snippet render({ props})}<Button variant="secondary" {...props}>Delete deployment</Button>{/snippet}
    </LayerDialog.Trigger>
    <LayerDialog.Content>
      <LayerDialog.Title>Delete deployment</LayerDialog.Title>
      <LayerDialog.Description>
        This permanently removes the deployment and cannot be undone.
      </LayerDialog.Description>
      <LayerDialog.Body>
        <Text variant="secondary">
          The destructive split button keeps every part of the action, including
          the menu trigger, visually consistent.
        </Text>
      </LayerDialog.Body>
      <LayerDialog.Actions>
        <LayerDialog.Action menu={[saveAsDraftSnippet]} menuLabel="Delete options" variant="destructive">
          Delete deployment
        </LayerDialog.Action>
      </LayerDialog.Actions>
    </LayerDialog.Content>
  </LayerDialog.Alert>
</div>`;

  const cancelCode = `<script>
  import { Button, Input, LayerDialog } from '@dxd/kumo';

  let name = $state('Alex Morgan');
  let email = $state('alex@example.com');
<\/script>

<LayerDialog.Root>
  <LayerDialog.Trigger>
    {#snippet render({ props})}<Button {...props}>Edit profile</Button>{/snippet}
  </LayerDialog.Trigger>
  <LayerDialog.Content>
    <LayerDialog.Title>Edit profile</LayerDialog.Title>
    <LayerDialog.Description>
      Update the profile information shown to your teammates. Changes are not
      saved until you confirm.
    </LayerDialog.Description>
    <LayerDialog.Body>
      <div class="flex flex-col gap-5">
        <Input label="Display name" bind:value={name} />
        <Input label="Email address" bind:value={email} type="email" />
      </div>
    </LayerDialog.Body>
    <LayerDialog.Actions dismissLabel="Cancel">
      <LayerDialog.Action disabled={!email || !name}>Save changes</LayerDialog.Action>
    </LayerDialog.Actions>
  </LayerDialog.Content>
</LayerDialog.Root>`;

  const alertCode = `<script>
  import { Button, Input, LayerDialog, Text } from '@dxd/kumo';

  const workerName = 'example-worker';
  let confirmation = $state('');
<\/script>

<LayerDialog.Alert>
    <LayerDialog.Trigger>
      {#snippet render({ props})}<Button variant="secondary-destructive" {...props}>Delete Worker</Button>{/snippet}
    </LayerDialog.Trigger>
    <LayerDialog.Content>
      <LayerDialog.Title>Delete Worker</LayerDialog.Title>
      <LayerDialog.Description>
        Deleting example-worker is permanent.
      </LayerDialog.Description>
      <LayerDialog.Body>
        <div class="flex flex-col gap-5">
          <Text variant="secondary">
            This deletes the Worker, deployments, and configuration. If this
            Worker consumes Queues, those connections are removed first. Queues,
            D1 databases, and messages stay in your account.
          </Text>
          <Input
            label="Type example-worker to confirm"
            bind:value={confirmation}
            placeholder={workerName}
          />
        </div>
      </LayerDialog.Body>
      <LayerDialog.Actions>
        <LayerDialog.Action disabled={confirmation !== workerName} variant="destructive">
          Delete Worker
        </LayerDialog.Action>
      </LayerDialog.Actions>
    </LayerDialog.Content>
  </LayerDialog.Alert>`;

  const nestedCode = `<script>
  import { Button, LayerDialog, Text } from '@dxd/kumo';
<\/script>

<LayerDialog.Root>
  <LayerDialog.Trigger>
    {#snippet render({ props})}<Button {...props}>Edit deployment</Button>{/snippet}
  </LayerDialog.Trigger>
  <LayerDialog.Content>
    <LayerDialog.Title>Edit deployment</LayerDialog.Title>
    <LayerDialog.Description>
      Review the deployment settings before saving.
    </LayerDialog.Description>
    <LayerDialog.Body>
      <div class="flex flex-col gap-4">
        <Text variant="secondary">
          Opening a second dialog from this body should keep the first dialog
          beneath it and restore focus when it closes.
        </Text>
        <LayerDialog.Alert>
          <LayerDialog.Trigger>
            {#snippet render({ props})}<Button variant="secondary-destructive" {...props}>Discard changes</Button>{/snippet}
          </LayerDialog.Trigger>
          <LayerDialog.Content size="sm">
            <LayerDialog.Title>Discard unsaved changes?</LayerDialog.Title>
            <LayerDialog.Description>
              Your deployment edits will be permanently lost.
            </LayerDialog.Description>
            <LayerDialog.Body>
              <Text variant="secondary">
                This nested alert is independently portaled and should dismiss
                back to the edit dialog.
              </Text>
            </LayerDialog.Body>
            <LayerDialog.Actions>
              <LayerDialog.Action variant="destructive">Discard changes</LayerDialog.Action>
            </LayerDialog.Actions>
          </LayerDialog.Content>
        </LayerDialog.Alert>
      </div>
    </LayerDialog.Body>
    <LayerDialog.Actions>
      <LayerDialog.Action>Save changes</LayerDialog.Action>
    </LayerDialog.Actions>
  </LayerDialog.Content>
</LayerDialog.Root>`;

  const pendingCode = `<script>
  import { Button, LayerDialog, Text } from '@dxd/kumo';

  let pending = $state(false);

  function save() {
    pending = true;
    setTimeout(() => (pending = false), 1500); // replace with your request
  }
<\/script>

<LayerDialog.Root dismissDisabled={pending}>
  <LayerDialog.Trigger>
    {#snippet render({ props})}<Button {...props}>Save a setting</Button>{/snippet}
  </LayerDialog.Trigger>
  <LayerDialog.Content>
    <LayerDialog.Title>Save a setting</LayerDialog.Title>
    <LayerDialog.Description>
      While saving, Close, Escape, backdrop, and mobile swipe dismissals are
      blocked together.
    </LayerDialog.Description>
    <LayerDialog.Body>
      <Text variant="secondary">
        Programmatic closes still work, so a successful save can dismiss the
        dialog through a bound open prop.
      </Text>
    </LayerDialog.Body>
    <LayerDialog.Actions>
      <LayerDialog.Action loading={pending} onclick={save}>Save changes</LayerDialog.Action>
    </LayerDialog.Actions>
  </LayerDialog.Content>
</LayerDialog.Root>`;

  const cleanupCode = `<script>
  import { Button, LayerDialog, Text } from '@dxd/kumo';

  let open = $state(false);
  let cleanupCount = $state(0);

  function handleOpenChange(nextOpen) {
    if (!nextOpen) cleanupCount += 1;
    open = nextOpen;
  }
<\/script>

<LayerDialog.Root bind:open onOpenChange={handleOpenChange}>
  <LayerDialog.Trigger>
    {#snippet render({ props})}<Button {...props}>Open draft</Button>{/snippet}
  </LayerDialog.Trigger>
  <LayerDialog.Content>
    <LayerDialog.Title>Draft settings</LayerDialog.Title>
    <LayerDialog.Body>
      <Text variant="secondary">Cleanup has run {cleanupCount} times.</Text>
    </LayerDialog.Body>
  </LayerDialog.Content>
</LayerDialog.Root>`;

  const sizeCode = `<script>
  import { Button, Input, LayerDialog } from '@dxd/kumo';

  let open = $state(false);
  let size = $state('base');

  function openAtSize(nextSize) {
    size = nextSize;
    open = true;
  }
<\/script>

<div class="flex flex-wrap gap-2">
  <Button onclick={() => openAtSize('sm')}>Small</Button>
  <Button onclick={() => openAtSize('base')}>Default</Button>
  <Button onclick={() => openAtSize('lg')}>Large</Button>
  <Button onclick={() => openAtSize('xl')}>Extra large</Button>
</div>
<LayerDialog.Root bind:open>
  <LayerDialog.Content {size}>
    <LayerDialog.Title>Review deployment configuration</LayerDialog.Title>
    <LayerDialog.Description>
      Confirm the service details and routing configuration before this
      deployment is created.
    </LayerDialog.Description>
    <LayerDialog.Body>
      <div class="grid gap-5 sm:grid-cols-2">
        <Input label="Service name" value="production-api" />
        <Input label="Environment" value="Production" />
        <Input label="Hostname" value="api.example.com" />
        <Input label="Compatibility date" value="2026-09-09" />
      </div>
    </LayerDialog.Body>
    <LayerDialog.Actions>
      <LayerDialog.Action>Create deployment</LayerDialog.Action>
    </LayerDialog.Actions>
  </LayerDialog.Content>
</LayerDialog.Root>`;

  const topAlignCode = `<script>
  import { Button, LayerDialog, Text } from '@dxd/kumo';
<\/script>

<LayerDialog.Root>
  <LayerDialog.Trigger>
    {#snippet render({ props})}<Button {...props}>Open top-aligned dialog</Button>{/snippet}
  </LayerDialog.Trigger>
  <LayerDialog.Content verticalAlign="top">
    <LayerDialog.Title>Top-aligned dialog</LayerDialog.Title>
    <LayerDialog.Body>
      <Text variant="secondary">Mobile dialogs remain bottom sheets.</Text>
    </LayerDialog.Body>
  </LayerDialog.Content>
</LayerDialog.Root>`;

  const maxHeightCode = `<script>
  import { Button, LayerDialog } from '@dxd/kumo';

  let open = $state(false);
  let verticalAlign = $state('center');

  function openAt(align) {
    verticalAlign = align;
    open = true;
  }
<\/script>

<div class="flex flex-wrap gap-2">
  <Button onclick={() => openAt('center')}>Centered, tall content</Button>
  <Button onclick={() => openAt('top')}>Top-aligned, tall content</Button>
</div>
<LayerDialog.Root bind:open>
  <LayerDialog.Content {verticalAlign}>
    <LayerDialog.Title>Audit log</LayerDialog.Title>
    <LayerDialog.Description>
      The dialog grows with its content until it reaches the viewport cap, then
      only the body scrolls.
    </LayerDialog.Description>
    <LayerDialog.Body>
      <ol class="flex flex-col gap-2">
        {#each Array.from({ length: 40 }, (_, index) => index) as index (index)}
          <li class="rounded-lg border border-kumo-line px-3 py-2 text-kumo-subtle">
            Entry {index + 1}
          </li>
        {/each}
      </ol>
    </LayerDialog.Body>
    <LayerDialog.Actions>
      <LayerDialog.Action>Export log</LayerDialog.Action>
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

  // --- Action demo state ---
  let hostname = $state('api.example.com');
  let displayName = $state('Production API');

  // --- Search demo state ---
  const WORKERS = [
    'production-api',
    'staging-api',
    'image-resizer',
    'auth-gateway',
    'email-router',
    'analytics-ingest',
  ];
  let query = $state('');
  const matches = $derived(
    WORKERS.filter((worker) =>
      worker.toLowerCase().includes(query.trim().toLowerCase()),
    ),
  );

  // --- Cancel demo state ---
  let profileName = $state('Alex Morgan');
  let profileEmail = $state('alex@example.com');

  // --- Alert demo state ---
  const workerName = 'example-worker';
  let confirmation = $state('');

  // --- Pending demo state ---
  let pending = $state(false);
  function save() {
    pending = true;
    setTimeout(() => {
      pending = false;
    }, 1500);
  }

  // --- Cleanup demo state ---
  let cleanupOpen = $state(false);
  let cleanupCount = $state(0);
  function handleOpenChange(nextOpen) {
    if (!nextOpen) cleanupCount += 1;
    cleanupOpen = nextOpen;
  }

  // --- Size demo state ---
  let sizeOpen = $state(false);
  let size = $state('base');
  function openAtSize(nextSize) {
    size = nextSize;
    sizeOpen = true;
  }

  // --- Max height demo state ---
  let maxHeightOpen = $state(false);
  let verticalAlign = $state('center');
  function openAt(align) {
    verticalAlign = align;
    maxHeightOpen = true;
  }

  // Split-action menu items are defined as template snippets below.
</script>

{#snippet saveAsDraftSnippet()}
  Save as draft
{/snippet}

<h1>Layer Dialog</h1>
<p>
  A strict responsive dialog composition with a sticky title inside its
  scrollable body. On mobile it renders as a bottom sheet; on desktop it renders
  as a centered (or top-aligned) dialog.
</p>

<!-- Hero: standard action -->
<ComponentExample code={actionCode}>
  <LayerDialog.Root>
    <LayerDialog.Trigger>
      {#snippet render({ props})}<Button {...props}>Open settings</Button>{/snippet}
    </LayerDialog.Trigger>
    <LayerDialog.Content>
      <LayerDialog.Title>Configure custom hostname</LayerDialog.Title>
      <LayerDialog.Description>
        Route requests for this hostname to your Worker.
      </LayerDialog.Description>
      <LayerDialog.Body>
        <div class="flex flex-col gap-5">
          <Input label="Hostname" bind:value={hostname} />
          <Input label="Display name" bind:value={displayName} />
        </div>
      </LayerDialog.Body>
      <LayerDialog.Actions>
        <LayerDialog.Action disabled={!hostname || !displayName}>
          Save hostname
        </LayerDialog.Action>
      </LayerDialog.Actions>
    </LayerDialog.Content>
  </LayerDialog.Root>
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
  <LayerDialog.Root>
    <LayerDialog.Trigger>
      {#snippet render({ props})}<Button {...props}>Open keyboard shortcuts</Button>{/snippet}
    </LayerDialog.Trigger>
    <LayerDialog.Content>
      <LayerDialog.Title>Keyboard shortcuts</LayerDialog.Title>
      <LayerDialog.Description>
        Browse available shortcuts without changing a setting.
      </LayerDialog.Description>
      <LayerDialog.Body>
        <div class="flex flex-col gap-5">
          <div class="rounded-lg border border-kumo-line p-4 text-kumo-subtle">
            Navigation and command shortcuts
          </div>
          <Text variant="secondary">
            The title frame stays visible, receives a divider once content
            scrolls, and the scroll mask indicates more content below.
          </Text>
          <div class="h-96" />
        </div>
      </LayerDialog.Body>
    </LayerDialog.Content>
  </LayerDialog.Root>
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
  <LayerDialog.Root>
    <LayerDialog.Trigger>
      {#snippet render({ props})}<Button {...props}>Open settings</Button>{/snippet}
    </LayerDialog.Trigger>
    <LayerDialog.Content>
      <LayerDialog.Title>Configure custom hostname</LayerDialog.Title>
      <LayerDialog.Description>
        Route requests for this hostname to your Worker.
      </LayerDialog.Description>
      <LayerDialog.Body>
        <div class="flex flex-col gap-5">
          <Input label="Hostname" bind:value={hostname} />
          <Input label="Display name" bind:value={displayName} />
        </div>
      </LayerDialog.Body>
      <LayerDialog.Actions>
        <LayerDialog.Action disabled={!hostname || !displayName}>
          Save hostname
        </LayerDialog.Action>
      </LayerDialog.Actions>
    </LayerDialog.Content>
  </LayerDialog.Root>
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
  <LayerDialog.Root>
    <LayerDialog.Trigger>
      {#snippet render({ props})}<Button {...props}>Create deployment</Button>{/snippet}
    </LayerDialog.Trigger>
    <LayerDialog.Content>
      <LayerDialog.Title>Create deployment</LayerDialog.Title>
      <LayerDialog.Description>
        The browser owns the form's native validation and submission state.
      </LayerDialog.Description>
      <LayerDialog.Body>
        <form
          id="layer-dialog-form-demo"
          class="flex flex-col gap-5"
          onsubmit={(event) => event.preventDefault()}
        >
          <Input label="Service name" name="serviceName" placeholder="production-api" required />
          <Input label="Compatibility date" name="compatibilityDate" required type="date" />
        </form>
      </LayerDialog.Body>
      <LayerDialog.Actions dismissLabel="Cancel">
        <LayerDialog.Action form="layer-dialog-form-demo" type="submit">
          Create deployment
        </LayerDialog.Action>
      </LayerDialog.Actions>
    </LayerDialog.Content>
  </LayerDialog.Root>
</ComponentExample>

<h2>Search and pickers</h2>
<p>
  A control can be the first element in <code>Body</code>. Here an unlabeled
  search input sits directly beneath the title frame, so give it an
  <code>aria-label</code>. The body leaves room above its content, so the
  input's border and focus ring are not clipped by the scroll area.
</p>
<ComponentExample code={searchCode}>
  <LayerDialog.Root>
    <LayerDialog.Trigger>
      {#snippet render({ props})}<Button {...props}>Choose a Worker</Button>{/snippet}
    </LayerDialog.Trigger>
    <LayerDialog.Content>
      <LayerDialog.Title>Choose a Worker</LayerDialog.Title>
      <LayerDialog.Description>
        Select the Worker that handles requests for this route.
      </LayerDialog.Description>
      <LayerDialog.Body>
        <div class="flex flex-col gap-3">
          <Input
            aria-label="Search Workers"
            bind:value={query}
            placeholder="Search Workers"
            type="search"
          />
          {#if matches.length > 0}
            <ul class="flex flex-col divide-y divide-kumo-hairline rounded-lg border border-kumo-hairline">
              {#each matches as worker (worker)}
                <li class="px-3 py-2 text-kumo-default">{worker}</li>
              {/each}
            </ul>
          {:else}
            <Text variant="secondary">No Workers match "{query}".</Text>
          {/if}
        </div>
      </LayerDialog.Body>
    </LayerDialog.Content>
  </LayerDialog.Root>
</ComponentExample>

<h2>Dividing body content</h2>
<p>
  Use <code>LayerDialog.Separator</code> between sections in
  <code>LayerDialog.Body</code>. The divider extends through the body's
  horizontal padding to span the full content surface.
</p>
<ComponentExample code={separatorCode}>
  <LayerDialog.Root>
    <LayerDialog.Trigger>
      {#snippet render({ props})}<Button {...props}>Review deployment</Button>{/snippet}
    </LayerDialog.Trigger>
    <LayerDialog.Content>
      <LayerDialog.Title>Deployment summary</LayerDialog.Title>
      <LayerDialog.Description>
        Review the configuration before deploying.
      </LayerDialog.Description>
      <LayerDialog.Body>
        <Text variant="secondary">
          production-api will deploy to the global network.
        </Text>
        <LayerDialog.Separator />
        <Text variant="secondary">
          The deployment uses compatibility date 2026-10-26.
        </Text>
      </LayerDialog.Body>
      <LayerDialog.Actions>
        <LayerDialog.Action>Deploy</LayerDialog.Action>
      </LayerDialog.Actions>
    </LayerDialog.Content>
  </LayerDialog.Root>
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
  <div class="flex flex-wrap justify-center gap-3">
    <LayerDialog.Root>
      <LayerDialog.Trigger>
        {#snippet render({ props})}<Button {...props}>Edit deployment</Button>{/snippet}
      </LayerDialog.Trigger>
      <LayerDialog.Content>
        <LayerDialog.Title>Save deployment</LayerDialog.Title>
        <LayerDialog.Description>
          Deploy these changes now, or keep them as a draft.
        </LayerDialog.Description>
        <LayerDialog.Body>
          <Text variant="secondary">
            The alternate save outcome is related to the primary action, so it
            lives in its split-button menu rather than as an unrelated footer
            button.
          </Text>
        </LayerDialog.Body>
        <LayerDialog.Actions>
          <LayerDialog.Action menu={[saveAsDraftSnippet]} menuLabel="Save options">
            Save and deploy
          </LayerDialog.Action>
        </LayerDialog.Actions>
      </LayerDialog.Content>
    </LayerDialog.Root>

    <LayerDialog.Alert>
      <LayerDialog.Trigger>
        {#snippet render({ props})}<Button variant="secondary" {...props}>Delete deployment</Button>{/snippet}
      </LayerDialog.Trigger>
      <LayerDialog.Content>
        <LayerDialog.Title>Delete deployment</LayerDialog.Title>
        <LayerDialog.Description>
          This permanently removes the deployment and cannot be undone.
        </LayerDialog.Description>
        <LayerDialog.Body>
          <Text variant="secondary">
            The destructive split button keeps every part of the action,
            including the menu trigger, visually consistent.
          </Text>
        </LayerDialog.Body>
        <LayerDialog.Actions>
          <LayerDialog.Action menu={[saveAsDraftSnippet]} menuLabel="Delete options" variant="destructive">
            Delete deployment
          </LayerDialog.Action>
        </LayerDialog.Actions>
      </LayerDialog.Content>
    </LayerDialog.Alert>
  </div>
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
  <LayerDialog.Root>
    <LayerDialog.Trigger>
      {#snippet render({ props})}<Button {...props}>Edit profile</Button>{/snippet}
    </LayerDialog.Trigger>
    <LayerDialog.Content>
      <LayerDialog.Title>Edit profile</LayerDialog.Title>
      <LayerDialog.Description>
        Update the profile information shown to your teammates. Changes are not
        saved until you confirm.
      </LayerDialog.Description>
      <LayerDialog.Body>
        <div class="flex flex-col gap-5">
          <Input label="Display name" bind:value={profileName} />
          <Input label="Email address" bind:value={profileEmail} type="email" />
        </div>
      </LayerDialog.Body>
      <LayerDialog.Actions dismissLabel="Cancel">
        <LayerDialog.Action disabled={!profileEmail || !profileName}>
          Save changes
        </LayerDialog.Action>
      </LayerDialog.Actions>
    </LayerDialog.Content>
  </LayerDialog.Root>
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
  <LayerDialog.Alert>
    <LayerDialog.Trigger>
      {#snippet render({ props})}<Button variant="secondary-destructive" {...props}>Delete Worker</Button>{/snippet}
    </LayerDialog.Trigger>
    <LayerDialog.Content>
      <LayerDialog.Title>Delete Worker</LayerDialog.Title>
      <LayerDialog.Description>
        Deleting example-worker is permanent.
      </LayerDialog.Description>
      <LayerDialog.Body>
        <div class="flex flex-col gap-5">
          <Text variant="secondary">
            This deletes the Worker, deployments, and configuration. If this
            Worker consumes Queues, those connections are removed first.
            Queues, D1 databases, and messages stay in your account.
          </Text>
          <Input
            label="Type example-worker to confirm"
            bind:value={confirmation}
            placeholder={workerName}
          />
        </div>
      </LayerDialog.Body>
      <LayerDialog.Actions>
        <LayerDialog.Action disabled={confirmation !== workerName} variant="destructive">
          Delete Worker
        </LayerDialog.Action>
      </LayerDialog.Actions>
    </LayerDialog.Content>
  </LayerDialog.Alert>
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
  <LayerDialog.Root>
    <LayerDialog.Trigger>
      {#snippet render({ props})}<Button {...props}>Edit deployment</Button>{/snippet}
    </LayerDialog.Trigger>
    <LayerDialog.Content>
      <LayerDialog.Title>Edit deployment</LayerDialog.Title>
      <LayerDialog.Description>
        Review the deployment settings before saving.
      </LayerDialog.Description>
      <LayerDialog.Body>
        <div class="flex flex-col gap-4">
          <Text variant="secondary">
            Opening a second dialog from this body should keep the first dialog
            beneath it and restore focus when it closes.
          </Text>
          <LayerDialog.Alert>
            <LayerDialog.Trigger>
              {#snippet render({ props})}<Button variant="secondary-destructive" {...props}>Discard changes</Button>{/snippet}
            </LayerDialog.Trigger>
            <LayerDialog.Content size="sm">
              <LayerDialog.Title>Discard unsaved changes?</LayerDialog.Title>
              <LayerDialog.Description>
                Your deployment edits will be permanently lost.
              </LayerDialog.Description>
              <LayerDialog.Body>
                <Text variant="secondary">
                  This nested alert is independently portaled and should dismiss
                  back to the edit dialog.
                </Text>
              </LayerDialog.Body>
              <LayerDialog.Actions>
                <LayerDialog.Action variant="destructive">Discard changes</LayerDialog.Action>
              </LayerDialog.Actions>
            </LayerDialog.Content>
          </LayerDialog.Alert>
        </div>
      </LayerDialog.Body>
      <LayerDialog.Actions>
        <LayerDialog.Action>Save changes</LayerDialog.Action>
      </LayerDialog.Actions>
    </LayerDialog.Content>
  </LayerDialog.Root>
</ComponentExample>

<h2>Pending work</h2>
<p>
  <code>dismissDisabled</code> blocks every user-initiated dismissal together
  while asynchronous work is in flight. Programmatic closes, through a bound
  <code>open</code> prop, still work so a successful action can dismiss the
  dialog. The single primary action owns its separate loading or disabled state.
</p>
<ComponentExample code={pendingCode}>
  <LayerDialog.Root dismissDisabled={pending}>
    <LayerDialog.Trigger>
      {#snippet render({ props})}<Button {...props}>Save a setting</Button>{/snippet}
    </LayerDialog.Trigger>
    <LayerDialog.Content>
      <LayerDialog.Title>Save a setting</LayerDialog.Title>
      <LayerDialog.Description>
        While saving, Close, Escape, and backdrop dismissals are blocked
        together.
      </LayerDialog.Description>
      <LayerDialog.Body>
        <Text variant="secondary">
          Programmatic closes still work, so a successful save can dismiss the
          dialog through a bound open prop.
        </Text>
      </LayerDialog.Body>
      <LayerDialog.Actions>
        <LayerDialog.Action loading={pending} onclick={save}>Save changes</LayerDialog.Action>
      </LayerDialog.Actions>
    </LayerDialog.Content>
  </LayerDialog.Root>
</ComponentExample>

<h2>Cleanup</h2>
<p>
  Put cleanup in <code>onOpenChange</code>, rather than in a dismissal click
  handler, so it runs for X, Close, Escape, and backdrop.
</p>
<ComponentExample code={cleanupCode}>
  <LayerDialog.Root bind:open={cleanupOpen} onOpenChange={handleOpenChange}>
    <LayerDialog.Trigger>
      {#snippet render({ props})}<Button {...props}>Open draft</Button>{/snippet}
    </LayerDialog.Trigger>
    <LayerDialog.Content>
      <LayerDialog.Title>Draft settings</LayerDialog.Title>
      <LayerDialog.Body>
        <Text variant="secondary">
          Cleanup has run {cleanupCount} time{cleanupCount === 1 ? '' : 's'}.
        </Text>
      </LayerDialog.Body>
    </LayerDialog.Content>
  </LayerDialog.Root>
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
  <div class="mb-3 flex flex-wrap gap-2">
    <Button onclick={() => openAtSize('sm')}>Small</Button>
    <Button onclick={() => openAtSize('base')}>Default</Button>
    <Button onclick={() => openAtSize('lg')}>Large</Button>
    <Button onclick={() => openAtSize('xl')}>Extra large</Button>
  </div>
  <LayerDialog.Root bind:open={sizeOpen}>
    <LayerDialog.Content {size}>
      <LayerDialog.Title>Review deployment configuration</LayerDialog.Title>
      <LayerDialog.Description>
        Confirm the service details and routing configuration before this
        deployment is created.
      </LayerDialog.Description>
      <LayerDialog.Body>
        <div class="grid gap-5 sm:grid-cols-2">
          <Input label="Service name" value="production-api" />
          <Input label="Environment" value="Production" />
          <Input label="Hostname" value="api.example.com" />
          <Input label="Compatibility date" value="2026-09-09" />
        </div>
      </LayerDialog.Body>
      <LayerDialog.Actions>
        <LayerDialog.Action>Create deployment</LayerDialog.Action>
      </LayerDialog.Actions>
    </LayerDialog.Content>
  </LayerDialog.Root>
</ComponentExample>

<h2>Desktop placement</h2>
<p>
  Desktop dialogs center by default. Use the narrow
  <code>verticalAlign="top"</code> override only when its content benefits from
  top alignment; mobile remains a bottom sheet.
</p>
<ComponentExample code={topAlignCode}>
  <LayerDialog.Root>
    <LayerDialog.Trigger>
      {#snippet render({ props})}<Button {...props}>Open top-aligned dialog</Button>{/snippet}
    </LayerDialog.Trigger>
    <LayerDialog.Content verticalAlign="top">
      <LayerDialog.Title>Top-aligned dialog</LayerDialog.Title>
      <LayerDialog.Body>
        <Text variant="secondary">Mobile dialogs remain bottom sheets.</Text>
      </LayerDialog.Body>
    </LayerDialog.Content>
  </LayerDialog.Root>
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
  <div class="mb-3 flex flex-wrap gap-2">
    <Button onclick={() => openAt('center')}>Centered, tall content</Button>
    <Button onclick={() => openAt('top')}>Top-aligned, tall content</Button>
  </div>
  <LayerDialog.Root bind:open={maxHeightOpen}>
    <LayerDialog.Content {verticalAlign}>
      <LayerDialog.Title>Audit log</LayerDialog.Title>
      <LayerDialog.Description>
        The dialog grows with its content until it reaches the viewport cap,
        then only the body scrolls.
      </LayerDialog.Description>
      <LayerDialog.Body>
        <ol class="flex flex-col gap-2">
          {#each Array.from({ length: 40 }, (_, index) => index) as index (index)}
            <li class="rounded-lg border border-kumo-line px-3 py-2 text-kumo-subtle">
              Entry {index + 1}
            </li>
          {/each}
        </ol>
      </LayerDialog.Body>
      <LayerDialog.Actions>
        <LayerDialog.Action>Export log</LayerDialog.Action>
      </LayerDialog.Actions>
    </LayerDialog.Content>
  </LayerDialog.Root>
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
