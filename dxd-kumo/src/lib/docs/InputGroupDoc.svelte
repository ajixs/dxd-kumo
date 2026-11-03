<script>
  import InputGroup from "../custom/InputGroup.svelte";
  import Loader from "../custom/Loader.svelte";
  import InputGroupAddon from "../custom/InputGroupAddon.svelte";
  import InputGroupButton from "../custom/InputGroupButton.svelte";
  import InputGroupInput from "../custom/InputGroupInput.svelte";
  import InputGroupSuffix from "../custom/InputGroupSuffix.svelte";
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
  import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupSuffix, Loader } from "@dxd/kumo";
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
        <!-- CheckCircle icon -->
      {/if}
    </InputGroupAddon>
  {/if}
</InputGroup>`;

  const fieldCode = `<script>
  import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupSuffix, Loader } from "@dxd/kumo";
<\/script>

<InputGroup label="Search" description="Find pages, components, and more">
  <InputGroupAddon>
    <svg><!-- magnifier icon --></svg>
  </InputGroupAddon>
  <InputGroupInput placeholder="Search..." />
</InputGroup>`;

  const bareCode = `<script>
  import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupSuffix, Loader } from "@dxd/kumo";
<\/script>

<InputGroup>
  <InputGroupAddon>
    <svg><!-- magnifier icon --></svg>
  </InputGroupAddon>
  <InputGroupInput placeholder="Search..." aria-label="Search" />
</InputGroup>`;

  const iconCode = `<InputGroup>
  <InputGroupAddon>
    <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/></svg>
  </InputGroupAddon>
  <InputGroupInput placeholder="Search..." aria-label="Search" />
</InputGroup>`;

  const textCode = `<InputGroup>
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

  const tooltipBtnCode = `<InputGroup>
  <InputGroupInput placeholder="my-worker" aria-label="Worker name" />
  <InputGroupAddon align="end">
    <InputGroupButton tooltip="Query language help" aria-label="Query language help">?</InputGroupButton>
  </InputGroupAddon>
</InputGroup>`;

  const kbdCode = `<InputGroup>
  <InputGroupInput placeholder="Search..." aria-label="Search" />
  <InputGroupAddon align="end"><kbd>⌘K</kbd></InputGroupAddon>
</InputGroup>`;

  const loadingCode = `<InputGroup>
  <InputGroupInput value="checking..." aria-label="Username" />
  <InputGroupAddon align="end">
    <Loader size="sm" />
  </InputGroupAddon>
</InputGroup>`;

  const suffixCode = `<InputGroup label="Subdomain">
  <InputGroupInput aria-label="Subdomain" placeholder="my-site" />
  <InputGroupSuffix>.workers.dev</InputGroupSuffix>
</InputGroup>`;

  const sizesCode = `<InputGroup size="xs">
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

  const statesCode = `<InputGroup label="Email" error="Please enter a valid email address">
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

<h1>InputGroup</h1>
<p>Compose inputs with addons, icons, buttons, and text for rich form fields.</p>

