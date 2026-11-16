<script>
  import { onMount } from 'svelte';
  import Select from '../custom/select-compound.js';
  import Text from '../custom/Text.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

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

  const basicCode = `<script>
  import { Select } from '@dxd/kumo';

  let value = $state('apple');
<\/script>

<Select
  label="Favorite Fruit"
  value={value}
  onValueChange={(v) => (value = v ?? 'apple')}
  items={{ apple: 'Apple', banana: 'Banana', cherry: 'Cherry' }}
/>`;

  const sizesCode = `<script>
  import { Select } from '@dxd/kumo';
<\/script>

<Select aria-label="Select size xs" size="xs" placeholder="Choose..." items={{ a: 'Option A', b: 'Option B' }} />
<Select aria-label="Select size sm" size="sm" placeholder="Choose..." items={{ a: 'Option A', b: 'Option B' }} />
<Select aria-label="Select size base" size="base" placeholder="Choose..." items={{ a: 'Option A', b: 'Option B' }} />
<Select aria-label="Select size lg" size="lg" placeholder="Choose..." items={{ a: 'Option A', b: 'Option B' }} />`;

  const placementCode = `<script>
  import { Select } from '@dxd/kumo';

  const planets = {
    mercury: 'Mercury',
    venus: 'Venus',
    earth: 'Earth',
    mars: 'Mars',
    jupiter: 'Jupiter',
    saturn: 'Saturn',
    uranus: 'Uranus',
  };
<\/script>

<Select label="side=bottom (default)" defaultValue="earth" items={planets} />
<Select label="side=top" side="top" defaultValue="earth" items={planets} />
<Select label="align=end" align="end" defaultValue="earth" items={planets} />
<Select label="sideOffset=12" sideOffset={12} defaultValue="earth" items={planets} />`;

  const alignedCode = `<script>
  import { Select } from '@dxd/kumo';

  const planets = {
    mercury: 'Mercury',
    venus: 'Venus',
    earth: 'Earth',
    mars: 'Mars',
    jupiter: 'Jupiter',
    saturn: 'Saturn',
    uranus: 'Uranus',
  };
<\/script>

<Select
  label="Aligned to selection"
  description="Selected option lands on the trigger"
  defaultValue="mars"
  items={planets}
/>`;

  const withoutLabelCode = `<script>
  import { Select } from '@dxd/kumo';

  let value = $state('apple');
<\/script>

<Select
  aria-label="Select a fruit"
  value={value}
  onValueChange={(v) => (value = v ?? 'apple')}
  items={{ apple: 'Apple', banana: 'Banana', cherry: 'Cherry' }}
/>`;

  const descriptionCode = `<script>
  import { Select } from '@dxd/kumo';

  let value = $state(null);
<\/script>

<Select
  label="Issue Type"
  description="Choose the category that best describes your issue"
  value={value}
  onValueChange={(v) => (value = v)}
  items={{ bug: 'Bug', documentation: 'Documentation', feature: 'Feature' }}
/>`;

  const errorCode = `<script>
  import { Select } from '@dxd/kumo';
<\/script>

<Select
  label="Issue Type"
  error="Please select an issue type"
  value={null}
  items={{ bug: 'Bug', documentation: 'Documentation', feature: 'Feature' }}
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

  const placeholderCode = `<script>
  import { Select } from '@dxd/kumo';

  let value = $state(null);
<\/script>

<Select
  label="Category"
  placeholder="Choose a category..."
  value={value}
  onValueChange={(v) => (value = v)}
  items={{ bug: 'Bug', documentation: 'Documentation', feature: 'Feature' }}
/>`;

  const labelTooltipCode = `<script>
  import { Select } from '@dxd/kumo';

  let value = $state(null);
<\/script>

<Select
  label="Priority"
  labelTooltip="Higher priority issues are addressed first"
  placeholder="Select priority"
  value={value}
  onValueChange={(v) => (value = v)}
  items={{ low: 'Low', medium: 'Medium', high: 'High', critical: 'Critical' }}
/>`;

  const customRenderingDocCode = `<script>
  import { Select } from '@dxd/kumo';

  const languages = [
    { value: 'en', label: 'English', emoji: '🇬🇧' },
    { value: 'fr', label: 'French', emoji: '🇫🇷' },
    { value: 'de', label: 'German', emoji: '🇩🇪' },
  ];

  let value = $state(languages[0]);

  function setValue(next) {
    value = next;
  }
