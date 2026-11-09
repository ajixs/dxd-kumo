<script>
  import InlineCopyText from '../custom/InlineCopyText.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const introCode = `<InlineCopyText
  labels={{ copyAction: "Copy database ID", copied: "Database ID copied" }}
>
  f86b3f10-32e9-4db7-ae95-84a1b2c3d4e5
</InlineCopyText>`;
  const barrelCode = `import { InlineCopyText } from '@dxd/kumo';`;
  const granularCode = `import InlineCopyText from '@dxd/kumo/components/inline-copy-text';`;
  const basicCode = `<InlineCopyText
  labels={{ copyAction: "Copy database ID", copied: "Database ID copied" }}
>
  f86b3f10-32e9-4db7-ae95-84a1b2c3d4e5
</InlineCopyText>`;
  const resourceRowCode = `<div className="group flex w-full max-w-xl items-center justify-between gap-4 rounded-lg bg-kumo-base px-4 py-3 ring ring-kumo-line">
  <span className="min-w-0 truncate text-sm text-kumo-default">
    Production database
  </span>
  <InlineCopyText
    labels={{
      copyAction: "Copy database ID",
      copied: "Database ID copied",
    }}
  >
    f86b3f10-32e9-4db7-ae95-84a1b2c3d4e5
  </InlineCopyText>
</div>`;
  const richContentCode = `<InlineCopyText
  value="f86b3f10-32e9-4db7-ae95-84a1b2c3d4e5"
  variant="body"
  labels={{ copyAction: "Copy database ID", copied: "Database ID copied" }}
>
  <span>
    Database ID: <strong>f86b3f10…</strong>
  </span>
</InlineCopyText>`;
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

<h2>Examples</h2>

<h3>Basic</h3>
<ComponentExample code={basicCode}>
  <InlineCopyText
    labels={{ copyAction: 'Copy database ID', copied: 'Database ID copied' }}
  >
    f86b3f10-32e9-4db7-ae95-84a1b2c3d4e5
  </InlineCopyText>
</ComponentExample>

<h3>Resource row</h3>
<p>The copy icon also appears when an enclosing unnamed Tailwind <code>group</code> is hovered, so dense table rows can reveal it without their own hover state.</p>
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
<p>Display rich content while copying its underlying value via the <code>value</code> prop.</p>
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
