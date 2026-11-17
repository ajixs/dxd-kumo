<h1>Accessibility</h1>
<p>Learn how to make the most of Kumo's accessibility features and guidelines.</p>

<p>
  Accessibility is a top priority for Kumo. Built on
  <a href="https://base-ui.com/react/overview/accessibility">Base UI</a> (in this
  port, <a href="https://bits-ui.com">bits-ui</a>), Kumo components handle many
  complex accessibility details including ARIA attributes, role attributes,
  pointer interactions, keyboard navigation, and focus management. The goal is to
  provide an accessible user experience out of the box, with intuitive APIs for
  configuration.
</p>

<p>
  This page highlights some of the key accessibility features of Kumo, as well as
  some ways you will need to augment the library, in order to ensure that your
  application is accessible to everyone.
</p>

<h2>Keyboard Navigation</h2>
<p>
  Kumo components adhere to the
  <a href="https://www.w3.org/WAI/ARIA/apg/">WAI-ARIA Authoring Practices</a> to
  provide basic keyboard accessibility out of the box. This is critical for users
  who have difficulty using a pointer device, but it's also important for users
  who prefer navigating with a keyboard or other input mode.
</p>
<p>
  Many components provide support for arrow keys, alphanumeric keys,
  <kbd>Home</kbd>, <kbd>End</kbd>, <kbd>Enter</kbd>, and <kbd>Esc</kbd>.
</p>

<h2>Focus Management</h2>
<p>
  Kumo components manage focus automatically following a user interaction.
  Additionally, some components provide props like <code>initialFocus</code> and
  <code>finalFocus</code>, to configure focus management.
</p>
<!--
  Correction note. `initialFocus` and `finalFocus` do not exist in this package —
  and they do not exist upstream either (grep over original/packages/kumo/src
  finds zero occurrences). Copying the sentence verbatim would send a reader
  looking for props that were never implemented. The upstream sentence is kept so
  the page still matches the reference, and the real API is named below it.
-->
<div class="my-4 rounded-md border border-kumo-line bg-kumo-control p-4 text-sm text-kumo-subtle">
  <strong class="text-kumo-default">Note for this port:</strong> <code>initialFocus</code>
  and <code>finalFocus</code> are not implemented in this package — they are not
  implemented upstream either. Focus management here comes from bits-ui, and the
  focus-related props that do exist are:
  <ul class="mt-2 list-disc pl-5">
    <li><code>Tabs</code>: <code>activateOnFocus</code> — selecting a tab on arrow-key focus</li>
    <li><code>Sidebar</code>: <code>shouldRestoreFocus</code> — returning focus after the mobile sheet closes</li>
    <li><code>Toolbar</code>: <code>focusableWhenDisabled</code> — keeping a disabled control in the arrow-key order</li>
  </ul>
</div>
<p>
  While Kumo components manage focus, it's the developer's responsibility to
  visually indicate focus. This is typically handled by styling the
  <code>:focus</code> or <code>:focus-visible</code> CSS pseudo-classes.
  <a href="https://www.w3.org/WAI/WCAG21/Understanding/focus-visible.html">
    WCAG provides guidelines on focus appearance
  </a>.
</p>

<h2>Color Contrast</h2>
<p>
  When styling elements, it's important to meet the minimum requirements for
  color contrast between each foreground element and its corresponding
  background element. Unless your application has strict requirements around
  compliance with current standards, consider adhering to
  <a href="https://www.myndex.com/APCA/">APCA</a>, which is slated to become the
  new standard in WCAG 3.
</p>

<h2>Accessible Labels</h2>
<p>
  Kumo provides components like <code>Field</code>, <code>Input</code>, and
  <code>Checkbox</code> to automatically associate form controls. Additionally,
  you can use the native HTML <code>&lt;label&gt;</code> element to provide
  context to corresponding inputs.
</p>
<p>
  Most applications will present custom controls that require accessible names
  provided by markup features such as <code>alt</code>, <code>aria-label</code>
  or <code>aria-labelledby</code>.
  <a href="https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/">
    WAI-ARIA provides guidelines on providing accessible names to custom controls
  </a>.
</p>

<h2>Testing</h2>
<p>
  Kumo components, built on Base UI (bits-ui here), are tested on a broad
  spectrum of browsers, devices, platforms, screen readers, and environments to
  ensure accessibility across different user contexts.
</p>
<!--
  Correction note. The paragraph above describes Cloudflare's testing of the
  React library. This port has not been tested on that spectrum, and claiming it
  would be false. What this package actually verifies is listed instead.
-->
<div class="my-4 rounded-md border border-kumo-line bg-kumo-control p-4 text-sm text-kumo-subtle">
  <strong class="text-kumo-default">Note for this port:</strong> the paragraph above
  describes the testing done on the upstream React library. This package has not been
  tested across that spectrum. What it does verify:
  <ul class="mt-2 list-disc pl-5">
    <li>
      A jsdom suite that renders every component and asserts roles, accessible names,
      <code>aria-*</code> state, and keyboard handlers.
    </li>
    <li>
      A real-browser layout pass (<code>npm run test:layout</code>) over the documented
      routes at 320, 390, 1023, 1024 and 1280px, which also fails on runtime errors.
    </li>
    <li>
      Manual keyboard and screen-reader checks while auditing each component page.
    </li>
  </ul>
  <p class="mt-2">
    It has <strong>not</strong> been tested with JAWS, NVDA, VoiceOver or TalkBack, on
    iOS or Android, or on Firefox and Safari. Treat the accessibility support as
    "verified in Chromium plus structural checks", not as certified.
  </p>
</div>

<hr />

<p>
  For more detailed information about the accessibility features provided by
  Base UI, visit the
  <a href="https://base-ui.com/react/overview/accessibility">
    official accessibility documentation
  </a>.
</p>

<style>
  kbd {
    display: inline-block;
    padding: 1px 6px;
    border: 1px solid var(--color-kumo-line);
    border-radius: 4px;
    background: var(--color-kumo-base);
    font-family: var(--font-mono, ui-monospace, monospace);
    font-size: 0.85em;
  }
</style>
