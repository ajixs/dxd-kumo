<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import SelectBasic from './demos/select/Basic.svelte';
  import SelectSizes from './demos/select/Sizes.svelte';
  import SelectPlacement from './demos/select/Placement.svelte';
  import SelectAligned from './demos/select/Aligned.svelte';
  import SelectWithoutLabel from './demos/select/WithoutLabel.svelte';
  import SelectWithDescription from './demos/select/WithDescription.svelte';
  import SelectWithError from './demos/select/WithError.svelte';
  import SelectPlaceholder from './demos/select/Placeholder.svelte';
  import SelectLabelTooltip from './demos/select/LabelTooltip.svelte';
  import SelectCustomRendering from './demos/select/CustomRendering.svelte';
  import SelectLoading from './demos/select/Loading.svelte';
  import SelectMultipleSelection from './demos/select/MultipleSelection.svelte';
  import SelectMoreExample from './demos/select/MoreExample.svelte';
  import SelectDisabledOptions from './demos/select/DisabledOptions.svelte';
  import SelectDisabledItems from './demos/select/DisabledItems.svelte';
  import SelectGrouped from './demos/select/Grouped.svelte';
  import SelectGroupedWithDisabled from './demos/select/GroupedWithDisabled.svelte';
  import SelectLongList from './demos/select/LongList.svelte';
  import basicCode from './demos/select/Basic.svelte?raw';
  import sizesCode from './demos/select/Sizes.svelte?raw';
  import placementCode from './demos/select/Placement.svelte?raw';
  import alignedCode from './demos/select/Aligned.svelte?raw';
  import withoutLabelCode from './demos/select/WithoutLabel.svelte?raw';
  import descriptionCode from './demos/select/WithDescription.svelte?raw';
  import errorCode from './demos/select/WithError.svelte?raw';
  import placeholderCode from './demos/select/Placeholder.svelte?raw';
  import labelTooltipCode from './demos/select/LabelTooltip.svelte?raw';
  import customRenderingDocCode from './demos/select/CustomRendering.svelte?raw';
  import loadingCode from './demos/select/Loading.svelte?raw';
  import multipleCode from './demos/select/MultipleSelection.svelte?raw';
  import complexValueCodeSnippet from './demos/select/MoreExample.svelte?raw';
  import disabledOptionsCode from './demos/select/DisabledOptions.svelte?raw';
  import disabledItemsCode from './demos/select/DisabledItems.svelte?raw';
  import groupedCode from './demos/select/Grouped.svelte?raw';
  import groupedWithDisabledCode from './demos/select/GroupedWithDisabled.svelte?raw';
  import longListCode from './demos/select/LongList.svelte?raw';

  const barrelCode = `import { Select } from '@dxd/kumo';`;
  const granularCode = `import { Select } from '@dxd/kumo/components/select';`;

  const usageCode = `<script>
    import { Select } from '@dxd/kumo';
    let value = $state('apple');
  <\/script>

  <Select
    label="Favorite Fruit"
    value={value}
    onValueChange={(v) => (value = v ?? 'apple')}
    items={{ apple: 'Apple', banana: 'Banana', cherry: 'Cherry' }}
  />`;

  const placeholderDocCode = `<script>
  import { Select } from '@dxd/kumo';

  let user = $state(null);
<\/script>

<Select
  placeholder="Select a user..."
  value={user}
  renderValue={(user) => user.name} // Only called when user is not null
/>`;

  const multipleDocCode = `<script>
  import { Select } from '@dxd/kumo';

  let selectedColumns = $state(['name']);
<\/script>

<Select
  multiple
  placeholder="Select columns..."
  value={selectedColumns}
  renderValue={(columns) => columns.join(', ')}
  onValueChange={(v) => (selectedColumns = v)}
>
  <Select.Option value="name">Name</Select.Option>
  <Select.Option value="email">Email</Select.Option>
</Select>`;
</script>

<h1>Select</h1>
<p>Displays a list of options for the user to pick from—triggered by a button.</p>

<!-- Hero (upstream select.mdx renders SelectBasicDemo at the top, no heading) -->
<ComponentExample code={basicCode}>
  <SelectBasic />
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Basic</h3>
<p>
  A select with a visible label. When you provide the <code>label</code> prop, the select
  automatically renders inside a Field wrapper with the label displayed above it.
</p>
<ComponentExample code={basicCode}>
  <SelectBasic />
</ComponentExample>

<h3>Sizes</h3>
<p>Use the <code>size</code> prop to match Input sizing (xs, sm, base, lg).</p>
<ComponentExample code={sizesCode}>
  <SelectSizes />
</ComponentExample>

<h3>Placement</h3>
<p>
  The popup prefers <code>side="bottom"</code> and flips automatically when that side runs
  out of room. Use <code>side</code>, <code>align</code>, <code>sideOffset</code> and
  <code>alignOffset</code> to pin it explicitly — collision handling still applies.
</p>
<ComponentExample code={placementCode}>
  <SelectPlacement />
</ComponentExample>

<h3>Aligned to the selected option</h3>
<p>
  Set <code>alignItemWithTrigger</code> to overlay the popup on the trigger so the selected
  option sits directly on top of it, the way a native <code>select</code> behaves. Options
  before the selection render above the trigger and the rest below, so the popup can extend
  in both directions. Both selects below have <code>Mars</code> selected mid-list — open
  them to compare. This mode disables itself and falls back to normal anchored placement
  when there is not enough room.
