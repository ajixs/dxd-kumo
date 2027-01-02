<script>
  import Snippet from './Snippet.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import SkeletonLineDefault from './demos/skeleton-line/Default.svelte';
  import SkeletonLineCustomWidths from './demos/skeleton-line/CustomWidths.svelte';
  import SkeletonLineCustomHeight from './demos/skeleton-line/CustomHeight.svelte';
  import SkeletonLineBlockHeight from './demos/skeleton-line/BlockHeight.svelte';
  import SkeletonLineCardLoadingState from './demos/skeleton-line/CardLoadingState.svelte';
  import defaultCode from './demos/skeleton-line/Default.svelte?raw';
  import widthCode from './demos/skeleton-line/CustomWidths.svelte?raw';
  import heightCode from './demos/skeleton-line/CustomHeight.svelte?raw';
  import blockHeightCode from './demos/skeleton-line/BlockHeight.svelte?raw';
  import cardCode from './demos/skeleton-line/CardLoadingState.svelte?raw';

  const barrelCode = `import { SkeletonLine } from '@dxd/kumo';`;
</script>

<h1>Skeleton Line</h1>
<p>A skeleton loading placeholder for text content.</p>

<ComponentExample code={defaultCode}>
  <SkeletonLineDefault />
</ComponentExample>

<h2>Installation</h2>
<Snippet code={barrelCode} lang="js" />

<h2>Custom Widths</h2>
<p>Control the randomized width range for more natural-looking skeletons.</p>
<ComponentExample code={widthCode}>
  <SkeletonLineCustomWidths />
</ComponentExample>

<h2>Custom Height</h2>
<p>
  Override the default height using Tailwind utility classes via <code>class</code>.
  The default height is <code>0.5rem</code>.
</p>
<ComponentExample code={heightCode}>
  <SkeletonLineCustomHeight />
</ComponentExample>

<h2>Block Height</h2>
<p>
  Use <code>blockHeight</code> to set the height of a container that vertically centers
  the skeleton line. Useful when replacing text of a known line height. Accepts a number
  (treated as <code>px</code>) or any CSS string value.
</p>
<ComponentExample code={blockHeightCode}>
  <SkeletonLineBlockHeight />
</ComponentExample>

<h2>Card Loading State</h2>
<p>Use skeleton lines to create loading states for cards and content areas.</p>
<ComponentExample code={cardCode}>
  <SkeletonLineCardLoadingState />
</ComponentExample>

<h2>API Reference</h2>
<div class="not-prose max-w-full overflow-x-auto">
  <table class="w-full min-w-[560px] table-fixed text-sm">
    <colgroup>
      <col class="w-[24%]" />
      <col class="w-[42%]" />
      <col class="w-[34%]" />
    </colgroup>
    <thead>
      <tr class="border-b border-kumo-hairline text-kumo-strong">
        <th scope="col" class="px-4 py-3 text-left font-semibold">Prop</th>
        <th scope="col" class="px-4 py-3 text-left font-semibold">Type</th>
        <th scope="col" class="px-4 py-3 text-left font-semibold">Default</th>
      </tr>
    </thead>
    <tbody class="text-kumo-strong">
      <tr class="border-b border-kumo-hairline"><td class="px-4 py-2.5 font-mono text-[13px]"><code>minWidth</code></td><td class="px-4 py-2.5 font-mono text-[13px] text-kumo-subtle"><code>number</code></td><td class="px-4 py-2.5 font-mono text-[13px]"><code>30</code></td></tr>
      <tr class="border-b border-kumo-hairline"><td class="px-4 py-2.5 font-mono text-[13px]"><code>maxWidth</code></td><td class="px-4 py-2.5 font-mono text-[13px] text-kumo-subtle"><code>number</code></td><td class="px-4 py-2.5 font-mono text-[13px]"><code>100</code></td></tr>
      <tr class="border-b border-kumo-hairline"><td class="px-4 py-2.5 font-mono text-[13px]"><code>minDuration</code></td><td class="px-4 py-2.5 font-mono text-[13px] text-kumo-subtle"><code>number</code></td><td class="px-4 py-2.5 font-mono text-[13px]"><code>1.3</code></td></tr>
      <tr class="border-b border-kumo-hairline"><td class="px-4 py-2.5 font-mono text-[13px]"><code>maxDuration</code></td><td class="px-4 py-2.5 font-mono text-[13px] text-kumo-subtle"><code>number</code></td><td class="px-4 py-2.5 font-mono text-[13px]"><code>1.7</code></td></tr>
      <tr class="border-b border-kumo-hairline"><td class="px-4 py-2.5 font-mono text-[13px]"><code>minDelay</code></td><td class="px-4 py-2.5 font-mono text-[13px] text-kumo-subtle"><code>number</code></td><td class="px-4 py-2.5 font-mono text-[13px]"><code>0</code></td></tr>
      <tr class="border-b border-kumo-hairline"><td class="px-4 py-2.5 font-mono text-[13px]"><code>maxDelay</code></td><td class="px-4 py-2.5 font-mono text-[13px] text-kumo-subtle"><code>number</code></td><td class="px-4 py-2.5 font-mono text-[13px]"><code>0.5</code></td></tr>
      <tr class="border-b border-kumo-hairline"><td class="px-4 py-2.5 font-mono text-[13px]"><code>blockHeight</code></td><td class="px-4 py-2.5 font-mono text-[13px] text-kumo-subtle"><code>string | number</code></td><td class="px-4 py-2.5 font-mono text-[13px]"><code>—</code></td></tr>
      <tr><td class="px-4 py-2.5 font-mono text-[13px]"><code>class</code></td><td class="px-4 py-2.5 font-mono text-[13px] text-kumo-subtle"><code>string</code></td><td class="px-4 py-2.5 font-mono text-[13px]"><code>—</code></td></tr>
    </tbody>
  </table>
</div>
