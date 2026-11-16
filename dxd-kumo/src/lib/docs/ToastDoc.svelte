<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import ToastBasicDemo from './toast-demos/ToastBasicDemo.svelte';
  import ToastTitleOnlyDemo from './toast-demos/ToastTitleOnlyDemo.svelte';
  import ToastDescriptionOnlyDemo from './toast-demos/ToastDescriptionOnlyDemo.svelte';
  import ToastSuccessDemo from './toast-demos/ToastSuccessDemo.svelte';
  import ToastMultipleDemo from './toast-demos/ToastMultipleDemo.svelte';
  import ToastDeduplicatedDemo from './toast-demos/ToastDeduplicatedDemo.svelte';
  import ToastFunctionalUpdateDemo from './toast-demos/ToastFunctionalUpdateDemo.svelte';
  import ToastErrorDemo from './toast-demos/ToastErrorDemo.svelte';
  import ToastWarningDemo from './toast-demos/ToastWarningDemo.svelte';
  import ToastInfoDemo from './toast-demos/ToastInfoDemo.svelte';
  import ToastCustomContentDemo from './toast-demos/ToastCustomContentDemo.svelte';
  import ToastActionsDemo from './toast-demos/ToastActionsDemo.svelte';
  import ToastPromiseDemo from './toast-demos/ToastPromiseDemo.svelte';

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

  const basicCode = `toastManager.add({
  title: "Toast created",
  description: "This is a toast notification.",
});`;
  const titleOnlyCode = `toastManager.add({
  title: "Settings saved",
});`;
  const descriptionOnlyCode = `toastManager.add({
  description: "Your changes have been saved successfully.",
});`;
  const successCode = `toastManager.add({
  title: "Deployed successfully",
  description: "Your Worker is now live.",
  variant: "success",
});`;
  const multipleCode = `toastManager.add({
  title: "First toast",
  description: "This is the first notification.",
});
setTimeout(() => {
  toastManager.add({
    title: "Second toast",
    description: "This is the second notification.",
  });
}, 500);
setTimeout(() => {
  toastManager.add({
    title: "Third toast",
    description: "This is the third notification.",
  });
}, 1000);`;
  const deduplicatedCode = `toastManager.add({
  id: "deduplicated-toast",
  title: "Connection lost",
  description:
    "Click again: this toast bumps instead of stacking a copy.",
});`;
  const functionalUpdateCode = `const id = toastManager.add({
  id: "functional-update",
  title: "Deploying Worker",
  description: "Uploading your changes.",
  variant: "info",
  data: { deployment: "in progress" },
});

setTimeout(() => {
    toastManager.update(id, (toast) => ({
      title: "Worker deployed",
      description: \`Deployment was \${toast.data.deployment}.\`,
      variant: "success",
    }));
}, 1200);`;
  const errorCode = `toastManager.add({
  title: "Deployment failed",
  description: "Unable to connect to the server.",
  variant: "error",
});`;
  const warningCode = `toastManager.add({
  title: "Rate limit warning",
  description: "You're approaching your API quota.",
  variant: "warning",
});`;
  const infoCode = `toastManager.add({
  title: "New version available",
  description: "Kumo v4.2 includes performance improvements.",
  variant: "info",
});`;
  const customContentCode = `<script>
  import { Toasty, createKumoToastManager, Button, Icon, Link } from "@dxd/kumo";

  const toastManager = createKumoToastManager();
<\/script>

{#snippet toastContent()}
  <div class="flex items-center gap-2">
    <Icon name="check-circle" class="h-4 w-4 text-kumo-success" />
    <span><Link href="/">my-first-worker</Link> created!</span>
  </div>
{/snippet}

<Toasty {toastManager}>
  <Button
    onclick={() =>
      toastManager.add({
        timeout: 0,
        content: toastContent,
      })
    }
  >
    Show custom content
  </Button>
</Toasty>`;
  const actionsCode = `toastManager.add({
  title: "Need help?",
  description: "Get assistance with your deployment.",
  actions: [
    {
      children: "Support",
      variant: "secondary",
      onClick: () => console.log("Support clicked"),
    },
    {
      children: "Ask AI",
      variant: "primary",
      onClick: () => console.log("Ask AI clicked"),
    },
  ],
});`;
  const promiseCode = `toastManager.promise(simulateDeployment(), {
  loading: {
    title: "Deploying...",
    description: "Please wait while we deploy your Worker.",
  },
  success: (data) => ({
    title: "Deployed!",
    description: \`Worker "\${data.name}" is now live.\`,
  }),
  error: (err) => ({
    title: "Deployment failed",
    description: err.message,
    variant: "error",
  }),
});`;
</script>

<h1>Toast</h1>
<p>A notification system for displaying brief, non-intrusive messages to users.</p>

<!-- Hero Demo -->
<ComponentExample code={basicCode}>
  <ToastBasicDemo />
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<p>
  The toast system consists of two parts: the <code>Toasty</code> provider component and the
  <code>useKumoToastManager()</code> hook for triggering toasts.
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
  <ToastBasicDemo />
</ComponentExample>

<h3>Title Only</h3>
<p>A simple toast with just a title for brief messages.</p>
<ComponentExample code={titleOnlyCode}>
  <ToastTitleOnlyDemo />
</ComponentExample>

<h3>Description Only</h3>
<p>A toast with only a description for more detailed messages.</p>
<ComponentExample code={descriptionOnlyCode}>
  <ToastDescriptionOnlyDemo />
</ComponentExample>

<h3>Success Variant</h3>
<p>Use the success variant for confirmations and positive outcomes.</p>
<ComponentExample code={successCode}>
  <ToastSuccessDemo />
</ComponentExample>

<h3>Multiple Toasts</h3>
<p>Multiple toasts stack and animate smoothly. Hover over the stack to expand them.</p>
<ComponentExample code={multipleCode}>
  <ToastMultipleDemo />
</ComponentExample>

<h3>Deduplicated Toast</h3>
<p>
  Give repeated notifications a stable <code>id</code> to keep one toast on screen. Click quickly:
  each trigger bumps the current toast instead of stacking another copy.
</p>
<ComponentExample code={deduplicatedCode}>
  <ToastDeduplicatedDemo />
</ComponentExample>

<h3>Functional Updates</h3>
<p>
  Update a toast in place from its current state. This example changes the deployment toast to
  success after it is created.
</p>
<ComponentExample code={functionalUpdateCode}>
  <ToastFunctionalUpdateDemo />
</ComponentExample>

<h3>Error Variant</h3>
<p>Use the error variant for critical issues that need attention.</p>
<ComponentExample code={errorCode}>
  <ToastErrorDemo />
</ComponentExample>

<h3>Warning Variant</h3>
<p>Use the warning variant for cautionary messages.</p>
<ComponentExample code={warningCode}>
  <ToastWarningDemo />
</ComponentExample>

<h3>Info Variant</h3>
<p>Use the info variant for neutral informational messages.</p>
<ComponentExample code={infoCode}>
  <ToastInfoDemo />
</ComponentExample>

<h3>Custom Content</h3>
<p>Use the content prop to render completely custom toast content.</p>
<ComponentExample code={customContentCode}>
  <ToastCustomContentDemo />
</ComponentExample>

<h3>Action Buttons</h3>
<p>Add action buttons to toasts for user interaction.</p>
<ComponentExample code={actionsCode}>
  <ToastActionsDemo />
</ComponentExample>

<h3>Promise</h3>
<p>Use the promise method to show loading, success, and error states automatically.</p>
<ComponentExample code={promiseCode}>
  <ToastPromiseDemo />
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
