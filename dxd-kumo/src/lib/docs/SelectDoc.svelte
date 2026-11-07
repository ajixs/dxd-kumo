<script>
  import Select from '../custom/select-compound.js';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const basicCode = `<Select label="Issue type" items={{ bug: 'Bug', feature: 'Feature request', question: 'Question' }} placeholder="Select an issue type" />`;
  const barrelCode = `import { Select } from '@dxd/kumo';`;
  const granularCode = `import { Select } from '@dxd/kumo/components/select';`;
  const sizesCode = `<Select size="xs" label="Extra small" items={{ a: 'Alpha' }} defaultValue="a" />
<Select size="sm" label="Small" items={{ a: 'Alpha' }} defaultValue="a" />
<Select size="base" label="Base" items={{ a: 'Alpha' }} defaultValue="a" />
<Select size="lg" label="Large" items={{ a: 'Alpha' }} defaultValue="a" />`;
  const groupedCode = `<Select label="Fruit" items={{ a: 'Apple', b: 'Banana' }} defaultValue="a">
  <Select.Group>
    <Select.GroupLabel>Citrus</Select.GroupLabel>
    <Select.Option value="orange">Orange</Select.Option>
    <Select.Option value="lime">Lime</Select.Option>
  </Select.Group>
  <Select.Separator />
  <Select.Option value="cherry">Cherry</Select.Option>
</Select>`;
  const loadingCode = `<Select label="Region" loading items={{}} />`;
  const errorCode = `<Select label="Issue type" error="Please select an issue type" items={{ bug: 'Bug' }} />`;
  const descriptionCode = `<Select label="Issue type" description="We use this to route your report." items={{ bug: 'Bug' }} />`;
  const disabledCode = `<Select label="Region" disabled items={{}} />`;
  const disabledOptionsCode = `<Select
  label="Plan"
  items={[
    { label: 'Free', value: 'free' },
    { label: 'Pro', value: 'pro', disabled: true },
    { label: 'Enterprise', value: 'enterprise' },
  ]}
/>`;
  const multipleCode = `<Select
  label="Visible Columns"
  multiple
  renderValue={(selected) => selected.length > 3
    ? selected.slice(0, 2).join(', ') + \` and \${selected.length - 2} more\`
    : selected.join(', ')}
  value={value}
  onValueChange={(v) => setValue(v)}
>
  <Select.Option value="Name">Name</Select.Option>
  <Select.Option value="Location">Location</Select.Option>
  <Select.Option value="Size">Size</Select.Option>
  <Select.Option value="Read">Read</Select.Option>
  <Select.Option value="Write">Write</Select.Option>
  <Select.Option value="CreatedAt">Created At</Select.Option>
</Select>`;
  const multipleOverflowCode = `<Select label="Compliance Frameworks" multiple value={value} onValueChange={setValue}>
  <Select.Option value="eu">European Union Privacy Regulation</Select.Option>
  <Select.Option value="ca">California Consumer Protection Act</Select.Option>
  <Select.Option value="hipaa">Health Insurance Portability Act</Select.Option>
  <Select.Option value="pci">Payment Card Industry Standard</Select.Option>
</Select>`;
  const multipleIndicatorCode = `<Select label="Issue Types" multiple value={value} renderValue={(selected) => <span>Issue Types <Badge>{selected.length}</Badge></span>}>
  <Select.Option value="bug">Bug</Select.Option>
  <Select.Option value="feature">Feature Request</Select.Option>
  <Select.Option value="docs">Documentation</Select.Option>
  <Select.Option value="performance">Performance Issue</Select.Option>
  <Select.Option value="security">Security Vulnerability</Select.Option>
</Select>`;
  const controlledCode = `<Select
  label="Region"
  items={{ us: 'United States', eu: 'Europe' }}
  value={value}
  onValueChange={(v) => setValue(v)}
/>`;
  const objectCode = `<Select
  label="Author"
  value={author}
  isItemEqualToValue={(item, value) => item.id === value.id}
  renderValue={(author) => author.name}
  onValueChange={(author) => setAuthor(author)}
>
  <Select.Option value={{ id: 1, name: 'Ada', title: 'Programmer' }}>Ada</Select.Option>
  <Select.Option value={{ id: 2, name: 'Grace', title: 'Engineer' }}>Grace</Select.Option>
</Select>`;
  const apiCode = `import { Select } from '@dxd/kumo';

<Select
  items={{ bug: 'Bug', feature: 'Feature request' }}
  value={value}
  onValueChange={(value) => console.log(value)}
  placeholder="Select an issue type"
  size="base"
  multiple={false}
  disabled={false}
  loading={false}
/>`;

  let controlledValue = $state('us');
  const visibleColumns = ['Name', 'Location', 'Size', 'Read', 'Write', 'Created At'];
  let visibleColumnValue = $state(['Name', 'Location', 'Size', 'Read']);
  let complianceValue = $state(['eu', 'ca']);
  let issueTypeValue = $state(['bug', 'feature']);
  const authors = [
    { id: 1, name: 'John Doe', title: 'Programmer' },
    { id: 2, name: 'Alice Smith', title: 'Software Engineer' },
    { id: 3, name: 'Michael Chan', title: 'UI/UX Designer' },
  ];
  let authorValue = $state(authors[0]);
