<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import ClipboardTextBasic from './demos/clipboard-text/Basic.svelte';
  import ClipboardTextShortText from './demos/clipboard-text/ShortText.svelte';
  import ClipboardTextApiKey from './demos/clipboard-text/ApiKey.svelte';
  import ClipboardTextMaskedValue from './demos/clipboard-text/MaskedValue.svelte';
  import ClipboardTextAlternateText from './demos/clipboard-text/AlternateText.svelte';
  import ClipboardTextLongText from './demos/clipboard-text/LongText.svelte';
  import ClipboardTextWithTooltip from './demos/clipboard-text/WithTooltip.svelte';
  import basicCode from './demos/clipboard-text/Basic.svelte?raw';
  import shortCode from './demos/clipboard-text/ShortText.svelte?raw';
  import apiKeyCode from './demos/clipboard-text/ApiKey.svelte?raw';
  import maskCode from './demos/clipboard-text/MaskedValue.svelte?raw';
  import alternateCode from './demos/clipboard-text/AlternateText.svelte?raw';
  import longCode from './demos/clipboard-text/LongText.svelte?raw';
  import tooltipCode from './demos/clipboard-text/WithTooltip.svelte?raw';

  const barrelCode = `import { ClipboardText } from '@dxd/kumo';`;
  const granularCode = `import { ClipboardText } from '@dxd/kumo/components/clipboard-text';`;

  const usageCode = `<script>
  import { ClipboardText } from '@dxd/kumo';
<\/script>

<ClipboardText text="Copy this text" />`;






</script>

<h1>Clipboard Text</h1>
<p>A text component with a copy-to-clipboard button.</p>

<ComponentExample code={basicCode}>
  <ClipboardTextBasic />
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
  <ClipboardTextShortText />
</ComponentExample>

<h3>API Key</h3>
<ComponentExample code={apiKeyCode}>
  <ClipboardTextApiKey />
</ComponentExample>

<h3>Masked Value</h3>
<ComponentExample code={maskCode}>
  <ClipboardTextMaskedValue />
</ComponentExample>

<h3>Copy Alternate Text</h3>
<ComponentExample code={alternateCode}>
  <ClipboardTextAlternateText />
</ComponentExample>

<h3>Long Text</h3>
<ComponentExample code={longCode}>
  <ClipboardTextLongText />
</ComponentExample>

<h3>With Tooltip</h3>
<p>Shows "Copy" tooltip on hover, "Copied!" toast on click.</p>
<ComponentExample code={tooltipCode}>
  <ClipboardTextWithTooltip />
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="ClipboardText" />
