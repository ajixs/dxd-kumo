<script>
  import { Button, Dialog, Icon, Select } from '@dxd/kumo';
</script>

{#snippet closeIcon()}
  <Icon name="x" size={16} />
{/snippet}

<Dialog.Root>
  <Dialog.Trigger>
    {#snippet render({ props })}<Button {...props}>Open Form</Button>{/snippet}
  </Dialog.Trigger>
  <Dialog class="p-8">
    <div class="mb-4 flex items-start justify-between gap-4 border-b border-kumo-hairline pb-4">
      <Dialog.Title class="text-2xl font-semibold">Create Resource</Dialog.Title>
      <Dialog.Close aria-label="Close">
        {#snippet render({ props })}
          <Button {...props} variant="ghost" shape="square" icon={closeIcon} aria-label="Close" />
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
      <Dialog.Close>
        {#snippet render({ props })}<Button variant="primary" {...props}>Create</Button>{/snippet}
      </Dialog.Close>
    </div>
  </Dialog>
</Dialog.Root>
