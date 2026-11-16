<script>
  import DeleteResource from '../custom/DeleteResource.svelte';
  import Button from '../custom/Button.svelte';
  import Icon from '../custom/Icon.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  // Hero demo (DeleteResourceBasicDemo): Delete Zone.
  let basicOpen = $state(false);
  let basicDeleting = $state(false);
  async function handleBasicDelete() {
    basicDeleting = true;
    await new Promise((resolve) => setTimeout(resolve, 2000));
    basicDeleting = false;
    basicOpen = false;
  }

  // Worker demo (DeleteResourceWorkerDemo): works with any resource type.
  let workerOpen = $state(false);
  let workerDeleting = $state(false);
  async function handleWorkerDelete() {
    workerDeleting = true;
    await new Promise((resolve) => setTimeout(resolve, 2000));
    workerDeleting = false;
    workerOpen = false;
  }

  // Error demo (DeleteResourceErrorDemo): surfaces a failed delete.
  let errorOpen = $state(false);
  let errorDeleting = $state(false);
  let errorMsg = $state('');
  async function handleErrorDelete() {
    errorMsg = '';
    errorDeleting = true;
    await new Promise((resolve) => setTimeout(resolve, 2000));
    errorDeleting = false;
    errorMsg = 'Something went wrong';
  }

  const introCode = `<script>
  import { Button, DeleteResource } from '@dxd/kumo';

  let open = $state(false);
  let isDeleting = $state(false);

  const setOpen = (value) => (open = value);

  async function handleDelete() {
    isDeleting = true;
    try {
      // Replace with your own delete request, e.g. await deleteZone('example.com').
      await new Promise((resolve) => setTimeout(resolve, 1000));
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
  onOpenChange={setOpen}
  resourceType="Zone"
  resourceName="example.com"
  onDelete={handleDelete}
  isDeleting={isDeleting}
/>`;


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

  const workerCode = `<script>
  import { Button, DeleteResource } from '@dxd/kumo';

  let open = $state(false);
  let isDeleting = $state(false);

  const setOpen = (value) => (open = value);

  async function handleDelete() {
    isDeleting = true;
    try {
      // Replace with your own delete request, e.g. await deleteZone('example.com').
      await new Promise((resolve) => setTimeout(resolve, 1000));
      open = false;
    } finally {
      isDeleting = false;
    }
  }
<\/script>

<Button variant="destructive" onclick={() => (open = true)}>
  Delete Worker
</Button>

<DeleteResource
  open={open}
  onOpenChange={setOpen}
  resourceType="Worker"
  resourceName="api-gateway-worker"
  onDelete={handleDelete}
  isDeleting={isDeleting}
/>`;

  const errorCode = `<script>
  import { Button, DeleteResource } from '@dxd/kumo';

  let open = $state(false);
  let isDeleting = $state(false);
  let errorMsg = $state('');

  const setOpen = (value) => (open = value);

  async function handleDelete() {
    isDeleting = true;
    try {
      // Replace with your own delete request, e.g. await deleteZone('example.com').
      await new Promise((resolve) => setTimeout(resolve, 1000));
      errorMsg = 'Something went wrong';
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
  onOpenChange={setOpen}
  resourceType="Zone"
  resourceName="example.com"
  onDelete={handleDelete}
  isDeleting={isDeleting}
  errorMessage={errorMsg}
/>`;
</script>

<h1>Delete Resource</h1>
<p>A confirmation dialog for safely deleting resources, requiring users to type the resource name to confirm.</p>

<ComponentExample code={introCode}>
  <Button variant="destructive" onclick={() => (basicOpen = true)}>
    Delete Zone
  </Button>
  <DeleteResource
    open={basicOpen}
    onOpenChange={(value) => (basicOpen = value)}
    resourceType="Zone"
    resourceName="example.com"
    onDelete={handleBasicDelete}
    isDeleting={basicDeleting}
  />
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
  <Button variant="destructive" onclick={() => (workerOpen = true)}>
    Delete Worker
  </Button>
  <DeleteResource
    open={workerOpen}
    onOpenChange={(value) => (workerOpen = value)}
    resourceType="Worker"
    resourceName="api-gateway-worker"
    onDelete={handleWorkerDelete}
    isDeleting={workerDeleting}
  />
</ComponentExample>

<h3>Error State</h3>
<p>Use the errorMessage prop to show an error message.</p>
<ComponentExample code={errorCode}>
  <Button variant="destructive" onclick={() => (errorOpen = true)}>
    Delete Zone
  </Button>
  <DeleteResource
    open={errorOpen}
    onOpenChange={(value) => (errorOpen = value)}
    resourceType="Zone"
    resourceName="example.com"
    onDelete={handleErrorDelete}
    isDeleting={errorDeleting}
    errorMessage={errorMsg}
  />
</ComponentExample>

<h2 id="delete-resource-api">API Reference</h2>
<PropsTable component="DeleteResource" />
