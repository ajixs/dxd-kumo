<script>
  import InputGroup from "../custom/InputGroup.svelte";
  import Loader from "../custom/Loader.svelte";
  import InputGroupAddon from "../custom/InputGroupAddon.svelte";
  import InputGroupButton from "../custom/InputGroupButton.svelte";
  import InputGroupInput from "../custom/InputGroupInput.svelte";
  import InputGroupSuffix from "../custom/InputGroupSuffix.svelte";
  import Icon from "../custom/Icon.svelte";
  import ComponentExample from "./ComponentExample.svelte";
  import Snippet from "./Snippet.svelte";
  import PropsTable from "./PropsTable.svelte";

  const barrelCode = `import { InputGroup } from "@dxd/kumo";`;
  const granularCode = `import { InputGroup } from "@dxd/kumo/components/input-group";`;

  let heroValue = $state("kumo");
  let heroStatus = $state("success");
  let heroTimer = null;
  function heroOnInput(e) {
    heroValue = e.target.value;
    clearTimeout(heroTimer);
    if (heroValue.length > 0) {
      heroStatus = "loading";
      heroTimer = setTimeout(() => (heroStatus = "success"), 1500);
    } else {
      heroStatus = "idle";
    }
  }

  const heroCode = `<script>
  import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupSuffix, Loader, Icon } from "@dxd/kumo";
  let status = $state("success");
  let value = $state("kumo");
  // typing -> loading (1.5s) -> success check
<\/script>

<InputGroup>
  <InputGroupInput maxlength={20} value={value} />
  <InputGroupSuffix>.workers.dev</InputGroupSuffix>
  {#if status !== "idle"}
    <InputGroupAddon align="end">
      {#if status === "loading"}
        <Loader />
      {:else}
        <Icon name="check-circle" size={18} />
      {/if}
    </InputGroupAddon>
  {/if}
</InputGroup>`;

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

  const iconCode = `<script>
  import { InputGroup, InputGroupAddon, InputGroupInput, Icon } from "@dxd/kumo";
<\/script>

<InputGroup>
  <InputGroupAddon>
    <Icon name="magnifying-glass" size={18} />
  </InputGroupAddon>
  <InputGroupInput placeholder="Search..." aria-label="Search" />
</InputGroup>`;

  const textCode = `<script>
  import { InputGroup, InputGroupAddon, InputGroupInput } from "@dxd/kumo";
<\/script>

<InputGroup>
  <InputGroupAddon>https://</InputGroupAddon>
  <InputGroupInput placeholder="example.com" aria-label="Website" />
</InputGroup>
<InputGroup>
  <InputGroupInput placeholder="100" aria-label="Amount" />
  <InputGroupAddon align="end">USD</InputGroupAddon>
</InputGroup>`;

  const buttonCode = `<script>
  import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@dxd/kumo";
  let show = $state(false);
  let searchValue = $state("search");
<\/script>

<div class="flex flex-col gap-4">
  <InputGroup>
    <InputGroupInput type={show ? "text" : "password"} value="password" aria-label="Password" />
    <InputGroupAddon align="end">
      <InputGroupButton shape="square" aria-label={show ? "Hide password" : "Show password"} onclick={() => (show = !show)}>…</InputGroupButton>
    </InputGroupAddon>
  </InputGroup>
  <InputGroup>
    <InputGroupAddon>…</InputGroupAddon>
    <InputGroupInput value={searchValue} oninput={(e) => (searchValue = e.target.value)} placeholder="Search" aria-label="Search" />
    {#if searchValue}
      <InputGroupAddon align="end">
        <InputGroupButton shape="square" aria-label="Clear search" onclick={() => (searchValue = "")}>…</InputGroupButton>
      </InputGroupAddon>
    {/if}
    <InputGroupButton variant="secondary">Search</InputGroupButton>
  </InputGroup>
</div>`;

  let btnShow = $state(false);
  let btnSearch = $state("search");

  const tooltipBtnCode = `<script>
  import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@dxd/kumo";
<\/script>

<InputGroup>
  <InputGroupInput placeholder="my-worker" aria-label="Worker name" />
  <InputGroupAddon align="end">
    <InputGroupButton tooltip="Query language help" aria-label="Query language help">?</InputGroupButton>
  </InputGroupAddon>
</InputGroup>`;

  const kbdCode = `<script>
  import { InputGroup, InputGroupAddon, InputGroupInput } from "@dxd/kumo";
<\/script>

<InputGroup>
  <InputGroupInput placeholder="Search..." aria-label="Search" />
  <InputGroupAddon align="end"><kbd>⌘K</kbd></InputGroupAddon>
</InputGroup>`;

  const loadingCode = `<script>
  import { InputGroup, InputGroupAddon, InputGroupInput, Loader } from "@dxd/kumo";
<\/script>

<InputGroup>
  <InputGroupInput value="checking..." aria-label="Username" />
  <InputGroupAddon align="end">
    <Loader size="sm" />
  </InputGroupAddon>
</InputGroup>`;

  const suffixCode = `<script>
  import { InputGroup, InputGroupInput, InputGroupSuffix } from "@dxd/kumo";
<\/script>

<InputGroup label="Subdomain">
  <InputGroupInput aria-label="Subdomain" placeholder="my-site" />
  <InputGroupSuffix>.workers.dev</InputGroupSuffix>
</InputGroup>`;

  const sizesCode = `<script>
  import { InputGroup, InputGroupInput } from "@dxd/kumo";
<\/script>

<InputGroup size="xs">
  <InputGroupInput placeholder="Extra small" aria-label="Extra small" />
</InputGroup>
<InputGroup size="sm">
  <InputGroupInput placeholder="Small" aria-label="Small" />
</InputGroup>
<InputGroup>
  <InputGroupInput placeholder="Base (default)" aria-label="Base" />
</InputGroup>
<InputGroup size="lg">
  <InputGroupInput placeholder="Large" aria-label="Large" />
</InputGroup>`;

  const statesCode = `<script>
  import { InputGroup, InputGroupInput } from "@dxd/kumo";
<\/script>

<InputGroup label="Email" error="Please enter a valid email address">
  <InputGroupInput placeholder="you@example.com" aria-label="Email" value="invalid-email" />
</InputGroup>
<InputGroup label="Username" description="3-20 characters, alphanumeric only" disabled>
  <InputGroupInput placeholder="Choose a username" aria-label="Username" />
</InputGroup>
<InputGroup label="Nickname" required={false} labelTooltip="Shown on your public profile">
  <InputGroupInput placeholder="What should we call you?" aria-label="Nickname" />
</InputGroup>
<InputGroup label="Bio" description="Tell us a little about yourself" error={ { message: "Bio is required", match: true } }>
  <InputGroupInput placeholder="I build things for the web" aria-label="Bio" />
</InputGroup>`;
</script>

