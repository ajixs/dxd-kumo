<script>
  import ComponentExample from "./ComponentExample.svelte";
  import Snippet from "./Snippet.svelte";
  import PropsTable from "./PropsTable.svelte";
  import InputGroupHero from './demos/input-group/Hero.svelte';
  import InputGroupIcon from './demos/input-group/Icon.svelte';
  import InputGroupText from './demos/input-group/Text.svelte';
  import InputGroupButtonDemo from './demos/input-group/Button.svelte';
  import InputGroupButtonTooltip from './demos/input-group/ButtonTooltip.svelte';
  import InputGroupKbd from './demos/input-group/Kbd.svelte';
  import InputGroupLoading from './demos/input-group/Loading.svelte';
  import InputGroupSuffixDemo from './demos/input-group/Suffix.svelte';
  import InputGroupSizes from './demos/input-group/Sizes.svelte';
  import InputGroupStates from './demos/input-group/States.svelte';
  import heroCode from './demos/input-group/Hero.svelte?raw';
  import iconCode from './demos/input-group/Icon.svelte?raw';
  import textCode from './demos/input-group/Text.svelte?raw';
  import buttonCode from './demos/input-group/Button.svelte?raw';
  import tooltipBtnCode from './demos/input-group/ButtonTooltip.svelte?raw';
  import kbdCode from './demos/input-group/Kbd.svelte?raw';
  import loadingCode from './demos/input-group/Loading.svelte?raw';
  import suffixCode from './demos/input-group/Suffix.svelte?raw';
  import sizesCode from './demos/input-group/Sizes.svelte?raw';
  import statesCode from './demos/input-group/States.svelte?raw';

  const barrelCode = `import { InputGroup } from "@dxd/kumo";`;
  const granularCode = `import { InputGroup } from "@dxd/kumo/components/input-group";`;



  const fieldCode = `<script>
  import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupSuffix, Loader, Icon } from "@dxd/kumo";
<\/script>

<InputGroup label="Search" description="Find pages, components, and more">
  <InputGroupAddon>
    <Icon name="magnifying-glass" size={18} />
  </InputGroupAddon>
  <InputGroupInput placeholder="Search..." />
</InputGroup>`;

  const bareCode = `<script>
  import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupSuffix, Loader, Icon } from "@dxd/kumo";
<\/script>

<InputGroup>
  <InputGroupAddon>
    <Icon name="magnifying-glass" size={18} />
  </InputGroupAddon>
  <InputGroupInput placeholder="Search..." aria-label="Search" />
</InputGroup>`;










</script>

<h1>Input Group</h1>
<p>Compose inputs with addons, icons, buttons, and text for rich form fields.</p>

<ComponentExample code={heroCode}>
  <InputGroupHero />
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="ts" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="ts" />

<h2>Usage</h2>
<h3>With Built-in Field (Recommended)</h3>
<p>Pass the <code>label</code> prop to InputGroup to enable the built-in Field wrapper with label, description, and error support.</p>
<Snippet code={fieldCode} lang="svelte" />
<h3>Bare InputGroup (Custom Layouts)</h3>
<p>For custom form layouts, use InputGroup without <code>label</code>. Must provide <code>aria-label</code> on <code>InputGroup.Input</code> for accessibility.</p>
<Snippet code={bareCode} lang="svelte" />

<h2>Examples</h2>

<h3>Icon</h3>
<p>Use Addon to place an icon at the start of the input as a visual identifier.</p>
<ComponentExample code={iconCode}>
  <InputGroupIcon />
</ComponentExample>

<h3>Text</h3>
<p>Use Addon to place text prefixes or suffixes alongside the input.</p>
<ComponentExample code={textCode}>
  <InputGroupText />
</ComponentExample>

<h3>Button</h3>
<p>Place <code>InputGroup.Button</code> inside an Addon for actions that operate directly on the input value, such as reveal/hide or clear.</p>
<ComponentExample code={buttonCode}>
  <InputGroupButtonDemo />
</ComponentExample>

<h3>Button with Tooltip</h3>
<p>Pass a <code>tooltip</code> prop to <code>InputGroup.Button</code> to show a tooltip on hover. When no explicit <code>aria-label</code> is provided, the button derives it from a string tooltip value.</p>
<ComponentExample code={tooltipBtnCode}>
  <InputGroupButtonTooltip />
</ComponentExample>

<h3>Kbd</h3>
<p>Place a keyboard shortcut hint inside an end Addon.</p>
<ComponentExample code={kbdCode}>
  <InputGroupKbd />
</ComponentExample>

<h3>Loading</h3>
<p>Place a Loader inside an end Addon as a status indicator while validating the input value.</p>
<ComponentExample code={loadingCode}>
  <InputGroupLoading />
