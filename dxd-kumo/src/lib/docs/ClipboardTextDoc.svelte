<script>
  import ClipboardText from '../custom/ClipboardText.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const barrelCode = `import { ClipboardText } from '@dxd/kumo';`;
  const granularCode = `import { ClipboardText } from '@dxd/kumo/components/clipboard-text';`;
  const usageCode = `import { ClipboardText } from '@dxd/kumo';

<ClipboardText text="Copy this text" />`;

  const sizesCode = `<ClipboardText text="0c239dd2" size="sm" />
<ClipboardText text="0c239dd2" size="base" />
<ClipboardText text="0c239dd2" size="lg" />`;

  const maskCode = `<ClipboardText
  text="sk_live_51H8_abc123"
  className="w-full"
  masked
/>`;

  const alternateCode = `<ClipboardText
  text="sk_live_***********"
  textToCopy="sk_live_51H8_abc123"
/>`;

  const longCode = `<ClipboardText text="https://example.com/very/long/url/path" />`;

  const tooltipCode = `<ClipboardText
  text="npx kumo add button"
  tooltip={{ text: 'Copy', copiedText: 'Copied!', side: 'top' }}
/>`;

  const shortCode = `<ClipboardText text="abc123" />`;
  const apiKeyCode = `<ClipboardText text="sk_live_51H8..." />`;
</script>

<h1>Clipboard Text</h1>
<p>A text component with a copy-to-clipboard button.</p>

<ComponentExample code={usageCode}>
  <div class="w-80">
    <ClipboardText text="Copy this text" />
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

<h3>Short Text</h3>
<ComponentExample code={shortCode}>
  <div class="w-80">
    <ClipboardText text="abc123" />
  </div>
</ComponentExample>

<h3>API Key</h3>
<ComponentExample code={apiKeyCode}>
  <div class="w-80">
    <ClipboardText text="sk_live_51H8..." />
  </div>
</ComponentExample>

<h3>Masked Value</h3>
<p>Masks a sensitive value until the reveal button is pressed.</p>
<ComponentExample code={maskCode}>
  <div class="w-full max-w-xs">
    <ClipboardText className="w-full" text="sk_live_51H8_abc123" masked />
  </div>
</ComponentExample>

<h3>Copy Alternate Text</h3>
<p>Display one value but copy a different one to the clipboard.</p>
<ComponentExample code={alternateCode}>
  <div class="w-80">
    <ClipboardText
      text="sk_live_***********"
      textToCopy="sk_live_51H8_abc123"
    />
  </div>
</ComponentExample>

<h3>Long Text</h3>
<ComponentExample code={longCode}>
  <div class="w-full max-w-md">
    <ClipboardText text="https://example.com/very/long/url/path" />
  </div>
</ComponentExample>

<h3>Sizes</h3>
<ComponentExample code={sizesCode}>
  <div class="ct-stack">
    <ClipboardText text="0c239dd2" size="sm" />
    <ClipboardText text="0c239dd2" size="base" />
    <ClipboardText text="0c239dd2" size="lg" />
  </div>
</ComponentExample>

<h3>With Tooltip</h3>
<p>Shows "Copy" tooltip on hover, "Copied!" toast on click.</p>
<ComponentExample code={tooltipCode}>
  <div class="w-80">
    <ClipboardText
      text="npx kumo add button"
      tooltip={{ text: 'Copy', copiedText: 'Copied!', side: 'top' }}
    />
  </div>
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="ClipboardText" />

<style>
  .ct-stack {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    width: 100%;
    max-width: 24rem;
  }
</style>
