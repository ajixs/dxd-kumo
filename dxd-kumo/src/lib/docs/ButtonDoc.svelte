<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import ButtonBasic from './demos/button/Basic.svelte';
  import ButtonPrimary from './demos/button/Primary.svelte';
  import ButtonSecondary from './demos/button/Secondary.svelte';
  import ButtonGhost from './demos/button/Ghost.svelte';
  import ButtonDestructive from './demos/button/Destructive.svelte';
  import ButtonOutline from './demos/button/Outline.svelte';
  import ButtonSecondaryDestructive from './demos/button/SecondaryDestructive.svelte';
  import ButtonSizes from './demos/button/Sizes.svelte';
  import ButtonWithIcon from './demos/button/WithIcon.svelte';
  import ButtonIconOnly from './demos/button/IconOnly.svelte';
  import ButtonLoading from './demos/button/Loading.svelte';
  import ButtonDisabled from './demos/button/Disabled.svelte';
  import ButtonTitle from './demos/button/Title.svelte';
  import ButtonLinkAsButton from './demos/button/LinkAsButton.svelte';
  import ButtonLinkWithTooltip from './demos/button/LinkWithTooltip.svelte';
  import ButtonDisabledLink from './demos/button/DisabledLink.svelte';
  import basicCode from './demos/button/Basic.svelte?raw';
  import primaryCode from './demos/button/Primary.svelte?raw';
  import secondaryCode from './demos/button/Secondary.svelte?raw';
  import ghostCode from './demos/button/Ghost.svelte?raw';
  import destructiveCode from './demos/button/Destructive.svelte?raw';
  import outlineCode from './demos/button/Outline.svelte?raw';
  import secondaryDestructiveCode from './demos/button/SecondaryDestructive.svelte?raw';
  import sizesCode from './demos/button/Sizes.svelte?raw';
  import withIconCode from './demos/button/WithIcon.svelte?raw';
  import iconOnlyCode from './demos/button/IconOnly.svelte?raw';
  import loadingCode from './demos/button/Loading.svelte?raw';
  import disabledCode from './demos/button/Disabled.svelte?raw';
  import titleCode from './demos/button/Title.svelte?raw';
  import linkCode from './demos/button/LinkAsButton.svelte?raw';
  import linkTooltipCode from './demos/button/LinkWithTooltip.svelte?raw';
  import disabledLinkCode from './demos/button/DisabledLink.svelte?raw';

  const barrelCode = `import { Button } from '@dxd/kumo';`;
  const granularCode = `import { Button } from '@dxd/kumo/components/button';`;

  const usageCode = `<script>
  import { Button } from '@dxd/kumo';
<\/script>

<Button variant="secondary">Click me</Button>`;
</script>

<h1>Button</h1>
<p>Displays a button or a component that looks like a button.</p>

<ComponentExample code={basicCode}>
  <ButtonBasic />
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
  <ButtonPrimary />
</ComponentExample>

<h4>Secondary</h4>
<ComponentExample code={secondaryCode} controlled>
  <ButtonSecondary />
</ComponentExample>

<h4>Ghost</h4>
<ComponentExample code={ghostCode} controlled>
  <ButtonGhost />
</ComponentExample>

<h4>Destructive</h4>
<ComponentExample code={destructiveCode} controlled>
  <ButtonDestructive />
</ComponentExample>

<h4>Outline</h4>
<ComponentExample code={outlineCode} controlled>
  <ButtonOutline />
</ComponentExample>

<h4>Secondary Destructive</h4>
<ComponentExample code={secondaryDestructiveCode} controlled>
  <ButtonSecondaryDestructive />
</ComponentExample>

<h3>Sizes</h3>
<ComponentExample code={sizesCode}>
  <ButtonSizes />
</ComponentExample>

<h3>With Icon</h3>
<ComponentExample code={withIconCode}>
  <ButtonWithIcon />
</ComponentExample>

<h3>Icon Only</h3>
<p>
  For icon-only buttons, use <code>shape="square"</code> or <code>shape="circle"</code> with the
  <code>icon</code> prop. <strong>Always include <code>aria-label</code></strong> for accessibility
  — without visible text, screen readers need the label to convey the button's purpose.
</p>
<ComponentExample code={iconOnlyCode}>
  <ButtonIconOnly />
</ComponentExample>

<h3>Loading State</h3>
<ComponentExample code={loadingCode} controlled>
  <ButtonLoading />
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
  <ButtonDisabled />
</ComponentExample>

<h3>Title</h3>
<p>
  Use the <code>title</code> prop to wrap the button in a tooltip. This is useful for icon-only
  buttons, disabled buttons, or whenever additional context helps the user understand the action.
</p>
<ComponentExample code={titleCode}>
  <ButtonTitle />
</ComponentExample>

<h3>Link as Button</h3>
<p>
  Use <code>LinkButton</code> when the interaction should navigate somewhere but still look like a
  button. Use <code>Button</code> for in-place actions like submitting, opening, or toggling UI.
</p>
<ComponentExample code={linkCode}>
  <ButtonLinkAsButton />
</ComponentExample>

<h3>Link with Tooltip</h3>
<p>
  Pass <code>title</code> to a <code>LinkButton</code> to wrap it in a tooltip, just like
  <code>Button</code>. This surfaces extra context on hover and focus.
</p>
<ComponentExample code={linkTooltipCode}>
  <ButtonLinkWithTooltip />
</ComponentExample>

<h3>Disabled Link</h3>
<p>
  Set <code>disabled</code> on a <code>LinkButton</code> to render a non-interactive button styled
  like the link. Pass <code>title</code> to explain why it's unavailable via a tooltip.
</p>
<ComponentExample code={disabledLinkCode}>
  <ButtonDisabledLink />
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="Button" />
