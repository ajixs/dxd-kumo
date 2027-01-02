<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import DeleteResourceIntro from './demos/delete-resource/Intro.svelte';
  import DeleteResourceWorker from './demos/delete-resource/Worker.svelte';
  import DeleteResourceError from './demos/delete-resource/Error.svelte';
  import introCode from './demos/delete-resource/Intro.svelte?raw';
  import workerCode from './demos/delete-resource/Worker.svelte?raw';
  import errorCode from './demos/delete-resource/Error.svelte?raw';




  const usageCode = `<script>
  import { DeleteResource, Button } from '@dxd/kumo';

  let open = $state(false);
  let isDeleting = $state(false);

  async function handleDelete() {
    isDeleting = true;
    try {
      await deleteZone("example.com");
      open = false;
    } finally {
      isDeleting = false;
    }
  }
<\/script>

<Button variant="destructive" onclick={() => (open = true)}>
  Delete Zone
</Button>

<DeleteResource
  open={open}
  onOpenChange={(value) => (open = value)}
  resourceType="Zone"
  resourceName="example.com"
  onDelete={handleDelete}
  isDeleting={isDeleting}
/>`;


</script>

<h1>Delete Resource</h1>
<p>A confirmation dialog for safely deleting resources, requiring users to type the resource name to confirm.</p>

<ComponentExample code={introCode}>
  <DeleteResourceIntro />
</ComponentExample>

<h2>Installation</h2>
<p>
  <code>DeleteResource</code> is a <strong>block</strong>: a destructive-action composition
  that ships inside <code>@dxd/kumo</code>. There is no CLI copy step, so
  installing the package is all it takes. The block source lives in
  <code>src/lib/custom/DeleteResource.svelte</code> if you need to fork it.
</p>
<div class="space-y-4">
  <div>
    <p><strong>1. Install the package</strong></p>
    <Snippet code={`npm install @dxd/kumo`} lang="bash" />
  </div>
  <div>
    <p><strong>2. Import from the barrel</strong></p>
    <Snippet code={`import { DeleteResource } from '@dxd/kumo';`} lang="js" />
  </div>
  <div>
    <p><strong>3. Or use the granular entry point</strong></p>
    <Snippet
      code={`import { DeleteResource } from '@dxd/kumo/components/delete-resource';`}
      lang="js"
    />
  </div>
</div>

<!-- Callout (upstream Callout.astro: my-6 border-l-2 border-kumo-recessed pl-4 text-kumo-subtle) -->
<div class="my-6 border-l-2 border-kumo-recessed pl-4 text-kumo-subtle">
  <strong>Why blocks?</strong> Blocks give you full ownership of the code,
  allowing you to customize deletion flows to fit your specific needs. They're
  ideal for critical actions that often need project-specific modifications.
</div>

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Worker Deletion</h3>
<p>
  Works with any resource type &mdash; just change the resourceType and
  resourceName props.
</p>
<ComponentExample code={workerCode}>
  <DeleteResourceWorker />
</ComponentExample>

<h3>Error State</h3>
<p>Use the errorMessage prop to show an error message.</p>
<ComponentExample code={errorCode}>
  <DeleteResourceError />
</ComponentExample>

<h2 id="delete-resource-api">API Reference</h2>
<PropsTable component="DeleteResource" />
