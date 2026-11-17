<script>
  import Surface from '../custom/Surface.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const barrelCode = `import { Surface } from '@dxd/kumo';`;
  const granularCode = `import { Surface } from '@dxd/kumo/components/surface';`;
  const usageCode = `<script>
  import { Surface } from '@dxd/kumo';
<\/script>

<Surface class="rounded-lg p-4">Card content</Surface>`;
  const colorsCode = `<script>
  import { Surface } from '@dxd/kumo';
<\/script>

<Surface color="primary" class="rounded-lg p-4">Primary</Surface>
<Surface color="secondary" class="rounded-lg p-4">Secondary</Surface>`;
  const renderCode = `<script>
  import { Surface } from '@dxd/kumo';
<\/script>

<Surface render={sectionSnippet} class="rounded-lg p-6">
  Section content
</Surface>

{#snippet sectionSnippet({ className })}
  <section class={className}>Section content</section>
{/snippet}`;
  const migrateCode = `<script>
  // Before — Surface is the deprecated single-layer card.
  import { Surface } from '@dxd/kumo';
  // After — LayerCard is the replacement.
  import { LayerCard } from '@dxd/kumo';
<\/script>

<Surface class="rounded-lg p-4">Card content</Surface>

<LayerCard class="rounded-lg p-4">Card content</LayerCard>`;
</script>

<h1>Surface</h1>
<p>Single-layer card container. Deprecated — use <code>LayerCard</code> instead.</p>

<h2>Basic Usage</h2>
<ComponentExample code={usageCode} controlled>
  <Surface class="rounded-lg p-4">Card content</Surface>
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Examples</h2>

<h3>Color variants</h3>
<p>
  <strong>Note for this port:</strong> <code>color="primary"</code> and
  <code>color="secondary"</code> render identically. Both variants map to an
  empty class string in <code>surface-variants.js</code>, and the reference
  implementation does the same, so the two boxes below differ only in their
  <code>data-surface-color</code> attribute. Do not rely on <code>color</code>
  to change the background.
</p>
<ComponentExample code={colorsCode} controlled>
  <Surface color="primary" class="rounded-lg p-4">Primary</Surface>
  <Surface color="secondary" class="rounded-lg p-4">Secondary</Surface>
</ComponentExample>

<h3>Custom element</h3>
<p>Use the <code>render</code> snippet to swap the root element. The deprecated <code>as</code> prop from the React version has no Svelte equivalent.</p>
<Snippet code={renderCode} lang="svelte" />

<h2>Migration</h2>
<p>Surface is a compatibility wrapper. New code should use <code>LayerCard</code> directly.</p>
<Snippet code={migrateCode} lang="svelte" />

<h2>API Reference</h2>
<PropsTable component="Surface" />
