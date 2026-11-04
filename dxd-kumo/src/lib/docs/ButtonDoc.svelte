<script>
  import Button from '../custom/Button.svelte';
  import LinkButton from '../custom/LinkButton.svelte';
  import RefreshButton from '../custom/RefreshButton.svelte';
  import Snippet from './Snippet.svelte';
  import PropsTable from './PropsTable.svelte';
  import ComponentExample from './ComponentExample.svelte';

  const barrelCode = `import { Button } from '@dxd/kumo';`;
  const granularCode = `import { Button } from '@dxd/kumo/components/button';`;
  const usageCode = `<Button variant="secondary">Click me</Button>`;
  const basicCode = `<Button variant="secondary">Button</Button>
<Button variant="secondary" shape="square" icon="+" aria-label="Add" />`;
  const primaryCode = `<Button variant="primary">Primary</Button>`;
  const secondaryCode = `<Button variant="secondary">Secondary</Button>`;
  const ghostCode = `<Button variant="ghost">Ghost</Button>`;
  const destructiveCode = `<Button variant="destructive">Destructive</Button>`;
  const outlineCode = `<Button variant="outline">Outline</Button>`;
  const secondaryDestructiveCode = `<Button variant="secondary-destructive">Secondary Destructive</Button>`;
  const sizesCode = `<Button size="xs" variant="secondary">Extra Small</Button>
<Button size="sm" variant="secondary">Small</Button>
<Button size="base" variant="secondary">Base</Button>
<Button size="lg" variant="secondary">Large</Button>`;
  const withIconCode = `<Button variant="secondary" icon="+">Create Worker</Button>`;
  const iconOnlyCode = `<Button variant="secondary" shape="square" icon="+" aria-label="Add item" />
<Button variant="secondary" shape="circle" icon="+" aria-label="Add item" />`;
  const loadingCode = `<Button loading>Loading...</Button>
<Button variant="primary" loading>Saving...</Button>`;
  const disabledCode = `<Button disabled>Disabled</Button>
<Button variant="secondary" title="You need edit access" disabled>Disabled with tooltip</Button>`;
  const titleCode = `<Button variant="secondary" title="Create a new Worker">Create Worker</Button>
<Button variant="secondary" shape="square" icon="+" aria-label="Add item" title="Add item" />`;
  const linkCode = `<LinkButton href="/components/link" variant="secondary">Docs</LinkButton>
<LinkButton href="https://example.com" external>Visit Site</LinkButton>`;
  const linkTooltipCode = `<LinkButton href="/components/link" variant="secondary" title="Go to docs">Docs with tooltip</LinkButton>`;
  const disabledLinkCode = `<LinkButton href="/components/link" variant="secondary" disabled>Disabled link</LinkButton>
<LinkButton href="/components/link" variant="secondary" disabled title="You need edit access to continue">Disabled with tooltip</LinkButton>`;
  const refreshCode = `<RefreshButton />
<RefreshButton loading />`;
</script>

<h1>Button</h1>
<p>Displays a button or a component that looks like a button.</p>

<ComponentExample code={basicCode} controlled>
  {#snippet children({ parsed })}
    <Button variant={parsed[0]?.props.variant ?? 'secondary'}>{parsed[0]?.text ?? 'Button'}</Button>
    <Button
      variant={parsed[1]?.props.variant ?? 'secondary'}
      shape={parsed[1]?.props.shape ?? 'square'}
      icon={parsed[1]?.props.icon ?? '+'}
      aria-label={parsed[1]?.props['aria-label'] ?? 'Add'}
    />
  {/snippet}
</ComponentExample>

<h2>Installation</h2>

<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />

<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Variants</h3>

<h4>Primary</h4>
<ComponentExample code={primaryCode} controlled>
  <Button variant="primary">Primary</Button>
</ComponentExample>

<h4>Secondary</h4>
<ComponentExample code={secondaryCode} controlled>
  <Button variant="secondary">Secondary</Button>
</ComponentExample>

<h4>Ghost</h4>
<ComponentExample code={ghostCode} controlled>
  <Button variant="ghost">Ghost</Button>
</ComponentExample>

<h4>Destructive</h4>
<ComponentExample code={destructiveCode} controlled>
  <Button variant="destructive">Destructive</Button>
</ComponentExample>

<h4>Outline</h4>
<ComponentExample code={outlineCode} controlled>
  <Button variant="outline">Outline</Button>
</ComponentExample>

<h4>Secondary Destructive</h4>
<ComponentExample code={secondaryDestructiveCode} controlled>
  <Button variant="secondary-destructive">Secondary Destructive</Button>
</ComponentExample>

<h3>Sizes</h3>
<ComponentExample code={sizesCode} controlled>
  <Button size="xs" variant="secondary">Extra Small</Button>
  <Button size="sm" variant="secondary">Small</Button>
  <Button size="base" variant="secondary">Base</Button>
  <Button size="lg" variant="secondary">Large</Button>
</ComponentExample>

<h3>With Icon</h3>
<ComponentExample code={withIconCode} controlled>
  <Button variant="secondary" icon="+">Create Worker</Button>
</ComponentExample>

<h3>Icon Only</h3>
<p>For icon-only buttons, use <code>shape="square"</code> or <code>shape="circle"</code> with the <code>icon</code> prop. Always include <code>aria-label</code> for accessibility.</p>
<ComponentExample code={iconOnlyCode} controlled>
  <Button variant="secondary" shape="square" icon="+" aria-label="Add item" />
  <Button variant="secondary" shape="circle" icon="+" aria-label="Add item" />
</ComponentExample>

<h3>Loading State</h3>
<ComponentExample code={loadingCode} controlled>
  <Button loading>Loading...</Button>
  <Button variant="primary" loading>Saving...</Button>
</ComponentExample>

<h3>Disabled State</h3>
<ComponentExample code={disabledCode} controlled>
  <Button disabled>Disabled</Button>
  <Button variant="secondary" title="You need edit access" disabled>Disabled with tooltip</Button>
</ComponentExample>

<h3>Title</h3>
<ComponentExample code={titleCode} controlled>
  <Button variant="secondary" title="Create a new Worker">Create Worker</Button>
  <Button variant="secondary" shape="square" icon="+" aria-label="Add item" title="Add item" />
</ComponentExample>

<h3>Link as Button</h3>
<ComponentExample code={linkCode} controlled>
  <LinkButton href="/components/link" variant="secondary">Docs</LinkButton>
  <LinkButton href="https://example.com" external>Visit Site</LinkButton>
</ComponentExample>

<h3>Link with Tooltip</h3>
<ComponentExample code={linkTooltipCode} controlled>
  <LinkButton href="/components/link" variant="secondary" title="Go to docs">Docs with tooltip</LinkButton>
</ComponentExample>

<h3>Disabled Link</h3>
<ComponentExample code={disabledLinkCode} controlled>
  <LinkButton href="/components/link" variant="secondary" disabled>Disabled link</LinkButton>
  <LinkButton href="/components/link" variant="secondary" disabled title="You need edit access to continue">Disabled with tooltip</LinkButton>
</ComponentExample>

<h3>Refresh Button</h3>
<ComponentExample code={refreshCode} controlled>
  <RefreshButton />
  <RefreshButton loading />
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="Button" />

<h3>LinkButton</h3>
<PropsTable component="LinkButton" />

<h3>RefreshButton</h3>
<PropsTable component="RefreshButton" />
