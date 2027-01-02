<script>
  import { Button, DatePicker, Icon, Popover } from '@dxd/kumo';

  let date = $state(undefined);
</script>

{#snippet calendarIcon()}
  <Icon name="calendar" size={16} />
{/snippet}

<Popover.Root>
  <Popover.Trigger>
    {#snippet render({ props })}
      <Button {...props} variant="outline" icon={calendarIcon}>
        {date ? date.toLocaleDateString() : 'Pick a date'}
      </Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Portal>
    <Popover.Content class="p-3">
      <DatePicker mode="single" bind:selected={date} />
    </Popover.Content>
  </Popover.Portal>
</Popover.Root>