<h1>Input Group</h1>
<p>Compose inputs with addons, icons, buttons, and text for rich form fields.</p>

<ComponentExample code={heroCode} controlled>
  <InputGroup>
    <InputGroupInput maxlength={20} value={heroValue} oninput={heroOnInput} aria-label="Subdomain" />
    <InputGroupSuffix>.workers.dev</InputGroupSuffix>
    {#if heroStatus !== "idle"}
      <InputGroupAddon align="end">
        {#if heroStatus === "loading"}
          <Loader size="sm" />
        {:else}
          <Icon name="check-circle" size={18} class="text-kumo-success" />
        {/if}
      </InputGroupAddon>
    {/if}
  </InputGroup>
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
<ComponentExample code={iconCode} controlled>
  <InputGroup>
    <InputGroupAddon>
      <Icon name="magnifying-glass" size={18} />
    </InputGroupAddon>
    <InputGroupInput placeholder="Search..." aria-label="Search" />
  </InputGroup>
</ComponentExample>

<h3>Text</h3>
<p>Use Addon to place text prefixes or suffixes alongside the input.</p>
<ComponentExample code={textCode} controlled>
  <InputGroup>
    <InputGroupAddon>https://</InputGroupAddon>
    <InputGroupInput placeholder="example.com" aria-label="Website" />
  </InputGroup>
  <InputGroup>
    <InputGroupInput placeholder="100" aria-label="Amount" />
    <InputGroupAddon align="end">USD</InputGroupAddon>
  </InputGroup>
</ComponentExample>

<h3>Button</h3>
<p>Place <code>InputGroup.Button</code> inside an Addon for actions that operate directly on the input value, such as reveal/hide or clear.</p>
<ComponentExample code={buttonCode} controlled>
  <div class="flex flex-col gap-4">
    <InputGroup class="w-full max-w-3xs">
      <InputGroupInput type={btnShow ? "text" : "password"} value="password" aria-label="Password" />
      <InputGroupAddon align="end">
        <InputGroupButton shape="square" aria-label={btnShow ? "Hide password" : "Show password"} onclick={() => (btnShow = !btnShow)}>
          {#if btnShow}
            <Icon name="eye" size={16} />
          {:else}
            <Icon name="eye-slash" size={16} />
          {/if}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
    <InputGroup class="w-full max-w-3xs">
      <InputGroupAddon>
        <Icon name="magnifying-glass" size={18} />
      </InputGroupAddon>
      <InputGroupInput value={btnSearch} oninput={(e) => (btnSearch = e.target.value)} placeholder="Search" aria-label="Search" />
      <InputGroupAddon align="end" class="pr-1" style={btnSearch ? "" : "visibility: hidden;"}>
        <InputGroupButton shape="square" aria-label="Clear search" onclick={() => (btnSearch = "")}>
            <Icon name="x" size={16} />
          </InputGroupButton>
        </InputGroupAddon>
      <InputGroupButton variant="secondary">Search</InputGroupButton>
    </InputGroup>
  </div>
</ComponentExample>

<h3>Button with Tooltip</h3>
<p>Pass a <code>tooltip</code> prop to <code>InputGroup.Button</code> to show a tooltip on hover. When no explicit <code>aria-label</code> is provided, the button derives it from a string tooltip value.</p>
<ComponentExample code={tooltipBtnCode} controlled>
  <InputGroup>
    <InputGroupInput placeholder="my-worker" aria-label="Worker name" />
    <InputGroupAddon align="end">
      <InputGroupButton tooltip="Query language help" aria-label="Query language help">?</InputGroupButton>
    </InputGroupAddon>
  </InputGroup>
</ComponentExample>

<h3>Kbd</h3>
<p>Place a keyboard shortcut hint inside an end Addon.</p>
<ComponentExample code={kbdCode} controlled>
  <InputGroup>
    <InputGroupInput placeholder="Search..." aria-label="Search" />
    <InputGroupAddon align="end"><kbd>⌘K</kbd></InputGroupAddon>
  </InputGroup>
</ComponentExample>

<h3>Loading</h3>
<p>Place a Loader inside an end Addon as a status indicator while validating the input value.</p>
<ComponentExample code={loadingCode} controlled>
  <InputGroup>
    <InputGroupInput value="checking..." aria-label="Username" />
    <InputGroupAddon align="end">
      <Loader size="sm" />
    </InputGroupAddon>
  </InputGroup>
</ComponentExample>

<h3>Inline Suffix</h3>
<p>Suffix renders text that flows seamlessly next to the typed value — useful for domain inputs like <code>.workers.dev</code>.</p>
<ComponentExample code={suffixCode} controlled>
  <InputGroup label="Subdomain">
    <InputGroupInput aria-label="Subdomain" placeholder="my-site" />
    <InputGroupSuffix>.workers.dev</InputGroupSuffix>
  </InputGroup>
</ComponentExample>

<h3>Sizes</h3>
<p>Four sizes: <code>xs</code>, <code>sm</code>, <code>base</code> (default), and <code>lg</code>. The size applies to the entire group.</p>
<ComponentExample code={sizesCode} controlled>
  <InputGroup size="xs">
    <InputGroupInput placeholder="Extra small" aria-label="Extra small" />
  </InputGroup>
  <InputGroup size="sm">
    <InputGroupInput placeholder="Small" aria-label="Small" />
  </InputGroup>
  <InputGroup>
    <InputGroupInput placeholder="Base (default)" aria-label="Base" />
  </InputGroup>
  <InputGroup size="lg">
    <InputGroupInput placeholder="Large" aria-label="Large" />
  </InputGroup>
</ComponentExample>

<h3>States</h3>
<p>Various input states including error, disabled, and with description. Pass <code>label</code>, <code>error</code>, and <code>description</code> props directly to <code>InputGroup</code>.</p>
<ComponentExample code={statesCode} controlled>
  <InputGroup label="Email" error="Please enter a valid email address">
    <InputGroupInput placeholder="you@example.com" aria-label="Email" value="invalid-email" />
  </InputGroup>
  <InputGroup label="Username" description="3-20 characters, alphanumeric only" disabled>
    <InputGroupInput placeholder="Choose a username" aria-label="Username" />
  </InputGroup>
  <InputGroup label="Nickname" required={false} labelTooltip="Shown on your public profile">
    <InputGroupInput placeholder="What should we call you?" aria-label="Nickname" />
  </InputGroup>
  <InputGroup label="Bio" description="Tell us a little about yourself" error={ { message: "Bio is required", match: true } }>
    <InputGroupInput placeholder="I build things for the web" aria-label="Bio" />
  </InputGroup>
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
