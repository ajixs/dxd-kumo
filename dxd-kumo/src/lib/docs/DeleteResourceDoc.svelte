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

  const introCode = `<DeleteResource
  open={open}
  onOpenChange={setOpen}
  resourceType="Zone"
  resourceName="example.com"
  onDelete={handleDelete}
  isDeleting={isDeleting}
/>`;

  const installInitCode = `npx @cloudflare/kumo init`;
  const installAddCode = `npx @cloudflare/kumo add DeleteResource`;
  const granularCode = `// The path depends on your kumo.json blocksDir setting
// Default: src/components/kumo/
import { DeleteResource } from "./components/kumo/delete-resource/delete-resource";`;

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

  const workerCode = `<DeleteResource
  open={open}
  onOpenChange={setOpen}
  resourceType="Worker"
  resourceName="api-gateway-worker"
  onDelete={handleDelete}
  isDeleting={isDeleting}
/>`;

  const errorCode = `<DeleteResource
  open={open}
  onOpenChange={setOpen}
  resourceType="Zone"
  resourceName="example.com"
  onDelete={handleDelete}
  errorMessage={errorMsg}
/>`;
</script>

<h1>Delete Resource</h1>
<p>A confirmation dialog for safely deleting resources, requiring users to type the resource name to confirm.</p>

<ComponentExample code={introCode} preview={false}>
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
  DeleteResource is a <strong>block</strong> &mdash; a CLI-installed component that
  you own and can customize. Unlike regular components, blocks are copied into
  your project so you have full control over the code.
</p>

<p><strong>1. Initialize Kumo config (first time only)</strong></p>
<Snippet code={installInitCode} lang="bash" />

<p><strong>2. Install the block</strong></p>
<Snippet code={installAddCode} lang="bash" />

<p><strong>3. Import from your local path</strong></p>
<Snippet code={granularCode} lang="js" />

<p class="text-kumo-subtle">
  <strong>Why blocks?</strong> Blocks give you full ownership of the code,
  allowing you to customize deletion flows to fit your specific needs. They're
  ideal for critical actions that often need project-specific modifications.
</p>

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Worker Deletion</h3>
<p>
  Works with any resource type &mdash; just change the resourceType and
  resourceName props.
</p>
<ComponentExample code={workerCode} preview={false}>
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
<ComponentExample code={errorCode} preview={false}>
  <Button variant="destructive" onclick={() => (errorOpen = true)}>
    Delete Zone
  </Button>
  <DeleteResource
    open={errorOpen}
    onOpenChange={(value) => (errorOpen = value)}
    resourceType="Zone"
    resourceName="example.com"
    onDelete={handleErrorDelete}
    errorMessage={errorMsg}
  />
</ComponentExample>

<h2 id="delete-resource-api">API Reference</h2>
<PropsTable component="DeleteResource" />