<ComponentExample code={heroCode}>
  <InputGroup>
    <InputGroupInput maxlength={20} value={heroValue} oninput={heroOnInput} aria-label="Subdomain" />
    <InputGroupSuffix>.workers.dev</InputGroupSuffix>
    {#if heroStatus !== "idle"}
      <InputGroupAddon align="end">
        {#if heroStatus === "loading"}
          <Loader size="sm" />
        {:else}
          <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor" class="text-kumo-success" aria-hidden="true"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z"/></svg>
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
<ComponentExample code={iconCode}>
  <InputGroup>
    <InputGroupAddon>
      <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/></svg>
    </InputGroupAddon>
    <InputGroupInput placeholder="Search..." aria-label="Search" />
  </InputGroup>
</ComponentExample>

<h3>Text</h3>
<p>Use Addon to place text prefixes or suffixes alongside the input.</p>
<ComponentExample code={textCode}>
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
<ComponentExample code={buttonCode}>
  <div class="flex flex-col gap-4">
    <InputGroup class="w-full max-w-3xs">
      <InputGroupInput type={btnShow ? "text" : "password"} value="password" aria-label="Password" />
      <InputGroupAddon align="end">
        <InputGroupButton shape="square" aria-label={btnShow ? "Hide password" : "Show password"} onclick={() => (btnShow = !btnShow)}>
          {#if btnShow}
            <svg width="16" height="16" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.35c18.83-18.83,27.3-37.62,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.26A133.47,133.47,0,0,1,25,128a133.33,133.33,0,0,1,23.07-30.75C70.27,75.19,97.16,64,128,64s57.73,11.19,79.93,33.25A133.46,133.46,0,0,1,231,128C223.78,141.29,192.78,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>
          {:else}
            <svg width="16" height="16" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>
          {/if}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
    <InputGroup class="w-full max-w-3xs">
      <InputGroupAddon>
        <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/></svg>
      </InputGroupAddon>
      <InputGroupInput value={btnSearch} oninput={(e) => (btnSearch = e.target.value)} placeholder="Search" aria-label="Search" />
      <InputGroupAddon align="end" class="pr-1" style={btnSearch ? "" : "visibility: hidden;"}>
        <InputGroupButton shape="square" aria-label="Clear search" onclick={() => (btnSearch = "")}>
            <svg width="16" height="16" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>
          </InputGroupButton>
        </InputGroupAddon>
      <InputGroupButton variant="secondary">Search</InputGroupButton>
    </InputGroup>
  </div>
</ComponentExample>

<h3>Button with Tooltip</h3>
<p>Pass a <code>tooltip</code> prop to <code>InputGroup.Button</code> to show a tooltip on hover. When no explicit <code>aria-label</code> is provided, the button derives it from a string tooltip value.</p>
<ComponentExample code={tooltipBtnCode}>
  <InputGroup>
    <InputGroupInput placeholder="my-worker" aria-label="Worker name" />
    <InputGroupAddon align="end">
      <InputGroupButton tooltip="Query language help" aria-label="Query language help">?</InputGroupButton>
    </InputGroupAddon>
  </InputGroup>
</ComponentExample>

<h3>Kbd</h3>
<p>Place a keyboard shortcut hint inside an end Addon.</p>
<ComponentExample code={kbdCode}>
  <InputGroup>
    <InputGroupInput placeholder="Search..." aria-label="Search" />
    <InputGroupAddon align="end"><kbd>⌘K</kbd></InputGroupAddon>
  </InputGroup>
</ComponentExample>

<h3>Loading</h3>
<p>Place a Loader inside an end Addon as a status indicator while validating the input value.</p>
<ComponentExample code={loadingCode}>
  <InputGroup>
    <InputGroupInput value="checking..." aria-label="Username" />
    <InputGroupAddon align="end">
      <Loader size="sm" />
    </InputGroupAddon>
  </InputGroup>
</ComponentExample>

<h3>Inline Suffix</h3>
<p>Suffix renders text that flows seamlessly next to the typed value — useful for domain inputs like <code>.workers.dev</code>.</p>
<ComponentExample code={suffixCode}>
  <InputGroup label="Subdomain">
    <InputGroupInput aria-label="Subdomain" placeholder="my-site" />
    <InputGroupSuffix>.workers.dev</InputGroupSuffix>
  </InputGroup>
</ComponentExample>

<h3>Sizes</h3>
<p>Four sizes: <code>xs</code>, <code>sm</code>, <code>base</code> (default), and <code>lg</code>. The size applies to the entire group.</p>
<ComponentExample code={sizesCode}>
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
<ComponentExample code={statesCode}>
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

<h2>Accessibility</h2>
<h3>Label Requirement</h3>
<p>InputGroup requires an accessible name via <code>label</code> prop, <code>aria-label</code>, or <code>aria-labelledby</code> on InputGroup.Input.</p>
<h3>Group Role</h3>
<p>InputGroup automatically renders with <code>role="group"</code>, which semantically associates the input with its addons for assistive technologies.</p>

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
