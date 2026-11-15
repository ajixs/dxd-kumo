<script>
  import InlineCopyText from '../custom/InlineCopyText.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const introCode = `<script>
  import { InlineCopyText } from '@dxd/kumo';
<\/script>

<InlineCopyText
  labels={{ copyAction: 'Copy database ID', copied: 'Database ID copied' }}
>
  f86b3f10-32e9-4db7-ae95-84a1b2c3d4e5
</InlineCopyText>`;
  const barrelCode = `import { InlineCopyText } from '@dxd/kumo';`;
  const granularCode = `import { InlineCopyText } from '@dxd/kumo/components/inline-copy-text';`;
  const usageCode = `<script>
  import { InlineCopyText } from '@dxd/kumo';
<\/script>

<InlineCopyText
  labels={{ copyAction: 'Copy database ID', copied: 'Database ID copied' }}
>
  f86b3f10-32e9-4db7-ae95-84a1b2c3d4e5
</InlineCopyText>`;

  const resourceRowCode = `<script>
  import { InlineCopyText } from '@dxd/kumo';
<\/script>

<div class="group flex w-full max-w-xl items-center justify-between gap-4 rounded-lg bg-kumo-base px-4 py-3 ring ring-kumo-line">
  <span class="min-w-0 truncate text-sm text-kumo-default">
    Production database
  </span>
  <InlineCopyText
    labels={{ copyAction: 'Copy database ID', copied: 'Database ID copied' }}
  >
    f86b3f10-32e9-4db7-ae95-84a1b2c3d4e5
  </InlineCopyText>
</div>`;

  const richContentCode = `<script>
  import { InlineCopyText } from '@dxd/kumo';
<\/script>

{#snippet richContent()}
  <span>
    Database ID: <strong>f86b3f10…</strong>
  </span>
{/snippet}

<InlineCopyText
  value="f86b3f10-32e9-4db7-ae95-84a1b2c3d4e5"
  variant="body"
  labels={{ copyAction: 'Copy database ID', copied: 'Database ID copied' }}
  children={richContent}
/>`;
</script>

{#snippet richContent()}
  <span>
    Database ID: <strong>f86b3f10…</strong>
  </span>
{/snippet}

<h1>InlineCopyText</h1>
<p>Compact, borderless copy control for IDs and other short values displayed inline or inside dense table cells.</p>

<ComponentExample code={introCode}>
  <InlineCopyText
    labels={{ copyAction: 'Copy database ID', copied: 'Database ID copied' }}
  >
    f86b3f10-32e9-4db7-ae95-84a1b2c3d4e5
  </InlineCopyText>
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
  <a href="#/components/clipboard-text" class="text-kumo-link hover:underline">ClipboardText</a>
  when the value should appear in a read-only, input-like field with an always-visible copy button.
</p>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Resource row</h3>
<p>An enclosing Tailwind <code>group</code> can reveal the copy icon when the entire row is hovered or receives focus within.</p>
<ComponentExample code={resourceRowCode}>
  <div class="group flex w-full max-w-xl items-center justify-between gap-4 rounded-lg bg-kumo-base px-4 py-3 ring ring-kumo-line">
    <span class="min-w-0 truncate text-sm text-kumo-default">
      Production database
    </span>
    <InlineCopyText
      labels={{ copyAction: 'Copy database ID', copied: 'Database ID copied' }}
    >
      f86b3f10-32e9-4db7-ae95-84a1b2c3d4e5
    </InlineCopyText>
  </div>
</ComponentExample>

<h3>Rich content</h3>
<p>String children are copied by default. When the children are not a string, provide the required <code>value</code> prop with the value to copy. <code>InlineCopyText</code> also accepts Text props such as <code>variant</code>, <code>size</code>, <code>bold</code>, <code>truncate</code>, and <code>as</code>; heading variants are not supported.</p>
<ComponentExample code={richContentCode}>
  <InlineCopyText
    value="f86b3f10-32e9-4db7-ae95-84a1b2c3d4e5"
    variant="body"
    labels={{ copyAction: 'Copy database ID', copied: 'Database ID copied' }}
    children={richContent}
  />
</ComponentExample>

<h2 id="inline-copy-text-api">API Reference</h2>
<PropsTable component="InlineCopyText" />