<\/script>

<Select
  class="w-full max-w-[200px]"
  placeholder="Select a language..."
  renderValue={(v) => \`\${v.emoji} \${v.label}\`}
  value={value}
  onValueChange={(v) => setValue(v)}
  // Provides custom comparison logic
  isItemEqualToValue={(item, value) => item.value === value.value}
>
  {#each languages as language (language.value)}
    <Select.Option value={language}>
      {language.emoji} {language.label}
    </Select.Option>
  {/each}
</Select>`;

  const loadingCode = `<script>
  import { Select } from '@dxd/kumo';
<\/script>

<Select aria-label="Loading select" loading />`;

  const loadingDataCode = `<script>
  import { Select } from '@dxd/kumo';

  const items = ['Visal', 'John', 'Alice', 'Michael', 'Sok'];

  let loading = $state(false);
  let value = $state(null);
<\/script>

<Select
  label="Assignee"
  loading={loading}
  value={value}
  onValueChange={(v) => (value = v)}
  placeholder="Select assignee"
  items={items}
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

  const multipleCode = `<script>
  import { Select } from '@dxd/kumo';

  let value = $state(['Name', 'Location', 'Size']);
<\/script>

<Select
  label="Visible Columns"
  multiple
  renderValue={(value) => {
    if (value.length > 3) {
      return value.slice(0, 2).join(', ') + \` and \${value.length - 2} more\`;
    }
    return value.join(', ');
  }}
  value={value}
  onValueChange={(v) => (value = v)}
>
  <Select.Option value="Name">Name</Select.Option>
  <Select.Option value="Location">Location</Select.Option>
  <Select.Option value="Size">Size</Select.Option>
  <Select.Option value="Read">Read</Select.Option>
  <Select.Option value="Write">Write</Select.Option>
  <Select.Option value="CreatedAt">Created At</Select.Option>
</Select>`;

  const complexValueCodeSnippet = `<script>
  import { Select } from '@dxd/kumo';

  const authors = [
    { id: 1, name: 'John Doe', title: 'Programmer' },
    { id: 2, name: 'Alice Smith', title: 'Software Engineer' },
    { id: 3, name: 'Michael Chan', title: 'UI/UX Designer' },
  ];

  let value = $state(null);
<\/script>

<Select
  label="Author"
  description="Select the primary author for this document"
  placeholder="Select an author"
  class="w-full max-w-[200px]"
  onValueChange={(v) => (value = v)}
  value={value}
  isItemEqualToValue={(item, value) => item?.id === value?.id}
  renderValue={(author) => author.name}
>
  {#each authors as author (author.id)}
    <Select.Option value={author}>
      {author.name} — {author.title}
    </Select.Option>
  {/each}
</Select>`;

  const disabledOptionsCode = `<script>
  import { Select } from '@dxd/kumo';

  const regions = [
    { value: 'us-east', label: 'US East' },
    { value: 'us-west', label: 'US West' },
    { value: 'eu-west', label: 'EU West', disabled: true },
    { value: 'ap-south', label: 'AP South', disabled: true },
  ];

  let value = $state(null);
<\/script>

<Select
  label="Deployment Region"
  placeholder="Choose a region..."
  value={value}
  onValueChange={(v) => (value = v)}
  isItemEqualToValue={(item, val) => item.value === val.value}
>
  {#each regions as region (region.value)}
    <Select.Option value={region} disabled={region.disabled}>
      {region.label}
    </Select.Option>
  {/each}
</Select>`;

  const disabledItemsCode = `<script>
  import { Select } from '@dxd/kumo';

  let value = $state('free');
<\/script>

<Select
  label="Plan"
  value={value}
  onValueChange={(v) => (value = v)}
  items={{
    free: 'Free',
    pro: 'Pro',
    business: { label: 'Business', disabled: true },
    enterprise: { label: 'Enterprise', disabled: true },
  }}
/>`;

  const groupedCode = `<script>
  import { Select } from '@dxd/kumo';

  const foods = {
    fruits: [
      { value: 'apple', label: 'Apple' },
      { value: 'banana', label: 'Banana' },
      { value: 'cherry', label: 'Cherry' },
    ],
    vegetables: [
      { value: 'carrot', label: 'Carrot' },
      { value: 'broccoli', label: 'Broccoli' },
      { value: 'spinach', label: 'Spinach' },
    ],
  };

  let value = $state(null);
<\/script>

<Select
  label="Food"
  placeholder="Pick a food..."
  value={value}
  onValueChange={(v) => (value = v)}
  isItemEqualToValue={(item, val) => item.value === val.value}
>
  <Select.Group>
    <Select.GroupLabel>Fruits</Select.GroupLabel>
    {#each foods.fruits as food (food.value)}
      <Select.Option value={food}>{food.label}</Select.Option>
    {/each}
  </Select.Group>
  <Select.Separator />
  <Select.Group>
    <Select.GroupLabel>Vegetables</Select.GroupLabel>
    {#each foods.vegetables as food (food.value)}
      <Select.Option value={food}>{food.label}</Select.Option>
    {/each}
  </Select.Group>
</Select>`;

  const groupedWithDisabledCode = `<script>
  import { Select } from '@dxd/kumo';

  const serverRegions = {
    available: [
      { value: 'us-east-1', label: 'US East (N. Virginia)' },
      { value: 'us-west-2', label: 'US West (Oregon)' },
      { value: 'eu-west-1', label: 'EU West (Ireland)' },
    ],
    unavailable: [
      { value: 'ap-south-1', label: 'AP South (Mumbai)' },
      { value: 'sa-east-1', label: 'SA East (São Paulo)' },
    ],
  };

  let value = $state(null);
<\/script>

<Select
  label="Server Region"
  placeholder="Select a region..."
  value={value}
  onValueChange={(v) => (value = v)}
  isItemEqualToValue={(item, val) => item.value === val.value}
>
  <Select.Group>
    <Select.GroupLabel>Available</Select.GroupLabel>
    {#each serverRegions.available as region (region.value)}
      <Select.Option value={region}>{region.label}</Select.Option>
    {/each}
  </Select.Group>
  <Select.Separator />
  <Select.Group>
    <Select.GroupLabel>Unavailable</Select.GroupLabel>
    {#each serverRegions.unavailable as region (region.value)}
      <Select.Option value={region} disabled>{region.label}</Select.Option>
    {/each}
  </Select.Group>
</Select>`;

  const longListCode = `<script>
  import { Select } from '@dxd/kumo';

  const longListItems = Array.from({ length: 50 }, (_, i) => ({
    value: \`item-\${i + 1}\`,
    label: \`Option \${i + 1}\`,
  }));

  let value = $state(null);
<\/script>

<Select
  label="Long List Select"
  description="Tests scrolling behavior with many options"
  placeholder="Choose an option..."
  value={value}
  onValueChange={(v) => (value = v)}
  isItemEqualToValue={(item, val) => item.value === val.value}
>
  {#each longListItems as item (item.value)}
    <Select.Option value={item}>{item.label}</Select.Option>
  {/each}
</Select>`;

  // ---- shared demo data ----

  const planets = {
    mercury: 'Mercury',
    venus: 'Venus',
    earth: 'Earth',
    mars: 'Mars',
    jupiter: 'Jupiter',
    saturn: 'Saturn',
    uranus: 'Uranus',
  };

  const selectLanguages = [
    { value: 'en', label: 'English', emoji: '🇬🇧' },
    { value: 'fr', label: 'French', emoji: '🇫🇷' },
    { value: 'de', label: 'German', emoji: '🇩🇪' },
    { value: 'es', label: 'Spanish', emoji: '🇪🇸' },
    { value: 'it', label: 'Italian', emoji: '🇮🇹' },
    { value: 'pt', label: 'Portuguese', emoji: '🇵🇹' },
  ];

  const authors = [
    { id: 1, name: 'John Doe', title: 'Programmer' },
    { id: 2, name: 'Alice Smith', title: 'Software Engineer' },
    { id: 3, name: 'Michael Chan', title: 'UI/UX Designer' },
    { id: 4, name: 'Sok Dara', title: 'DevOps Engineer' },
    { id: 5, name: 'Emily Johnson', title: 'Product Manager' },
    { id: 6, name: 'Visal In', title: 'System Engineer' },
    { id: 7, name: 'Laura Kim', title: 'Technical Writer' },
  ];

  const regions = [
    { value: 'us-east', label: 'US East' },
    { value: 'us-west', label: 'US West' },
    { value: 'eu-west', label: 'EU West', disabled: true },
    { value: 'ap-south', label: 'AP South', disabled: true },
  ];

  const foods = {
    fruits: [
      { value: 'apple', label: 'Apple' },
      { value: 'banana', label: 'Banana' },
      { value: 'cherry', label: 'Cherry' },
    ],
    vegetables: [
      { value: 'carrot', label: 'Carrot' },
      { value: 'broccoli', label: 'Broccoli' },
      { value: 'spinach', label: 'Spinach' },
    ],
  };

  const serverRegions = {
    available: [
      { value: 'us-east-1', label: 'US East (N. Virginia)' },
      { value: 'us-west-2', label: 'US West (Oregon)' },
      { value: 'eu-west-1', label: 'EU West (Ireland)' },
    ],
    unavailable: [
      { value: 'ap-south-1', label: 'AP South (Mumbai)' },
      { value: 'sa-east-1', label: 'SA East (São Paulo)' },
    ],
  };

  const longListItems = Array.from({ length: 50 }, (_, i) => ({
    value: `item-${i + 1}`,
    label: `Option ${i + 1}`,
  }));

  // ---- per-demo state (upstream demos are independent components) ----

  let basicValue = $state('apple');
  let withoutLabelValue = $state('apple');
  let descriptionValue = $state(null);
  let placeholderValue = $state(null);
  let tooltipValue = $state(null);
  let customRenderingValue = $state(selectLanguages[0]);
  let multipleValue = $state(['Name', 'Location', 'Size']);
  let complexValue = $state(null);
  let disabledOptionsValue = $state(null);
  let disabledItemsValue = $state('free');
  let groupedValue = $state(null);
  let groupedWithDisabledValue = $state(null);
  let longListValue = $state(null);

  // Loading From Server (simulated 2s delay) — SelectLoadingDataDemo parity.
  let loadingData = $state(true);
  let loadingDataItems = $state(undefined);
  let loadingDataValue = $state(null);
  onMount(() => {
    const timer = setTimeout(() => {
      loadingData = false;
      loadingDataItems = ['Visal', 'John', 'Alice', 'Michael', 'Sok'];
    }, 2000);
    return () => clearTimeout(timer);
  });
</script>

<h1>Select</h1>
<p>Displays a list of options for the user to pick from—triggered by a button.</p>

<!-- Hero (upstream select.mdx renders SelectBasicDemo at the top, no heading) -->
<ComponentExample code={basicCode}>
  <div class="select-demo">
    <Select
      label="Favorite Fruit"
      class="w-full max-w-[200px]"
      value={basicValue}
      onValueChange={(v) => (basicValue = v ?? 'apple')}
      items={{ apple: 'Apple', banana: 'Banana', cherry: 'Cherry' }}
    />
  </div>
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
  <div class="select-demo">
    <Select
      label="Favorite Fruit"
      class="w-full max-w-[200px]"
      value={basicValue}
      onValueChange={(v) => (basicValue = v ?? 'apple')}
      items={{ apple: 'Apple', banana: 'Banana', cherry: 'Cherry' }}
    />
  </div>
</ComponentExample>

<h3>Sizes</h3>
<p>Use the <code>size</code> prop to match Input sizing (xs, sm, base, lg).</p>
<ComponentExample code={sizesCode}>
  <div class="select-demo">
    <div class="flex items-center gap-3">
      <span class="w-10 text-sm text-kumo-subtle">xs</span>
      <Select
        aria-label="Select size xs"
        size="xs"
        class="w-full max-w-[200px]"
        placeholder="Choose..."
        items={{ a: 'Option A', b: 'Option B' }}
      />
    </div>
    <div class="flex items-center gap-3">
      <span class="w-10 text-sm text-kumo-subtle">sm</span>
      <Select
        aria-label="Select size sm"
        size="sm"
        class="w-full max-w-[200px]"
        placeholder="Choose..."
        items={{ a: 'Option A', b: 'Option B' }}
      />
    </div>
    <div class="flex items-center gap-3">
      <span class="w-10 text-sm text-kumo-subtle">base</span>
      <Select
        aria-label="Select size base"
        size="base"
        class="w-full max-w-[200px]"
        placeholder="Choose..."
        items={{ a: 'Option A', b: 'Option B' }}
      />
    </div>
    <div class="flex items-center gap-3">
      <span class="w-10 text-sm text-kumo-subtle">lg</span>
      <Select
        aria-label="Select size lg"
        size="lg"
        class="w-full max-w-[200px]"
        placeholder="Choose..."
        items={{ a: 'Option A', b: 'Option B' }}
      />
    </div>
  </div>
</ComponentExample>

<h3>Placement</h3>
<p>
  The popup prefers <code>side="bottom"</code> and flips automatically when that side runs
  out of room. Use <code>side</code>, <code>align</code>, <code>sideOffset</code> and
  <code>alignOffset</code> to pin it explicitly — collision handling still applies.
</p>
<ComponentExample code={placementCode}>
  <div class="select-demo select-demo-2col">
    <Select label="side=bottom (default)" class="w-full max-w-[200px]" defaultValue="earth" items={planets} />
    <Select label="side=top" side="top" class="w-full max-w-[200px]" defaultValue="earth" items={planets} />
    <Select label="align=end" align="end" class="w-full max-w-[200px]" defaultValue="earth" items={planets} />
    <Select label="sideOffset=12" sideOffset={12} class="w-full max-w-[200px]" defaultValue="earth" items={planets} />
  </div>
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
  <div class="select-demo select-demo-flex">
    <Select
      label="Anchored (default)"
      description="Opens below the trigger"
      class="w-full max-w-[200px]"
      defaultValue="mars"
      items={planets}
    />
    <Select
      label="Aligned to selection"
      description="Selected option lands on the trigger"
      class="w-full max-w-[200px]"
      defaultValue="mars"
      items={planets}
    />
  </div>
</ComponentExample>

<h3>Without Visible Label</h3>
<p>
  When a visible label isn't needed (e.g., in compact UIs or when context is clear), use
  <code>aria-label</code> for accessibility.
</p>
<ComponentExample code={withoutLabelCode}>
  <div class="select-demo">
    <Select
      aria-label="Select a fruit"
      class="w-full max-w-[200px]"
      value={withoutLabelValue}
      onValueChange={(v) => (withoutLabelValue = v ?? 'apple')}
      items={{ apple: 'Apple', banana: 'Banana', cherry: 'Cherry' }}
    />
  </div>
</ComponentExample>

<h3>With Description</h3>
<p>Select integrates with the Field wrapper to show description text below the input.</p>
<ComponentExample code={descriptionCode}>
  <div class="select-demo">
    <Select
      label="Issue Type"
      description="Choose the category that best describes your issue"
      class="w-full max-w-[280px]"
      value={descriptionValue}
      onValueChange={(v) => (descriptionValue = v)}
      items={{ bug: 'Bug', documentation: 'Documentation', feature: 'Feature' }}
    />
  </div>
</ComponentExample>

<h3>With Error</h3>
<p>
  Pass the <code>error</code> prop to display a validation error. When an error is present,
  it replaces the description in the UI.
</p>
<ComponentExample code={errorCode}>
  <div class="select-demo">
    <Select
      label="Issue Type"
      error="Please select an issue type"
      class="w-full max-w-[280px]"
      value={null}
      items={{ bug: 'Bug', documentation: 'Documentation', feature: 'Feature' }}
    />
  </div>
</ComponentExample>

<h3>Placeholder</h3>
<p>
  Use the <code>placeholder</code> prop to show text when no value is selected. When using
  <code>renderValue</code> to customize the display of selected values, the placeholder is
  shown instead of calling <code>renderValue</code> when the value is <code>null</code>.
</p>
<Snippet code={placeholderDocCode} lang="svelte" />
<ComponentExample code={placeholderCode}>
  <div class="select-demo">
    <Select
      label="Category"
      placeholder="Choose a category..."
      class="w-full max-w-[200px]"
      value={placeholderValue}
      onValueChange={(v) => (placeholderValue = v)}
      items={{ bug: 'Bug', documentation: 'Documentation', feature: 'Feature' }}
    />
  </div>
</ComponentExample>

<h3>Label with Tooltip</h3>
<p>
  Add a tooltip icon next to the label for additional context using
  <code>labelTooltip</code>.
</p>
<ComponentExample code={labelTooltipCode}>
  <div class="select-demo">
    <Select
      label="Priority"
      labelTooltip="Higher priority issues are addressed first"
      placeholder="Select priority"
      class="w-full max-w-[200px]"
      value={tooltipValue}
      onValueChange={(v) => (tooltipValue = v)}
      items={{ low: 'Low', medium: 'Medium', high: 'High', critical: 'Critical' }}
    />
  </div>
</ComponentExample>

<h3>Custom Rendering</h3>
<p>
  Use <code>renderValue</code> to customize how the selected value appears in the trigger
  button. This is useful when working with complex object data structures instead of simple
  string values.
</p>
<ComponentExample code={customRenderingDocCode}>
  <div class="select-demo">
    <Select
      label="Language"
      class="w-full max-w-[200px]"
      renderValue={(v) => `${v.emoji} ${v.label}`}
      value={customRenderingValue}
      onValueChange={(v) => (customRenderingValue = v)}
    >
      {#each selectLanguages as language (language.value)}
        <Select.Option value={language}>
          {language.emoji} {language.label}
        </Select.Option>
      {/each}
    </Select>
  </div>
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
  <div class="select-demo">
    <p class="text-kumo-default">Loading State</p>
    <Select aria-label="Loading select" class="w-full max-w-[200px]" loading />
    <p class="text-kumo-default">Loading From Server (simulated 2s delay)</p>
    <Select
      label="Assignee"
      class="w-full max-w-[200px]"
      loading={loadingData}
      value={loadingDataValue}
      onValueChange={(v) => (loadingDataValue = v)}
      placeholder="Select assignee"
      items={loadingDataItems}
    />
  </div>
</ComponentExample>

<h3>Multiple Selection</h3>
<p>
  Enable multiple selection with the <code>multiple</code> prop. The value becomes an array
  of selected items. Use <code>placeholder</code> for the empty state and
  <code>renderValue</code> to customize how selections are displayed.
</p>
<Snippet code={multipleDocCode} lang="svelte" />
<ComponentExample code={multipleCode}>
  <div class="select-demo">
    <Select
      label="Visible Columns"
      class="w-full max-w-[250px]"
      multiple
      renderValue={(value) => {
        if (value.length > 3) {
          return value.slice(0, 2).join(', ') + ` and ${value.length - 2} more`;
        }
        return value.join(', ');
      }}
      value={multipleValue}
      onValueChange={(v) => (multipleValue = v)}
    >
      <Select.Option value="Name">Name</Select.Option>
      <Select.Option value="Location">Location</Select.Option>
      <Select.Option value="Size">Size</Select.Option>
      <Select.Option value="Read">Read</Select.Option>
      <Select.Option value="Write">Write</Select.Option>
      <Select.Option value="CreatedAt">Created At</Select.Option>
    </Select>
  </div>
</ComponentExample>

<h3>More Example</h3>
<ComponentExample code={complexValueCodeSnippet}>
  <div class="select-demo">
    <Select
      label="Author"
      description="Select the primary author for this document"
      placeholder="Select an author"
      class="w-full max-w-[200px]"
      onValueChange={(v) => (complexValue = v)}
      value={complexValue}
      isItemEqualToValue={(item, value) => item?.id === value?.id}
      renderValue={(author) => author.name}
    >
      {#each authors as author (author.id)}
        <Select.Option value={author}>
          <div class="flex w-[300px] items-center justify-between gap-2">
            <Text>{author.name}</Text>
            <Text variant="secondary">{author.title}</Text>
          </div>
        </Select.Option>
      {/each}
    </Select>
  </div>
</ComponentExample>

<h3>Disabled Options</h3>
<p>
  Options can be disabled with the <code>disabled</code> prop. Disabled options are greyed
  out and cannot be selected.
</p>
<ComponentExample code={disabledOptionsCode}>
  <div class="select-demo">
    <Select
      label="Deployment Region"
      placeholder="Choose a region..."
      class="w-full max-w-[250px]"
      value={disabledOptionsValue}
      onValueChange={(v) => (disabledOptionsValue = v)}
      isItemEqualToValue={(item, val) => item.value === val.value}
    >
      {#each regions as region (region.value)}
        <Select.Option value={region} disabled={region.disabled}>
          {region.label}
        </Select.Option>
      {/each}
    </Select>
  </div>
</ComponentExample>

<h3>Disabled Items (via items prop)</h3>
<p>
  The <code>items</code> object-map prop accepts descriptor objects with
  <code>disabled</code> alongside plain string values.
</p>
<ComponentExample code={disabledItemsCode}>
  <div class="select-demo">
    <Select
      label="Plan"
      class="w-full max-w-[200px]"
      value={disabledItemsValue}
      onValueChange={(v) => (disabledItemsValue = v)}
      items={{
        free: 'Free',
        pro: 'Pro',
        business: { label: 'Business', disabled: true },
        enterprise: { label: 'Enterprise', disabled: true },
      }}
    />
  </div>
</ComponentExample>

<h3>Grouped Options</h3>
<p>
  Use <code>Select.Group</code>, <code>Select.GroupLabel</code>, and
  <code>Select.Separator</code> to organize options under labeled headers with visual
  dividers.
</p>
<ComponentExample code={groupedCode}>
  <div class="select-demo">
    <Select
      label="Food"
      placeholder="Pick a food..."
      class="w-full max-w-[220px]"
      value={groupedValue}
      onValueChange={(v) => (groupedValue = v)}
      isItemEqualToValue={(item, val) => item.value === val.value}
    >
      <Select.Group>
        <Select.GroupLabel>Fruits</Select.GroupLabel>
        {#each foods.fruits as food (food.value)}
          <Select.Option value={food}>{food.label}</Select.Option>
        {/each}
      </Select.Group>
      <Select.Separator />
      <Select.Group>
        <Select.GroupLabel>Vegetables</Select.GroupLabel>
        {#each foods.vegetables as food (food.value)}
          <Select.Option value={food}>{food.label}</Select.Option>
        {/each}
      </Select.Group>
    </Select>
  </div>
</ComponentExample>

<h3>Groups with Disabled Options</h3>
<p>
  Combine groups, separators, and disabled options with info tooltips to clearly separate
  available and unavailable choices.
</p>
<ComponentExample code={groupedWithDisabledCode}>
  <div class="select-demo">
    <Select
      label="Server Region"
      placeholder="Select a region..."
      class="w-full max-w-[260px]"
      value={groupedWithDisabledValue}
      onValueChange={(v) => (groupedWithDisabledValue = v)}
      isItemEqualToValue={(item, val) => item.value === val.value}
    >
      <Select.Group>
        <Select.GroupLabel>Available</Select.GroupLabel>
        {#each serverRegions.available as region (region.value)}
          <Select.Option value={region}>{region.label}</Select.Option>
        {/each}
      </Select.Group>
      <Select.Separator />
      <Select.Group>
        <Select.GroupLabel>Unavailable</Select.GroupLabel>
        {#each serverRegions.unavailable as region (region.value)}
          <Select.Option value={region} disabled>{region.label}</Select.Option>
        {/each}
      </Select.Group>
    </Select>
  </div>
</ComponentExample>

<h3>Long List (Scrolling Test)</h3>
<p>
  A select component with many options to test popup scrolling behavior. The popup should
  scroll smoothly without bounce/overscroll issues.
</p>
<ComponentExample code={longListCode}>
  <div class="select-demo">
    <Select
      label="Long List Select"
      description="Tests scrolling behavior with many options"
      placeholder="Choose an option..."
      class="w-full max-w-[220px]"
      value={longListValue}
      onValueChange={(v) => (longListValue = v)}
      isItemEqualToValue={(item, val) => item.value === val.value}
    >
      {#each longListItems as item (item.value)}
        <Select.Option value={item}>{item.label}</Select.Option>
      {/each}
    </Select>
  </div>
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

<style>
  .select-demo {
    /* Demo wrapper: Vertical and 2-column grids for side-by-side select examples. */
    display: grid;
    /* minmax(0, 1fr) instead of the implicit `auto` track: an auto track sizes to
       the widest child (a Select demo sets a fixed width), which overflowed the
       preview on phone-width viewports. */
    grid-template-columns: minmax(0, 1fr);
    gap: 1.25rem;
  }

  .select-demo-2col {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  /* A Select trigger needs ~200px; two columns inside a phone-width preview
     (137px each) overflow the page, so stack them. */
  @media (max-width: 640px) {
    .select-demo-2col {
      grid-template-columns: 1fr;
    }
  }

  .select-demo-flex {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 2rem;
  }
</style>
