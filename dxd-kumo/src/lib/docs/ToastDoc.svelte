<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import ToastBasic from './demos/toast/Basic.svelte';
  import ToastTitleOnly from './demos/toast/TitleOnly.svelte';
  import ToastDescriptionOnly from './demos/toast/DescriptionOnly.svelte';
  import ToastSuccess from './demos/toast/Success.svelte';
  import ToastMultiple from './demos/toast/Multiple.svelte';
  import ToastDeduplicated from './demos/toast/Deduplicated.svelte';
  import ToastFunctionalUpdate from './demos/toast/FunctionalUpdate.svelte';
  import ToastError from './demos/toast/Error.svelte';
  import ToastWarning from './demos/toast/Warning.svelte';
  import ToastInfo from './demos/toast/Info.svelte';
  import ToastCustomContent from './demos/toast/CustomContent.svelte';
  import ToastActions from './demos/toast/Actions.svelte';
  import ToastPromise from './demos/toast/Promise.svelte';
  import basicCode from './demos/toast/Basic.svelte?raw';
  import titleOnlyCode from './demos/toast/TitleOnly.svelte?raw';
  import descriptionOnlyCode from './demos/toast/DescriptionOnly.svelte?raw';
  import successCode from './demos/toast/Success.svelte?raw';
  import multipleCode from './demos/toast/Multiple.svelte?raw';
  import deduplicatedCode from './demos/toast/Deduplicated.svelte?raw';
  import functionalUpdateCode from './demos/toast/FunctionalUpdate.svelte?raw';
  import errorCode from './demos/toast/Error.svelte?raw';
  import warningCode from './demos/toast/Warning.svelte?raw';
  import infoCode from './demos/toast/Info.svelte?raw';
  import customContentCode from './demos/toast/CustomContent.svelte?raw';
  import actionsCode from './demos/toast/Actions.svelte?raw';
  import promiseCode from './demos/toast/Promise.svelte?raw';

  const barrelCode = `import { Toasty, useKumoToastManager } from "@dxd/kumo";`;
  const granularCode = `import { Toasty, useKumoToastManager } from "@dxd/kumo/components/toast";`;

  const usageCode = `<script>
  import { Toasty, createKumoToastManager, Button } from "@dxd/kumo";

  const toastManager = createKumoToastManager();
<\/script>

<Toasty {toastManager}>
  <Button
    onclick={() =>
      toastManager.add({
        title: "Success!",
        description: "Your changes have been saved.",
      })
    }
  >
    Save changes
  </Button>
  <!-- Rest of your app -->
</Toasty>`;

  const setupCode = `<script>
  // In your app root or layout
  import { Toasty } from "@dxd/kumo";

  let { children } = $props();
<\/script>

<Toasty>
  {@render children?.()}
</Toasty>`;

</script>

<h1>Toast</h1>
<p>A notification system for displaying brief, non-intrusive messages to users.</p>

<!-- Hero Demo -->
<ComponentExample code={basicCode}>
  <ToastBasic />
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<p>
  The toast system consists of two parts: the <code>Toasty</code> provider component and the
  toast manager for triggering toasts. Use <code>createKumoToastManager()</code> for explicit control,
  or <code>useKumoToastManager()</code> inside a <code>Toasty</code> tree.
</p>
<Snippet code={usageCode} lang="svelte" />

<h2>Setup</h2>
<p>
  Wrap your application (or a section of it) with the <code>Toasty</code> provider. This sets up
  the toast context and renders the toast viewport.
</p>
<Snippet code={setupCode} lang="svelte" />

<h2>Examples</h2>

<h3>Title and Description</h3>
<p>A complete toast with both title and description.</p>
<ComponentExample code={basicCode}>
  <ToastBasic />
</ComponentExample>

<h3>Title Only</h3>
<p>A simple toast with just a title for brief messages.</p>
<ComponentExample code={titleOnlyCode}>
  <ToastTitleOnly />
</ComponentExample>

<h3>Description Only</h3>
<p>A toast with only a description for more detailed messages.</p>
<ComponentExample code={descriptionOnlyCode}>
  <ToastDescriptionOnly />
</ComponentExample>

<h3>Success Variant</h3>
<p>Use the success variant for confirmations and positive outcomes.</p>
<ComponentExample code={successCode}>
  <ToastSuccess />
</ComponentExample>

<h3>Multiple Toasts</h3>
<p>Multiple toasts stack and animate smoothly.</p>
<ComponentExample code={multipleCode}>
  <ToastMultiple />
</ComponentExample>

