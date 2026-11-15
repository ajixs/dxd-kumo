<script>
  import ClipboardText from '../custom/ClipboardText.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const barrelCode = `import { ClipboardText } from '@dxd/kumo';`;
  const granularCode = `import { ClipboardText } from '@dxd/kumo/components/clipboard-text';`;
  const basicCode = `<script>
  import { ClipboardText } from '@dxd/kumo';
<\/script>

<ClipboardText text="0c239dd2" />`;

  const usageCode = `<script>
  import { ClipboardText } from '@dxd/kumo';
<\/script>

<ClipboardText text="Copy this text" />`;

  const maskCode = `<script>
  import { ClipboardText } from '@dxd/kumo';
<\/script>

<div class="w-full max-w-xs">
  <ClipboardText className="w-full" text="sk_live_51H8_abc123" masked />
</div>`;

  const alternateCode = `<script>
  import { ClipboardText } from '@dxd/kumo';
<\/script>

<div class="w-80">
  <ClipboardText
    text="sk_live_***********"
    textToCopy="sk_live_51H8_abc123"
  />
</div>`;

  const longCode = `<script>
  import { ClipboardText } from '@dxd/kumo';
<\/script>

<div class="w-full max-w-md">
  <ClipboardText text="https://example.com/very/long/url/path" />
</div>`;

  const tooltipCode = `<script>
  import { ClipboardText } from '@dxd/kumo';
<\/script>

<div class="w-80">
  <ClipboardText
    text="npx kumo add button"
    tooltip={{ text: 'Copy', copiedText: 'Copied!', side: 'top' }}
  />
</div>`;

  const shortCode = `<script>
  import { ClipboardText } from '@dxd/kumo';
<\/script>

<div class="w-80">
  <ClipboardText text="abc123" />
</div>`;

  const apiKeyCode = `<script>
  import { ClipboardText } from '@dxd/kumo';
<\/script>

<div class="w-80">
  <ClipboardText text="sk_live_51H8..." />
</div>`;
</script>

<h1>Clipboard Text</h1>
<p>A text component with a copy-to-clipboard button.</p>

<ComponentExample code={basicCode}>
  <ClipboardText text="0c239dd2" />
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
<ComponentExample code={maskCode}>
  <div class="w-full max-w-xs">
    <ClipboardText className="w-full" text="sk_live_51H8_abc123" masked />
  </div>
</ComponentExample>

<h3>Copy Alternate Text</h3>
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
