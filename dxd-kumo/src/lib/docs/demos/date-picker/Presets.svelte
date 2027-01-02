<script>
  import { Button, DatePicker, Icon, Popover } from '@dxd/kumo';

  let range = $state(undefined);
  let month = $state(new Date());

  const today = new Date();
  const presets = [
    { label: 'Today', range: { from: today, to: today } },
    {
      label: 'Last 7 days',
      range: { from: new Date(today.getTime() - 6 * 86400000), to: today },
    },
    {
      label: 'Last 30 days',
      range: { from: new Date(today.getTime() - 29 * 86400000), to: today },
    },
    {
      label: 'Last 90 days',
      range: { from: new Date(today.getTime() - 89 * 86400000), to: today },
    },
    {
      label: 'This month',
      range: {
        from: new Date(today.getFullYear(), today.getMonth(), 1),
        to: new Date(today.getFullYear(), today.getMonth() + 1, 0),
      },
    },
    {
      label: 'Last month',
      range: {
        from: new Date(today.getFullYear(), today.getMonth() - 1, 1),
        to: new Date(today.getFullYear(), today.getMonth(), 0),
      },
    },
  ];

  const formatRange = (r) => {
    if (!r?.from) return 'Select dates';
    if (!r.to) return r.from.toLocaleDateString();
    return `${r.from.toLocaleDateString()} – ${r.to.toLocaleDateString()}`;
  };

  function applyPreset(preset) {
    range = preset.range;
    if (preset.range.from) month = preset.range.from;
  }

  const isPresetActive = (preset) => {
    if (!range?.from || !range?.to || !preset.range.from || !preset.range.to) return false;
    return (
      range.from.toDateString() === preset.range.from.toDateString() &&
      range.to.toDateString() === preset.range.to.toDateString()
    );
  };
</script>

{#snippet calendarIcon()}
  <Icon name="calendar" size={16} />
{/snippet}

<Popover.Root>
  <Popover.Trigger>
    {#snippet render({ props })}
      <Button {...props} variant="outline" icon={calendarIcon}>
        {formatRange(range)}
      </Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Portal>
    <Popover.Content class="p-0">
      <div class="flex overflow-x-auto">
        <div class="flex flex-col gap-1 border-r border-kumo-hairline p-2 text-sm">
          {#each presets as preset (preset.label)}
            <button
              type="button"
              class="rounded-md px-3 py-1.5 text-left whitespace-nowrap {isPresetActive(preset)
                ? 'bg-kumo-contrast text-kumo-inverse'
                : 'text-kumo-subtle hover:bg-kumo-control'}"
              onclick={() => applyPreset(preset)}
            >
              {preset.label}
            </button>
          {/each}
        </div>
        <div class="p-3">
          <DatePicker
            mode="range"
            bind:selected={range}
            month={month}
            onMonthChange={(m) => (month = m)}
            numberOfMonths={2}
          />
        </div>
      </div>
    </Popover.Content>
  </Popover.Portal>
</Popover.Root>
