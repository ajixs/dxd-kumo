<script>
  import { Button, DatePicker, Popover } from '@dxd/kumo';

  let range = $state(undefined);

  const formatRange = (r) => {
    if (!r?.from) return 'Select dates';
    if (!r.to) return r.from.toLocaleDateString();
    return r.from.toLocaleDateString() + ' - ' + r.to.toLocaleDateString();
  };
</script>

<Popover.Root>
  <Popover.Trigger>
    {#snippet render({ props })}
      <Button {...props} variant="outline">{formatRange(range)}</Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Portal>
    <Popover.Content class="p-3">
      <DatePicker mode="range" bind:selected={range} numberOfMonths={2} />
    </Popover.Content>
  </Popover.Portal>
</Popover.Root>