</script>

<h2>Import</h2>
<Snippet code={barrelCode} lang="js" />
<Snippet code={granularCode} lang="js" />

<h2>Basic</h2>
<ComponentExample code={basicCode}>
  <div class="select-demo">
    <Select
      label="Issue type"
      class="w-[200px]"
      items={{ bug: 'Bug', feature: 'Feature request', question: 'Question' }}
      placeholder="Select an issue type"
    />
  </div>
</ComponentExample>

<h3>Sizes</h3>
<ComponentExample code={sizesCode}>
  <div class="select-demo">
    <Select size="xs" label="Extra small" class="w-[200px]" items={{ a: 'Alpha' }} defaultValue="a" />
    <Select size="sm" label="Small" class="w-[200px]" items={{ a: 'Alpha' }} defaultValue="a" />
    <Select size="base" label="Base" class="w-[200px]" items={{ a: 'Alpha' }} defaultValue="a" />
    <Select size="lg" label="Large" class="w-[200px]" items={{ a: 'Alpha' }} defaultValue="a" />
  </div>
</ComponentExample>

<h3>Grouped</h3>
<ComponentExample code={groupedCode}>
  <div class="select-demo">
    <Select label="Fruit" class="w-[200px]" items={{ a: 'Apple', b: 'Banana' }} defaultValue="a">
      <Select.Group>
        <Select.GroupLabel>Citrus</Select.GroupLabel>
        <Select.Option value="orange">Orange</Select.Option>
        <Select.Option value="lime">Lime</Select.Option>
      </Select.Group>
      <Select.Separator />
      <Select.Option value="cherry">Cherry</Select.Option>
    </Select>
  </div>
</ComponentExample>

<h3>Loading</h3>
<ComponentExample code={loadingCode}>
  <div class="select-demo">
    <Select label="Region" loading items={{}} class="w-[200px]" />
  </div>
</ComponentExample>

<h3>With error</h3>
<ComponentExample code={errorCode}>
  <div class="select-demo">
    <Select label="Issue type" error="Please select an issue type" class="w-[280px]" items={{ bug: 'Bug' }} />
  </div>
</ComponentExample>

<h3>With description</h3>
<ComponentExample code={descriptionCode}>
  <div class="select-demo">
    <Select
      label="Issue type"
      class="w-[280px]"
      description="We use this to route your report."
      items={{ bug: 'Bug', feature: 'Feature request' }}
    />
  </div>
</ComponentExample>

<h3>Disabled</h3>
<ComponentExample code={disabledCode}>
  <div class="select-demo">
    <Select label="Region" disabled items={{}} class="w-[200px]" />
  </div>
