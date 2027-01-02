<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import InlineCopyTextUsage from './demos/inline-copy-text/Usage.svelte';
  import InlineCopyTextResourceRow from './demos/inline-copy-text/ResourceRow.svelte';
  import InlineCopyTextRichContent from './demos/inline-copy-text/RichContent.svelte';
  import usageCode from './demos/inline-copy-text/Usage.svelte?raw';
  import resourceRowCode from './demos/inline-copy-text/ResourceRow.svelte?raw';
  import richContentCode from './demos/inline-copy-text/RichContent.svelte?raw';

  const barrelCode = `import { InlineCopyText } from '@dxd/kumo';`;
  const granularCode = `import { InlineCopyText } from '@dxd/kumo/components/inline-copy-text';`;


</script>

<h1>Inline Copy Text</h1>
<p>Compact, borderless copy control for IDs and other short values displayed inline or inside dense table cells.</p>

<ComponentExample code={usageCode}>
  <InlineCopyTextUsage />
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<p>
  Use <code>InlineCopyText</code> for short identifiers and values in dense interfaces such as table
  cells. Use
  <a href="#clipboard-text" class="text-kumo-link hover:underline">ClipboardText</a>
  when the value should appear in a read-only, input-like field with an always-visible copy button.
</p>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Resource row</h3>
<p>An enclosing Tailwind <code>group</code> can reveal the copy icon when the entire row is hovered or receives focus within.</p>
<ComponentExample code={resourceRowCode}>
  <InlineCopyTextResourceRow />
</ComponentExample>

<h3>Rich content</h3>
<p>String children are copied by default. When the children are not a string, provide the required <code>value</code> prop with the value to copy. <code>InlineCopyText</code> also accepts Text props such as <code>variant</code>, <code>size</code>, <code>bold</code>, <code>truncate</code>, and <code>as</code>; heading variants are not supported.</p>
<ComponentExample code={richContentCode}>
  <InlineCopyTextRichContent />
</ComponentExample>

<h2 id="inline-copy-text-api">API Reference</h2>
<PropsTable component="InlineCopyText" />
