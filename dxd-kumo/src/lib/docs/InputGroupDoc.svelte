<script>
  import InputGroup from "../custom/InputGroup.svelte";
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

  const heroCode = `import { useRef, useState } from "react";
import { InputGroup, Loader } from "@cloudflare/kumo";
import { CheckCircleIcon } from "@phosphor-icons/react";

export function InputGroupDemo() {
  const [status, setStatus] = useState("success");
  const [value, setValue] = useState("kumo");
  // typing -> loading (1.5s) -> success check
  return (
    <InputGroup>
      <InputGroup.Input maxLength={20} onChange={handleChange} value={value} />
      <InputGroup.Suffix>.workers.dev</InputGroup.Suffix>
      {status !== "idle" && (
        <InputGroup.Addon align="end">
          {status === "loading" ? <Loader /> : <CheckCircleIcon weight="duotone" />}
        </InputGroup.Addon>
      )}
    </InputGroup>
  );
}`;

  const fieldCode = `import { InputGroup } from "@cloudflare/kumo";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";

export default function Example() {
  return (
    <InputGroup label="Search" description="Find pages, components, and more">
      <InputGroup.Addon>
        <MagnifyingGlassIcon />
      </InputGroup.Addon>
      <InputGroup.Input placeholder="Search..." />
    </InputGroup>
  );
}`;

  const bareCode = `import { InputGroup } from "@cloudflare/kumo";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";

export default function Example() {
  return (
    <InputGroup>
      <InputGroup.Addon>
        <MagnifyingGlassIcon />
      </InputGroup.Addon>
      <InputGroup.Input placeholder="Search..." aria-label="Search" />
    </InputGroup>
  );
}`;

  const iconCode = `<InputGroup>
  <InputGroup.Addon>
    <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/></svg>
  </InputGroup.Addon>
  <InputGroup.Input placeholder="Search..." aria-label="Search" />
</InputGroup>`;

  const textCode = `<InputGroup>
  <InputGroup.Addon>https://</InputGroup.Addon>
  <InputGroup.Input placeholder="example.com" aria-label="Website" />
</InputGroup>
<InputGroup>
  <InputGroup.Input placeholder="100" aria-label="Amount" />
  <InputGroup.Addon align="end">USD</InputGroup.Addon>
</InputGroup>`;

  const buttonCode = `export function InputGroupButtonsDemo() {
  const [show, setShow] = useState(false);
  const [searchValue, setSearchValue] = useState("search");
  return (
    <div className="flex flex-col gap-4">
      <InputGroup className="w-full max-w-3xs">
        <InputGroup.Input
          type={show ? "text" : "password"}
          defaultValue="password"
          aria-label="Password"
        />
        <InputGroup.Addon align="end">
          <InputGroup.Button
            shape="square"
            icon={show ? EyeSlashIcon : EyeIcon}
            aria-label={show ? "Hide password" : "Show password"}
            onClick={() => setShow(!show)}
          />
        </InputGroup.Addon>
      </InputGroup>
      <InputGroup className="w-full max-w-3xs">
        <InputGroup.Addon>
          <MagnifyingGlassIcon />
        </InputGroup.Addon>
        <InputGroup.Input value={searchValue} placeholder="Search" aria-label="Search" />
        {searchValue && (
          <InputGroup.Addon align="end">
            <InputGroup.Button shape="square" icon={XIcon} aria-label="Clear search" />
          </InputGroup.Addon>
        )}
        <InputGroup.Button variant="secondary">Search</InputGroup.Button>
      </InputGroup>
    </div>
  );
}`;

  let btnShow = $state(false);
  let btnSearch = $state("search");

  const tooltipBtnCode = `<InputGroup>
  <InputGroup.Input placeholder="my-worker" aria-label="Worker name" />
  <InputGroup.Addon align="end">
    <InputGroup.Button tooltip="Query language help" aria-label="Query language help">?</InputGroup.Button>
  </InputGroup.Addon>
</InputGroup>`;

  const kbdCode = `<InputGroup>
  <InputGroup.Input placeholder="Search..." aria-label="Search" />
  <InputGroup.Addon align="end"><kbd>⌘K</kbd></InputGroup.Addon>
</InputGroup>`;

  const loadingCode = `<InputGroup>
  <InputGroup.Input value="checking..." aria-label="Username" />
  <InputGroup.Addon align="end">
    <span class="kumo-loader" aria-label="Loading"></span>
  </InputGroup.Addon>
</InputGroup>`;

  const suffixCode = `<InputGroup label="Subdomain">
  <InputGroup.Input aria-label="Subdomain" placeholder="my-site" />
  <InputGroup.Suffix>.workers.dev</InputGroup.Suffix>
</InputGroup>`;

  const sizesCode = `<InputGroup size="xs">
  <InputGroup.Input placeholder="Extra small" aria-label="Extra small" />
</InputGroup>
<InputGroup size="sm">
  <InputGroup.Input placeholder="Small" aria-label="Small" />
</InputGroup>
<InputGroup>
  <InputGroup.Input placeholder="Base (default)" aria-label="Base" />
</InputGroup>
<InputGroup size="lg">
  <InputGroup.Input placeholder="Large" aria-label="Large" />
</InputGroup>`;

  const statesCode = `<InputGroup label="Email" error="Please enter a valid email address">
  <InputGroup.Input placeholder="you@example.com" aria-label="Email" value="invalid-email" />
</InputGroup>
<InputGroup label="Username" description="3-20 characters, alphanumeric only" disabled>
  <InputGroup.Input placeholder="Choose a username" aria-label="Username" />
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
          <span class="kumo-loader" aria-label="Loading"></span>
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
<Snippet code={fieldCode} lang="tsx" />
<h3>Bare InputGroup (Custom Layouts)</h3>
<p>For custom form layouts, use InputGroup without <code>label</code>. Must provide <code>aria-label</code> on <code>InputGroup.Input</code> for accessibility.</p>
<Snippet code={bareCode} lang="tsx" />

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
    <InputGroup>
      <InputGroupInput type={btnShow ? "text" : "password"} value="password" aria-label="Password" />
      <InputGroupAddon align="end">
        <InputGroupButton shape="square" aria-label={btnShow ? "Hide password" : "Show password"} onclick={() => (btnShow = !btnShow)}>
          {#if btnShow}
            <svg width="16" height="16" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.35c18.83-18.83,27.3-37.62,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.26A133.47,133.47,0,0,1,25,128a133.33,133.33,0,0,1,23.07-30.75C70.27,75.19,97.16,64,128,64s57.73,11.19,79.93,33.25A133.46,133.46,0,0,1,231,128C223.78,141.29,192.78,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>
          {:else}
            <svg width="16" height="16" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M128,56C52.56,56,13.55,112.73,111.6a8,8,0,0,0,0,6.4c.54,1.06,9.06,16.94,27.19,32.45L64,200.69A8,8,0,0,0,75.31,212L80,207.31l160-160A8,8,0,0,0,228.69,36ZM128,192c-23.31,0-44.7-6.44-62.72-16.72L119.3,121.26a48.13,48.13,0,0,0,54.44,54.44l10.82-10.82C182.18,179.14,156.7,192,128,192ZM148.69,121.31a32,32,0,0,1-42.38,42.38L93.69,151.07a48,48,0,0,0,67.38-67.38Z"/></svg>
          {/if}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
    <InputGroup>
      <InputGroupAddon>
        <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/></svg>
      </InputGroupAddon>
      <InputGroupInput value={btnSearch} oninput={(e) => (btnSearch = e.target.value)} placeholder="Search" aria-label="Search" />
      {#if btnSearch}
        <InputGroupAddon align="end">
          <InputGroupButton shape="square" aria-label="Clear search" onclick={() => (btnSearch = "")}>
            <svg width="16" height="16" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>
          </InputGroupButton>
        </InputGroupAddon>
      {/if}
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
      <span class="kumo-loader" aria-label="Loading"></span>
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