</ComponentExample>

<h3>Disabled options</h3>
<ComponentExample code={disabledOptionsCode}>
  <div class="select-demo">
    <Select
      label="Plan"
      class="w-[250px]"
      items={[
        { label: 'Free', value: 'free' },
        { label: 'Pro', value: 'pro', disabled: true },
        { label: 'Enterprise', value: 'enterprise' },
      ]}
    />
  </div>
</ComponentExample>

<h3>Multiple</h3>
<ComponentExample code={multipleCode}>
  <div class="select-demo">
    <Select
      label="Visible Columns"
      class="w-[250px]"
      multiple
      value={visibleColumnValue}
      onValueChange={(v) => (visibleColumnValue = v)}
      renderValue={(selected) => selected.length > 3
        ? `${selected.slice(0, 2).join(', ')} and ${selected.length - 2} more`
        : selected.join(', ')}
    >
      {#each visibleColumns as column}
        <Select.Option value={column}>{column}</Select.Option>
      {/each}
    </Select>
  </div>
</ComponentExample>

<h3>Multiple overflow</h3>
<ComponentExample code={multipleOverflowCode}>
  <div class="select-demo">
    <Select label="Compliance Frameworks" class="w-[280px]" multiple value={complianceValue} onValueChange={(v) => (complianceValue = v)}>
      <Select.Option value="eu">European Union Privacy Regulation</Select.Option>
      <Select.Option value="ca">California Consumer Protection Act</Select.Option>
      <Select.Option value="hipaa">Health Insurance Portability Act</Select.Option>
      <Select.Option value="pci">Payment Card Industry Standard</Select.Option>
    </Select>
  </div>
</ComponentExample>

<h3>Multiple with indicator</h3>
<ComponentExample code={multipleIndicatorCode}>
  <div class="select-demo">
    <Select label="Issue Types" class="w-[220px]" multiple value={issueTypeValue} onValueChange={(v) => (issueTypeValue = v)} renderValue={(selected) => `Issue Types (${selected.length})`}>
      <Select.Option value="bug">Bug</Select.Option>
      <Select.Option value="feature">Feature Request</Select.Option>
      <Select.Option value="docs">Documentation</Select.Option>
      <Select.Option value="performance">Performance Issue</Select.Option>
      <Select.Option value="security">Security Vulnerability</Select.Option>
    </Select>
  </div>
</ComponentExample>

<h3>Controlled</h3>
<ComponentExample code={controlledCode}>
  <div class="select-demo">
    <Select
      label="Region"
      class="w-[200px]"
      items={{ us: 'United States', eu: 'Europe', apac: 'Asia Pacific' }}
      value={controlledValue}
      onValueChange={(v) => (controlledValue = v)}
    />
    <p class="select-readout">Region: {controlledValue}</p>
  </div>
</ComponentExample>

<h3>Object values</h3>
<ComponentExample code={objectCode}>
  <div class="select-demo">
    <Select
      label="Author"
      class="w-[200px]"
      placeholder="Select an author"
      value={authorValue}
      isItemEqualToValue={(item, selected) => item?.id === selected?.id}
      renderValue={(author) => author?.name ?? ''}
      onValueChange={(v) => (authorValue = v)}
    >
      {#each authors as author (author.id)}
        <Select.Option value={author}>{author.name}</Select.Option>
      {/each}
    </Select>
    <p class="select-readout">Selected: {authorValue.name} — {authorValue.title}</p>
  </div>
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="Select" />

<style>
  .select-demo {
    /* Demo wrapper: stack vertikal, lebar bebas — lebar trigger dikontrol
       class w-[Npx] per demo (parity SelectDemo.tsx upstream). */
    display: grid;
    gap: 1.25rem;
  }
  .select-readout {
    margin: 0;
    font-size: 0.875rem;
    color: var(--kumo-subtle, #666);
  }
</style>
