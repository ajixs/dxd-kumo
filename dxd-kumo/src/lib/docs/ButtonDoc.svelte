<script>
  import Button from '../custom/Button.svelte';
  import LinkButton from '../custom/LinkButton.svelte';
  import Icon from '../custom/Icon.svelte';
  import Snippet from './Snippet.svelte';
  import PropsTable from './PropsTable.svelte';
  import ComponentExample from './ComponentExample.svelte';

  // Upstream `extract-demo-snippet.ts` prepends only the imports each demo uses,
  // so every snippet on the docs site is copy-paste runnable. These must match:
  // 17 of 19 snippets previously had no import at all.
  const IMPORT_BUTTON = `import { Button } from '@dxd/kumo';`;
  const IMPORT_LINKBUTTON = `import { LinkButton } from '@dxd/kumo';`;
  const IMPORT_ICON = `import { Icon } from '@dxd/kumo';`;

  const barrelCode = `import { Button } from '@dxd/kumo';`;
  const granularCode = `import { Button } from '@dxd/kumo/components/button';`;

  const usageCode = `<script>
  ${IMPORT_BUTTON}
<\/script>

<Button variant="secondary">Click me</Button>`;

  const basicCode = `<script>
  ${IMPORT_BUTTON}
  ${IMPORT_ICON}
<\/script>

{#snippet plusIcon()}
  <Icon name="plus" size={16} />
{/snippet}

<div class="flex flex-wrap items-center gap-2">
  <Button variant="secondary">Button</Button>
  <Button variant="secondary" shape="square" icon={plusIcon} aria-label="Add" />
</div>`;

  const primaryCode = `<script>
  ${IMPORT_BUTTON}
<\/script>

<Button variant="primary">Primary</Button>`;

  const secondaryCode = `<script>
  ${IMPORT_BUTTON}
<\/script>

<Button variant="secondary">Secondary</Button>`;

  const ghostCode = `<script>
  ${IMPORT_BUTTON}
<\/script>

<Button variant="ghost">Ghost</Button>`;

  const destructiveCode = `<script>
  ${IMPORT_BUTTON}
<\/script>

<Button variant="destructive">Destructive</Button>`;

  const outlineCode = `<script>
  ${IMPORT_BUTTON}
<\/script>

<Button variant="outline">Outline</Button>`;

  const secondaryDestructiveCode = `<script>
  ${IMPORT_BUTTON}
<\/script>

<Button variant="secondary-destructive">Secondary Destructive</Button>`;

  const sizesCode = `<script>
  ${IMPORT_BUTTON}
<\/script>

<div class="flex flex-wrap items-center gap-3">
  <Button size="xs" variant="secondary">Extra Small</Button>
  <Button size="sm" variant="secondary">Small</Button>
  <Button size="base" variant="secondary">Base</Button>
  <Button size="lg" variant="secondary">Large</Button>
</div>`;

  const withIconCode = `<script>
  ${IMPORT_BUTTON}
  ${IMPORT_ICON}
<\/script>

{#snippet plusIcon()}
  <Icon name="plus" size={16} />
{/snippet}

<Button variant="secondary" icon={plusIcon}>Create Worker</Button>`;

  const iconOnlyCode = `<script>
  ${IMPORT_BUTTON}
  ${IMPORT_ICON}
<\/script>

{#snippet plusIcon()}
  <Icon name="plus" size={16} />
{/snippet}

<div class="flex flex-wrap items-center gap-3">
  <Button variant="secondary" shape="square" icon={plusIcon} aria-label="Add item" />
  <Button variant="secondary" shape="circle" icon={plusIcon} aria-label="Add item" />
</div>`;

  const loadingCode = `<script>
  ${IMPORT_BUTTON}
<\/script>

<Button variant="primary" loading>Loading...</Button>`;

  const disabledCode = `<script>
  ${IMPORT_BUTTON}
<\/script>

<Button variant="secondary" disabled>Disabled</Button>`;

  const titleCode = `<script>
  ${IMPORT_BUTTON}
  ${IMPORT_ICON}
<\/script>

{#snippet plusIcon()}
  <Icon name="plus" size={16} />
{/snippet}

<div class="flex flex-wrap items-center gap-3">
  <Button variant="secondary" title="Create a new Worker">Create Worker</Button>
  <Button
    variant="secondary"
    shape="square"
    icon={plusIcon}
    aria-label="Add item"
    title="Add item"
  />
  <Button variant="secondary" title="You need edit access to create a Worker" disabled>
    Create Worker
  </Button>
</div>`;

  const linkCode = `<script>
  ${IMPORT_LINKBUTTON}
  ${IMPORT_ICON}
<\/script>

{#snippet externalIcon()}
  <Icon name="arrow-square-out" size={16} />
{/snippet}

<div class="flex flex-wrap items-center gap-3">
  <LinkButton href="/components/link" variant="secondary">Read Link docs</LinkButton>
  <LinkButton
    href="https://developers.cloudflare.com"
    variant="ghost"
    icon={externalIcon}
    external
  >
    Cloudflare Docs
  </LinkButton>
</div>`;

  const linkTooltipCode = `<script>
  ${IMPORT_LINKBUTTON}
<\/script>

<LinkButton href="/components/link" variant="secondary" title="Opens the Link component docs">
  Read Link docs
</LinkButton>`;

  const disabledLinkCode = `<script>
  ${IMPORT_LINKBUTTON}
<\/script>

<div class="flex flex-wrap items-center gap-3">
  <LinkButton href="/components/link" variant="secondary" disabled>Disabled link</LinkButton>
  <LinkButton
    href="/components/link"
    variant="secondary"
    disabled
    title="You need edit access to continue"
  >
    Disabled with tooltip
  </LinkButton>
</div>`;
</script>

