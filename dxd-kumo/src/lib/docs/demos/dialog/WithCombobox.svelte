<script>
  import { Button, Combobox, Dialog, Icon } from '@dxd/kumo';

  const regions = [
    { value: 'us-east', label: 'US East' },
    { value: 'us-west', label: 'US West' },
    { value: 'eu-west', label: 'EU West' },
    { value: 'ap-south', label: 'AP South' },
  ];

  let value = $state(null);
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
        {#snippet render({ props })}<Button variant="secondary" {...props}>Cancel</Button>{/snippet}
      </Dialog.Close>
      <Dialog.Close>
        {#snippet render({ props })}<Button variant="primary" {...props}>Create</Button>{/snippet}
      </Dialog.Close>
    </div>
  </Dialog>
</Dialog.Root>