</ComponentExample>

<h3>Inline Suffix</h3>
<p>Suffix renders text that flows seamlessly next to the typed value — useful for domain inputs like <code>.workers.dev</code>.</p>
<ComponentExample code={suffixCode}>
  <InputGroupSuffixDemo />
</ComponentExample>

<h3>Sizes</h3>
<p>Four sizes: <code>xs</code>, <code>sm</code>, <code>base</code> (default), and <code>lg</code>. The size applies to the entire group.</p>
<ComponentExample code={sizesCode}>
  <InputGroupSizes />
</ComponentExample>

<h3>States</h3>
<p>Various input states including error, disabled, and with description. Pass <code>label</code>, <code>error</code>, and <code>description</code> props directly to <code>InputGroup</code>.</p>
<ComponentExample code={statesCode}>
  <InputGroupStates />
</ComponentExample>

<p><strong>Svelte implementation note.</strong> The reference implementation uses React child-list introspection to move hybrid children into a separate container zone. Svelte snippets are opaque until rendered, so this port uses the supported Svelte approach: it observes rendered direct children with an attached <code>MutationObserver</code>, publishes the detected mode through context, and applies the equivalent border, radius, overlap, and focus classes to each part. The resulting DOM is intentionally not identical to the React implementation, but the interaction and visual behavior are preserved.</p>

<h2>API Reference</h2>
<h3><code>InputGroup</code></h3>
<p>The root container that provides context to all child components. Accepts Field props (<code>label</code>, <code>description</code>, <code>error</code>) and wraps content in a Field when label is provided.</p>
<PropsTable component="InputGroup" />
<h3><code>InputGroup.Input</code></h3>
<p>The text input element. Inherits <code>size</code>, <code>disabled</code>, and <code>error</code> from InputGroup context.</p>
<PropsTable component="InputGroupInput" />
<h3><code>InputGroup.Addon</code></h3>
<p>Container for icons, text, or compact buttons positioned at the start or end of the input.</p>
<PropsTable component="InputGroupAddon" />
<h3><code>InputGroup.Button</code></h3>
<p>Button for secondary actions like toggle, copy, or help. Renders inside an Addon. Pass a <code>tooltip</code> prop to show a tooltip on hover.</p>
<PropsTable component="InputGroupButton" />
<h3><code>InputGroup.Suffix</code></h3>
<p>Inline text that flows seamlessly next to the typed value (e.g., <code>.workers.dev</code>).</p>
<PropsTable component="InputGroupSuffix" />
<h3>Validation Error Types</h3>
<p>When using <code>error</code> as an object, the <code>match</code> property corresponds to HTML5 ValidityState values.</p>
<PropsTable component="InputValidationMatch" />

<h2>Accessibility</h2>
<h3>Label Requirement</h3>
<p>InputGroup requires an accessible name via one of:</p>
<ul>
  <li><code>label</code> prop on InputGroup (recommended)</li>
  <li><code>aria-label</code> on InputGroupInput for bare layouts</li>
  <li><code>aria-labelledby</code> for a custom external label</li>
</ul>
<p>When <code>label</code> is set, the visible Field label targets the group input directly, so clicking it focuses the input. Error and description text are linked through matching <code>aria-describedby</code> IDs.</p>
<h3>Group Role</h3>
<p>
  InputGroup automatically renders with <code>role="group"</code>, which
  semantically associates the input with its addons for assistive technologies.
</p>
<p>
  <strong>Note for this port:</strong> the group element does not actually carry
  <code>role="group"</code>. Neither does the reference implementation — its
  <code>input-group.tsx</code> sets no <code>role</code> at all, so this sentence
  describes intent rather than behaviour. Measured in the browser: the group
  renders <code>data-slot="input-group"</code> with no role. If you need the
  association, pass <code>role="group"</code> yourself; it is forwarded to the
  group element.
</p>
<p><strong>Focus modes.</strong> Focus mode is detected from the direct children, matching the reference implementation:</p>
<ul>
  <li><code>container</code> — only ghost buttons: the group owns one shared focus ring</li>
  <li><code>individual</code> — a direct non-ghost button without an addon: each element paints its own border</li>
  <li><code>hybrid</code> — an addon plus a direct non-ghost button: the input zone keeps a shared border while buttons keep their own</li>
</ul>
<p>A standalone container group renders as a native <code>&lt;label&gt;</code> for click-to-focus; with a <code>label</code> prop, or in individual/hybrid mode, it renders as a <code>&lt;div&gt;</code> to avoid nested labels and label <code>:hover</code> propagation.</p>
