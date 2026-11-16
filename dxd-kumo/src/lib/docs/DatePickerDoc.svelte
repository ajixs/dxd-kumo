<script>
  // DatePickerDoc — section-by-section parity with
  // packages/kumo-docs-astro/src/pages/components/date-picker.mdx
  // + all demos from components/demos/DatePickerDemo.tsx.
  import DatePicker from '../custom/DatePicker.svelte';
  import Popover from '../custom/popover-compound.js';
  import Button from '../custom/Button.svelte';
  import Icon from '../custom/Icon.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  // Demo state — each demo has its own state (playbook rule).
  let singleDate = $state(undefined);
  let multipleDates = $state(undefined);
  let rangeValue = $state(undefined);
  let rangeMinMax = $state(undefined);
  let dropdownDate = $state(undefined);
  let popoverDate = $state(undefined);
  let rangePopover = $state(undefined);
  let presetRange = $state(undefined);
  let presetMonth = $state(new Date());
  let disabledDates = $state(undefined);

  const toLocale = (d) => (d ? d.toLocaleDateString() : 'None');

  const formatRange = (range) => {
    if (!range?.from) return 'Select dates';
    if (!range.to) return range.from.toLocaleDateString();
    return `${range.from.toLocaleDateString()} – ${range.to.toLocaleDateString()}`;
  };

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

  function handlePresetClick(preset) {
    presetRange = preset.range;
    if (preset.range.from) presetMonth = preset.range.from;
  }

  function isPresetActive(preset) {
    if (!presetRange?.from || !presetRange?.to || !preset.range.from || !preset.range.to) return false;
    return (
      presetRange.from.toDateString() === preset.range.from.toDateString() &&
      presetRange.to.toDateString() === preset.range.to.toDateString()
    );
  }

  const unavailableDates = [
    new Date(today.getFullYear(), today.getMonth(), 5),
    new Date(today.getFullYear(), today.getMonth(), 12),
    new Date(today.getFullYear(), today.getMonth(), 18),
    new Date(today.getFullYear(), today.getMonth(), 25),
  ];

  const barrelCode = `import { DatePicker } from '@dxd/kumo';`;
  const granularCode = `import { DatePicker } from '@dxd/kumo/components/date-picker';`;

  const usageCode = `<script>
  import { DatePicker } from '@dxd/kumo';

  let date = $state(undefined);
<\/script>

<DatePicker mode="single" bind:selected={date} />`;

  const singleCode = `<script>
  import { DatePicker } from '@dxd/kumo';

  let date = $state(undefined);
<\/script>

<DatePicker
  mode="single"
  bind:selected={date}
/>`;

  const multipleCode = `<script>
  import { DatePicker } from '@dxd/kumo';

  let dates = $state(undefined);
<\/script>

<DatePicker
  mode="multiple"
  bind:selected={dates}
  max={5}
/>`;

  const rangeCode = `<script>
  import { DatePicker } from '@dxd/kumo';

  let range = $state(undefined);
<\/script>

<DatePicker
  mode="range"
  bind:selected={range}
  numberOfMonths={2}
/>`;

  const rangeMinMaxCode = `<script>
  import { DatePicker } from '@dxd/kumo';

  let range = $state(undefined);
<\/script>

<DatePicker
  mode="range"
  bind:selected={range}
  min={3}
  max={7}
>
  {#snippet footer()}
    <span class="text-xs text-kumo-subtle">Select 3-7 nights</span>
  {/snippet}
</DatePicker>`;

  const dropdownCode = `<script>
  import { DatePicker } from '@dxd/kumo';

  let date = $state(undefined);
<\/script>

<DatePicker
  mode="single"
  bind:selected={date}
  captionLayout="dropdown"
  startMonth={new Date(2020, 0)}
  endMonth={new Date(2030, 11)}
/>`;

  const popoverCode = `<script>
  import { Button, DatePicker, Icon, Popover } from '@dxd/kumo';

  let date = $state(undefined);
<\/script>

<Popover.Root>
  <Popover.Trigger>
    {#snippet render({ props })}
      <Button {...props} variant="outline">
        {#snippet icon()}
          <Icon name="calendar" size={16} />
        {/snippet}
        {date ? date.toLocaleDateString() : 'Pick a date'}
      </Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Portal>
    <Popover.Content class="p-3">
      <DatePicker mode="single" bind:selected={date} />
    </Popover.Content>
  </Popover.Portal>
</Popover.Root>`;

  const fullPopoverCode = `<script>
  import { Button, DatePicker, Icon, Popover } from '@dxd/kumo';

  let date = $state(undefined);
<\/script>

<Popover.Root>
  <Popover.Trigger>
    {#snippet render({ props })}
      <Button {...props} variant="outline">
        {#snippet icon()}
          <Icon name="calendar" size={16} />
        {/snippet}
        {date ? date.toLocaleDateString() : 'Pick a date'}
      </Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Portal>
    <Popover.Content class="p-3">
      <DatePicker mode="single" bind:selected={date} />
    </Popover.Content>
  </Popover.Portal>
</Popover.Root>`;
  const rangePopoverCode = `<script>
  import { Button, DatePicker, Popover } from '@dxd/kumo';

  let range = $state(undefined);

  const formatRange = (r) => {
    if (!r?.from) return 'Select dates';
    if (!r.to) return r.from.toLocaleDateString();
    return r.from.toLocaleDateString() + ' - ' + r.to.toLocaleDateString();
  };
<\/script>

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
</Popover.Root>`;

  const presetsCode = `<script>
  import { Button, DatePicker, Popover } from '@dxd/kumo';

  const today = new Date();
  const presets = [
    { label: 'Today', range: { from: today, to: today } },
    {
      label: 'Last 7 days',
      range: { from: new Date(today.getTime() - 6 * 86400000), to: today },
    },
    {
      label: 'This month',
      range: {
        from: new Date(today.getFullYear(), today.getMonth(), 1),
        to: new Date(today.getFullYear(), today.getMonth() + 1, 0),
      },
    },
  ];

  let range = $state(undefined);
  let month = $state(new Date());

  const formatRange = (r) => {
    if (!r?.from) return 'Select dates';
    if (!r.to) return r.from.toLocaleDateString();
    return r.from.toLocaleDateString() + ' - ' + r.to.toLocaleDateString();
  };

  function applyPreset(preset) {
    range = preset.range;
    if (preset.range.from) month = preset.range.from;
  }

  const isActive = (preset) =>
    range?.from?.toDateString() === preset.range.from?.toDateString() &&
    range?.to?.toDateString() === preset.range.to?.toDateString();
<\/script>

<Popover.Root>
  <Popover.Trigger>
    {#snippet render({ props })}
      <Button {...props} variant="outline">{formatRange(range)}</Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Portal>
    <Popover.Content class="p-0">
      <div class="flex overflow-x-auto">
        <div class="flex flex-col gap-1 border-r border-kumo-hairline p-2 text-sm">
          {#each presets as preset (preset.label)}
            <button
              type="button"
              class="rounded-md px-3 py-1.5 text-left whitespace-nowrap"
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
</Popover.Root>`;

  const disabledCode = `<script>
  import { DatePicker } from '@dxd/kumo';

  const today = new Date();
  const unavailable = [
    new Date(today.getFullYear(), today.getMonth(), 5),
    new Date(today.getFullYear(), today.getMonth(), 12),
    new Date(today.getFullYear(), today.getMonth(), 18),
    new Date(today.getFullYear(), today.getMonth(), 25),
  ];

  let dates = $state(undefined);
<\/script>

<DatePicker
  mode="multiple"
  bind:selected={dates}
  max={5}
  disabled={unavailable}
  fixedWeeks
>
  {#snippet footer()}
    <p class="w-full pt-2 text-xs text-kumo-subtle">
      {dates?.length ?? 0}/5 days selected. Grayed dates are unavailable.
    </p>
  {/snippet}
</DatePicker>`;