<h3>Deduplicated Toast</h3>
<p>
  Give repeated notifications a stable <code>id</code> to keep one toast on screen. Click quickly:
  each trigger bumps the current toast instead of stacking another copy.
</p>
<ComponentExample code={deduplicatedCode}>
  <ToastDeduplicated />
</ComponentExample>

<h3>Functional Updates</h3>
<p>
  Update a toast in place from its current state. This example changes the deployment toast to
  success after it is created.
</p>
<ComponentExample code={functionalUpdateCode}>
  <ToastFunctionalUpdate />
</ComponentExample>

<h3>Error Variant</h3>
<p>Use the error variant for critical issues that need attention.</p>
<ComponentExample code={errorCode}>
  <ToastError />
</ComponentExample>

<h3>Warning Variant</h3>
<p>Use the warning variant for cautionary messages.</p>
<ComponentExample code={warningCode}>
  <ToastWarning />
</ComponentExample>

<h3>Info Variant</h3>
<p>Use the info variant for neutral informational messages.</p>
<ComponentExample code={infoCode}>
  <ToastInfo />
</ComponentExample>

<h3>Custom Content</h3>
<p>Use the content prop to render completely custom toast content.</p>
<ComponentExample code={customContentCode}>
  <ToastCustomContent />
</ComponentExample>

<h3>Action Buttons</h3>
<p>Add action buttons to toasts for user interaction.</p>
<ComponentExample code={actionsCode}>
  <ToastActions />
</ComponentExample>

<h3>Promise</h3>
<p>Use the promise method to show loading, success, and error states automatically.</p>
<ComponentExample code={promiseCode}>
  <ToastPromise />
</ComponentExample>

<h2>API Reference</h2>
<h3>Toasty</h3>
<p>The provider component that wraps your app and manages the toast system.</p>
<PropsTable component="Toasty" />

<h3>useKumoToastManager()</h3>
<p>A hook that returns the toast manager for creating toasts.</p>
<Snippet
  code={`const toastManager = useKumoToastManager();

// Add a toast
toastManager.add(options);

// Update from the current toast state
toastManager.update(toastId, (toast) => ({
  description: \`Updated after \${toast.timeout ?? 5000}ms\`,
}));

// Promise-based toast
toastManager.promise(asyncFn(), {
  loading: options,
  success: (data) => options,
  error: (err) => options,
});`}
  lang="js"
/>

<h3>Toast Options</h3>
<p>Options passed to <code>toastManager.add()</code> and promise handlers.</p>
<div class="not-prose overflow-x-auto">
  <table class="w-full text-left text-sm">
    <thead>
      <tr class="border-b border-kumo-hairline">
        <th class="py-3 pr-4 font-semibold">Prop</th>
        <th class="py-3 pr-4 font-semibold">Type</th>
        <th class="py-3 pr-4 font-semibold">Default</th>
        <th class="py-3 font-semibold">Description</th>
      </tr>
    </thead>
    <tbody class="text-kumo-subtle">
      <tr class="border-b border-kumo-hairline">
        <td class="py-3 pr-4 font-mono text-kumo-default">title</td>
        <td class="py-3 pr-4 font-mono">string</td>
        <td class="py-3 pr-4">—</td>
        <td class="py-3">The toast title displayed prominently.</td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="py-3 pr-4 font-mono text-kumo-default">description</td>
        <td class="py-3 pr-4 font-mono">string</td>
        <td class="py-3 pr-4">—</td>
        <td class="py-3">Secondary text displayed below the title.</td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="py-3 pr-4 font-mono text-kumo-default">variant</td>
        <td class="py-3 pr-4 font-mono">
          "default" | "success" | "error" | "warning" | "info"
        </td>
        <td class="py-3 pr-4 font-mono">"default"</td>
        <td class="py-3">Visual style of the toast.</td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="py-3 pr-4 font-mono text-kumo-default">content</td>
        <td class="py-3 pr-4 font-mono">Snippet</td>
        <td class="py-3 pr-4">—</td>
        <td class="py-3">
          Custom content to render inside the toast. Overrides title and description.
        </td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="py-3 pr-4 font-mono text-kumo-default">actions</td>
        <td class="py-3 pr-4 font-mono">ButtonProps[]</td>
        <td class="py-3 pr-4">—</td>
        <td class="py-3">Array of button props to render as action buttons.</td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="py-3 pr-4 font-mono text-kumo-default">timeout</td>
        <td class="py-3 pr-4 font-mono">number</td>
        <td class="py-3 pr-4 font-mono">5000</td>
        <td class="py-3">
          Time in milliseconds before the toast auto-dismisses.
        </td>
      </tr>
    </tbody>
  </table>
</div>