{#snippet plusIcon()}
  <Icon name="plus" size={16} />
{/snippet}

{#snippet externalIcon()}
  <Icon name="arrow-square-out" size={16} />
{/snippet}

<h1>Button</h1>
<p>Displays a button or a component that looks like a button.</p>

<ComponentExample code={basicCode}>
  <div class="flex flex-wrap items-center gap-2">
    <Button variant="secondary">Button</Button>
    <Button variant="secondary" shape="square" icon={plusIcon} aria-label="Add" />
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
<ComponentExample code={sizesCode}>
  <div class="flex flex-wrap items-center gap-3">
    <Button size="xs" variant="secondary">Extra Small</Button>
    <Button size="sm" variant="secondary">Small</Button>
    <Button size="base" variant="secondary">Base</Button>
    <Button size="lg" variant="secondary">Large</Button>
  </div>
</ComponentExample>

<h3>With Icon</h3>
<ComponentExample code={withIconCode}>
  <Button variant="secondary" icon={plusIcon}>Create Worker</Button>
</ComponentExample>

<h3>Icon Only</h3>
<p>
  For icon-only buttons, use <code>shape="square"</code> or <code>shape="circle"</code> with the
  <code>icon</code> prop. <strong>Always include <code>aria-label</code></strong> for accessibility
  — without visible text, screen readers need the label to convey the button's purpose.
</p>
<ComponentExample code={iconOnlyCode}>
  <div class="flex flex-wrap items-center gap-3">
    <Button variant="secondary" shape="square" icon={plusIcon} aria-label="Add item" />
    <Button variant="secondary" shape="circle" icon={plusIcon} aria-label="Add item" />
  </div>
</ComponentExample>

<h3>Loading State</h3>
<ComponentExample code={loadingCode} controlled>
  <Button variant="primary" loading>Loading...</Button>
</ComponentExample>

<!--
  Measured in the browser's accessibility tree: <Button loading>Loading...</Button>
  is exposed as role="button", name "Loading Loading...", disabled. The spinner is
  <svg role="status" aria-label="Loading"> and its label contributes to the
  button's accessible name, so the name is the spinner label prepended to the
  button text. <Button loading>Save</Button> becomes "Loading Save".
  Upstream does the same (button.tsx renders <Loader>, and loader.tsx carries
  role="status" aria-label="Loading"). Removing the role would silence the
  progress announcement, which is worse. The escape hatch is aria-label.
-->
<div class="my-4 rounded-md border border-kumo-line bg-kumo-control p-4 text-sm text-kumo-subtle">
  <strong class="text-kumo-default">What a screen reader hears:</strong> the spinner is a
  <code>role="status"</code> region labelled "Loading", so its label is prepended to the
  button's accessible name. <code>&lt;Button loading&gt;Save&lt;/Button&gt;</code> is
  announced as "Loading Save, button, disabled", and the demo above as "Loading Loading...".
  That is upstream behaviour and the announcement itself is useful, so it is not changed.
  Pass an explicit <code>aria-label</code> when the doubled word matters:
  <pre class="mt-3 overflow-x-auto rounded bg-kumo-base p-3 font-mono text-xs"><code>&lt;Button loading aria-label="Saving"&gt;Save&lt;/Button&gt;</code></pre>
</div>

<h3>Disabled State</h3>
<ComponentExample code={disabledCode} controlled>
  <Button variant="secondary" disabled>Disabled</Button>
</ComponentExample>

<h3>Title</h3>
<p>
  Use the <code>title</code> prop to wrap the button in a tooltip. This is useful for icon-only
  buttons, disabled buttons, or whenever additional context helps the user understand the action.
</p>
<ComponentExample code={titleCode}>
  <div class="flex flex-wrap items-center gap-3">
    <Button variant="secondary" title="Create a new Worker">Create Worker</Button>
    <Button
      variant="secondary"
      shape="square"
      icon={plusIcon}
      aria-label="Add item"
      title="Add item"
    />
    <Button variant="secondary" title="You need edit access to create a Worker" disabled>
      Create Worker
    </Button>
  </div>
</ComponentExample>

<h3>Link as Button</h3>
<p>
  Use <code>LinkButton</code> when the interaction should navigate somewhere but still look like a
  button. Use <code>Button</code> for in-place actions like submitting, opening, or toggling UI.
</p>
<ComponentExample code={linkCode}>
  <div class="flex flex-wrap items-center gap-3">
    <LinkButton href="/components/link" variant="secondary">Read Link docs</LinkButton>
    <LinkButton
      href="https://developers.cloudflare.com"
      variant="ghost"
      icon={externalIcon}
      external
    >
      Cloudflare Docs
    </LinkButton>
  </div>
</ComponentExample>

<h3>Link with Tooltip</h3>
<p>
  Pass <code>title</code> to a <code>LinkButton</code> to wrap it in a tooltip, just like
  <code>Button</code>. This surfaces extra context on hover and focus.
</p>
<ComponentExample code={linkTooltipCode}>
  <LinkButton href="/components/link" variant="secondary" title="Opens the Link component docs">
    Read Link docs
  </LinkButton>
</ComponentExample>

<h3>Disabled Link</h3>
<p>
  Set <code>disabled</code> on a <code>LinkButton</code> to render a non-interactive button styled
  like the link. Pass <code>title</code> to explain why it's unavailable via a tooltip.
</p>
<ComponentExample code={disabledLinkCode}>
  <div class="flex flex-wrap items-center gap-3">
    <LinkButton href="/components/link" variant="secondary" disabled>Disabled link</LinkButton>
    <LinkButton
      href="/components/link"
      variant="secondary"
      disabled
      title="You need edit access to continue"
    >
      Disabled with tooltip
    </LinkButton>
  </div>
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="Button" />