</script>

{#snippet calendarIcon()}
  <Icon name="calendar" size={16} />
{/snippet}

<h1>Date Picker</h1>
<p>A date selection calendar supporting single, multiple, and range selection modes.</p>

<ComponentExample code={singleCode}>
  <div class="flex max-w-full flex-col gap-4 overflow-x-auto">
    <DatePicker class="p-3" mode="single" bind:selected={singleDate} />
    <p class="text-sm text-kumo-subtle">Selected: {toLocale(singleDate)}</p>
  </div>
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<p>DatePicker supports three selection modes: <code>single</code>, <code>multiple</code>, and <code>range</code>.</p>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Single Date Selection</h3>
<p>Select a single date. The most common use case for date pickers.</p>
<ComponentExample code={singleCode}>
  <div class="flex max-w-full flex-col gap-4 overflow-x-auto">
    <DatePicker
      class="p-3"
      mode="single"
      bind:selected={singleDate}
    />
    <p class="text-sm text-kumo-subtle">Selected: {toLocale(singleDate)}</p>
  </div>
</ComponentExample>

<h3>Multiple Date Selection</h3>
<p>Select multiple individual dates. Use <code>max</code> to limit the number of selections.</p>
<ComponentExample code={multipleCode}>
  <div class="flex max-w-full flex-col gap-4 overflow-x-auto">
    <DatePicker
      class="p-3"
      mode="multiple"
      bind:selected={multipleDates}
      max={5}
    />
    <p class="text-sm text-kumo-subtle">{multipleDates?.length ?? 0} date(s)</p>
  </div>
</ComponentExample>

<h3>Date Range Selection</h3>
<p>
  Select a continuous range of dates. Works well with <code>numberOfMonths={'{2}'}</code> for a
  side-by-side view. Multi-month views hide dates outside each month so dates are not duplicated
  between panels. Set <code>showOutsideDays</code> to display them.
</p>
<ComponentExample code={rangeCode}>
  <div class="flex flex-col gap-4 self-stretch overflow-x-auto">
    <DatePicker
      class="p-3"
      mode="range"
      bind:selected={rangeValue}
      numberOfMonths={2}
    />
    <p class="text-sm text-kumo-subtle">
      Range: {rangeValue?.from ? `${toLocale(rangeValue.from)} - ${rangeValue.to ? toLocale(rangeValue.to) : '...'}` : 'None'}
    </p>
  </div>
</ComponentExample>

<h3>Range with Min/Max Constraints</h3>
<p>Constrain the range length using <code>min</code> and <code>max</code> props (in days/nights).</p>
<ComponentExample code={rangeMinMaxCode}>
  <div class="self-stretch overflow-x-auto">
    <DatePicker
      class="p-3"
      mode="range"
      bind:selected={rangeMinMax}
      min={3}
      max={7}
    >
      {#snippet footer()}
        <span class="text-xs text-kumo-subtle">Select 3-7 nights</span>
      {/snippet}
    </DatePicker>
  </div>
</ComponentExample>

<h3>Month and Year Dropdowns</h3>
<p>
  Set <code>captionLayout="dropdown"</code> to jump straight to a month and year. Use
  <code>startMonth</code> and <code>endMonth</code> to bound the years.
</p>
<ComponentExample code={dropdownCode}>
  <DatePicker
    class="p-3"
    mode="single"
    bind:selected={dropdownDate}
    captionLayout="dropdown"
    startMonth={new Date(2020, 0)}
    endMonth={new Date(2030, 11)}
  />
</ComponentExample>

<h3>With Popover</h3>
<p>Compose with the <a href="#popover">Popover</a> component to create a dropdown date picker.</p>
<ComponentExample code={popoverCode}>
  <Popover.Root>
    <Popover.Trigger>
      {#snippet render({ props })}
        <Button {...props} variant="outline" icon={calendarIcon}>
          {popoverDate ? toLocale(popoverDate) : 'Pick a date'}
        </Button>
      {/snippet}
    </Popover.Trigger>
    <Popover.Portal>
      <Popover.Content class="p-3">
        <DatePicker mode="single" bind:selected={popoverDate} />
      </Popover.Content>
    </Popover.Portal>
  </Popover.Root>
</ComponentExample>

<h3>Date Range with Popover</h3>
<p>A date range picker in a popover with two months displayed.</p>
<ComponentExample code={rangePopoverCode}>
  <Popover.Root>
    <Popover.Trigger>
      {#snippet render({ props })}
        <Button {...props} variant="outline" icon={calendarIcon}>
          {formatRange(rangePopover)}
        </Button>
      {/snippet}
    </Popover.Trigger>
    <Popover.Portal>
      <Popover.Content class="p-3">
        <DatePicker
          mode="range"
          bind:selected={rangePopover}
          numberOfMonths={2}
        />
      </Popover.Content>
    </Popover.Portal>
  </Popover.Root>
</ComponentExample>

<h3>Date Range with Presets</h3>
<p>Combine the date picker with preset options for quick selection.</p>
<ComponentExample code={presetsCode}>
  <Popover.Root>
    <Popover.Trigger>
      {#snippet render({ props })}
        <Button {...props} variant="outline" icon={calendarIcon}>
          {formatRange(presetRange)}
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
                onclick={() => handlePresetClick(preset)}
              >
                {preset.label}
              </button>
            {/each}
          </div>
          <div class="p-3">
            <DatePicker
              mode="range"
              bind:selected={presetRange}
              month={presetMonth}
              onMonthChange={(m) => (presetMonth = m)}
              numberOfMonths={2}
            />
          </div>
        </div>
      </Popover.Content>
    </Popover.Portal>
  </Popover.Root>
</ComponentExample>

<h3>Disabled Dates with Usage Limits</h3>
<p>Use the <code>disabled</code> prop to make certain dates unselectable, and <code>footer</code> to display usage information.</p>
<ComponentExample code={disabledCode}>
  <DatePicker
    class="p-3"
    mode="multiple"
    bind:selected={disabledDates}
    max={5}
    disabled={unavailableDates}
    fixedWeeks
  >
    {#snippet footer()}
      <p class="w-full pt-2 text-xs text-kumo-subtle">
        {disabledDates?.length ?? 0}/5 days selected. Grayed dates are unavailable.
      </p>
    {/snippet}
  </DatePicker>
</ComponentExample>

<h2>Full Popover Example</h2>
<p>Here's a complete example showing how to compose DatePicker with Popover:</p>
<Snippet code={fullPopoverCode} lang="svelte" />

<h2>API Reference</h2>
<p>
  DatePicker is a self-contained calendar engine (no external day-picker dependency) with Kumo
  styling. Key props:
</p>
<PropsTable component="DatePicker" />

<h3>Differences from react-day-picker</h3>
<p>
  For consistency with other Kumo form components, DatePicker uses <code>onChange</code> instead
  of react-day-picker's <code>onSelect</code>. Full type inference is preserved — TypeScript
  will correctly narrow the callback signature based on the <code>mode</code> prop.
</p>
