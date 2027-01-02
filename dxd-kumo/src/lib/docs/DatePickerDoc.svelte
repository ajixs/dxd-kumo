<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import DatePickerSingle from './demos/date-picker/Single.svelte';
  import DatePickerMultiple from './demos/date-picker/Multiple.svelte';
  import DatePickerRange from './demos/date-picker/Range.svelte';
  import DatePickerRangeMinMax from './demos/date-picker/RangeMinMax.svelte';
  import DatePickerDropdown from './demos/date-picker/Dropdown.svelte';
  import DatePickerPopover from './demos/date-picker/Popover.svelte';
  import DatePickerRangePopover from './demos/date-picker/RangePopover.svelte';
  import DatePickerPresets from './demos/date-picker/Presets.svelte';
  import DatePickerDisabled from './demos/date-picker/Disabled.svelte';
  import singleCode from './demos/date-picker/Single.svelte?raw';
  import multipleCode from './demos/date-picker/Multiple.svelte?raw';
  import rangeCode from './demos/date-picker/Range.svelte?raw';
  import rangeMinMaxCode from './demos/date-picker/RangeMinMax.svelte?raw';
  import dropdownCode from './demos/date-picker/Dropdown.svelte?raw';
  import popoverCode from './demos/date-picker/Popover.svelte?raw';
  import rangePopoverCode from './demos/date-picker/RangePopover.svelte?raw';
  import presetsCode from './demos/date-picker/Presets.svelte?raw';
  import disabledCode from './demos/date-picker/Disabled.svelte?raw';

  const barrelCode = `import { DatePicker } from '@dxd/kumo';`;
  const granularCode = `import { DatePicker } from '@dxd/kumo/components/date-picker';`;

  const usageCode = `<script>
  import { DatePicker } from '@dxd/kumo';

  let date = $state(undefined);
<\/script>

<DatePicker mode="single" bind:selected={date} />`;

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
</script>


<h1>Date Picker</h1>
<p>A date selection calendar supporting single, multiple, and range selection modes.</p>

<ComponentExample code={singleCode}>
  <DatePickerSingle />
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
  <DatePickerSingle />
</ComponentExample>

<h3>Multiple Date Selection</h3>
<p>Select multiple individual dates. Use <code>max</code> to limit the number of selections.</p>
<ComponentExample code={multipleCode}>
  <DatePickerMultiple />
</ComponentExample>

<h3>Date Range Selection</h3>
<p>
  Select a continuous range of dates. Works well with <code>numberOfMonths={'{2}'}</code> for a
  side-by-side view. Multi-month views hide dates outside each month so dates are not duplicated
  between panels. Set <code>showOutsideDays</code> to display them.
</p>
<ComponentExample code={rangeCode}>
  <DatePickerRange />
</ComponentExample>

<h3>Range with Min/Max Constraints</h3>
<p>Constrain the range length using <code>min</code> and <code>max</code> props (in days/nights).</p>
<ComponentExample code={rangeMinMaxCode}>
  <DatePickerRangeMinMax />
</ComponentExample>

<h3>Month and Year Dropdowns</h3>
<p>
  Set <code>captionLayout="dropdown"</code> to jump straight to a month and year. Use
  <code>startMonth</code> and <code>endMonth</code> to bound the years.
</p>
<ComponentExample code={dropdownCode}>
  <DatePickerDropdown />
</ComponentExample>

<h3>With Popover</h3>
<p>Compose with the <a href="#popover">Popover</a> component to create a dropdown date picker.</p>
<ComponentExample code={popoverCode}>
  <DatePickerPopover />
</ComponentExample>

<h3>Date Range with Popover</h3>
<p>A date range picker in a popover with two months displayed.</p>
<ComponentExample code={rangePopoverCode}>
  <DatePickerRangePopover />
</ComponentExample>

<h3>Date Range with Presets</h3>
<p>Combine the date picker with preset options for quick selection.</p>
<ComponentExample code={presetsCode}>
  <DatePickerPresets />
</ComponentExample>

<h3>Disabled Dates with Usage Limits</h3>
<p>Use the <code>disabled</code> prop to make certain dates unselectable, and <code>footer</code> to display usage information.</p>
<ComponentExample code={disabledCode}>
  <DatePickerDisabled />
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
