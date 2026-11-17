<script>
  // Host for the DeleteResource audit: an always-open dialog in each state.
  import { DeleteResource } from '../../src/lib/custom/index.js';

  let {
    open = true,
    resourceName = 'example.com',
    resourceType = 'Zone',
    isDeleting = false,
    errorMessage = undefined,
  } = $props();

  const noop = () => {};
</script>

<DeleteResource
  {open}
  onOpenChange={noop}
  {resourceType}
  {resourceName}
  onDelete={noop}
  {isDeleting}
  {errorMessage}
/>