</p>
<!-- Port note: bits-ui 2.20 has no alignItemWithTrigger, so both selects below
     use anchored placement and cannot actually be compared. The prose above is
     upstream verbatim, so it needs a visible correction underneath. -->
<p>
  <strong>Note for this port:</strong> <code>alignItemWithTrigger</code> is not available
  here. bits-ui always uses anchored placement, so both selects below behave identically
  and the comparison above does not apply. Everything else on this page works as described.
</p>
<ComponentExample code={alignedCode}>
  <SelectAligned />
</ComponentExample>

<h3>Without Visible Label</h3>
<p>
  When a visible label isn't needed (e.g., in compact UIs or when context is clear), use
  <code>aria-label</code> for accessibility.
</p>
<ComponentExample code={withoutLabelCode}>
  <SelectWithoutLabel />
</ComponentExample>

<h3>With Description</h3>
<p>Select integrates with the Field wrapper to show description text below the input.</p>
<ComponentExample code={descriptionCode}>
  <SelectWithDescription />
</ComponentExample>

<h3>With Error</h3>
<p>
  Pass the <code>error</code> prop to display a validation error. When an error is present,
  it replaces the description in the UI.
</p>
<ComponentExample code={errorCode}>
  <SelectWithError />
</ComponentExample>

<h3>Placeholder</h3>
<p>
  Use the <code>placeholder</code> prop to show text when no value is selected. When using
  <code>renderValue</code> to customize the display of selected values, the placeholder is
  shown instead of calling <code>renderValue</code> when the value is <code>null</code>.
</p>
<Snippet code={placeholderDocCode} lang="svelte" />
<ComponentExample code={placeholderCode}>
  <SelectPlaceholder />
</ComponentExample>

<h3>Label with Tooltip</h3>
<p>
  Add a tooltip icon next to the label for additional context using
  <code>labelTooltip</code>.
</p>
<ComponentExample code={labelTooltipCode}>
  <SelectLabelTooltip />
</ComponentExample>

<h3>Custom Rendering</h3>
<p>
  Use <code>renderValue</code> to customize how the selected value appears in the trigger
  button. This is useful when working with complex object data structures instead of simple
  string values.
</p>
<ComponentExample code={customRenderingDocCode}>
  <SelectCustomRendering />
</ComponentExample>
<p>
  The <code>renderValue</code> function is only called when a value is selected. Use
  <code>placeholder</code> to define what to show when no value is selected.
</p>
<p>
  Select compares value with items to find which one is selected. For object items, it will
  compare if the object is the same reference not by value by default. If you want to
  compare object items by value, you can use <code>isItemEqualToValue</code> prop.
</p>

<h3>Loading</h3>
<p>
  A select component with loading state. The loading state is passed to the component via
  the <code>loading</code> prop.
</p>
<ComponentExample code={loadingCode}>
  <SelectLoading />
</ComponentExample>

<h3>Multiple Selection</h3>
<p>
  Enable multiple selection with the <code>multiple</code> prop. The value becomes an array
  of selected items. Use <code>placeholder</code> for the empty state and
  <code>renderValue</code> to customize how selections are displayed.
</p>
<Snippet code={multipleDocCode} lang="svelte" />
<ComponentExample code={multipleCode}>
  <SelectMultipleSelection />
</ComponentExample>

<h3>More Example</h3>
<ComponentExample code={complexValueCodeSnippet}>
  <SelectMoreExample />
</ComponentExample>

<h3>Disabled Options</h3>
<p>
  Options can be disabled with the <code>disabled</code> prop. Disabled options are greyed
  out and cannot be selected.
</p>
<ComponentExample code={disabledOptionsCode}>
  <SelectDisabledOptions />
</ComponentExample>

<h3>Disabled Items (via items prop)</h3>
<p>
  The <code>items</code> object-map prop accepts descriptor objects with
  <code>disabled</code> alongside plain string values.
</p>
<ComponentExample code={disabledItemsCode}>
  <SelectDisabledItems />
</ComponentExample>

<h3>Grouped Options</h3>
<p>
  Use <code>Select.Group</code>, <code>Select.GroupLabel</code>, and
  <code>Select.Separator</code> to organize options under labeled headers with visual
  dividers.
</p>
<ComponentExample code={groupedCode}>
  <SelectGrouped />
</ComponentExample>

<h3>Groups with Disabled Options</h3>
<p>
  Combine groups, separators, and disabled options with info tooltips to clearly separate
  available and unavailable choices.
</p>
<ComponentExample code={groupedWithDisabledCode}>
  <SelectGroupedWithDisabled />
</ComponentExample>

<h3>Long List (Scrolling Test)</h3>
<p>
  A select component with many options to test popup scrolling behavior. The popup should
  scroll smoothly without bounce/overscroll issues.
</p>
<ComponentExample code={longListCode}>
  <SelectLongList />
</ComponentExample>

<h2>API Reference</h2>

<h3>Select</h3>
<p>Root component. Wraps all sub-components and manages state.</p>
<PropsTable component="Select" />

<h3>Select.Option</h3>
<PropsTable component="Select.Option" />

<h3>Select.Group</h3>
<p>
  Groups related options together with an accessible <code>role="group"</code>. Use with
  <code>Select.GroupLabel</code> to provide a visible heading.
</p>

<h3>Select.GroupLabel</h3>
<p>
  A visible heading for a <code>Select.Group</code>. Automatically associated with its
  parent group for accessibility.
</p>

<h3>Select.Separator</h3>
<p>A visual divider line between option groups. Renders with <code>role="separator"</code>.</p>
