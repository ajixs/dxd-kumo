<script>
  import SkeletonLine from '../custom/SkeletonLine.svelte';
  import Snippet from './Snippet.svelte';
  import ComponentExample from './ComponentExample.svelte';

  const barrelCode = `import { SkeletonLine } from '@dxd/kumo';`;
  const defaultCode = `<div class="flex w-64 flex-col gap-3">
  <SkeletonLine />
  <SkeletonLine />
  <SkeletonLine />
</div>`;
  const widthCode = `<div class="flex w-64 flex-col gap-3">
  <SkeletonLine minWidth={80} maxWidth={100} />
  <SkeletonLine minWidth={60} maxWidth={80} />
  <SkeletonLine minWidth={40} maxWidth={60} />
</div>`;
  const heightCode = `<div class="flex w-64 flex-col gap-3">
  <SkeletonLine class="h-2" />
  <SkeletonLine class="h-4" />
  <SkeletonLine class="h-6" />
  <SkeletonLine class="h-8" />
</div>`;
  const blockHeightCode = `<div class="flex w-64 flex-col gap-1">
  <SkeletonLine blockHeight={32} />
  <SkeletonLine blockHeight={48} />
  <SkeletonLine blockHeight={64} />
</div>`;
  const cardCode = `<div class="w-64 rounded-lg p-4 ring ring-kumo-hairline">
  <div class="mb-4 h-4">
    <SkeletonLine minWidth={40} maxWidth={60} />
  </div>
  <div class="flex flex-col gap-2">
    <SkeletonLine />
    <SkeletonLine />
    <SkeletonLine minWidth={50} maxWidth={70} />
  </div>
</div>`;
  const sketchCode = `<div class="flex w-64 flex-col gap-3">
  <SkeletonLine variant="sketch" />
  <SkeletonLine variant="sketch" />
  <SkeletonLine variant="sketch" />
</div>`;
  const sketchCardCode = `<div class="w-64 rounded-lg p-4 ring ring-kumo-hairline">
  <div class="mb-4">
    <SkeletonLine variant="sketch" blockHeight={16} minWidth={40} maxWidth={60} />
  </div>
  <div class="flex flex-col gap-3">
    <SkeletonLine variant="sketch" />
    <SkeletonLine variant="sketch" />
    <SkeletonLine variant="sketch" minWidth={50} maxWidth={70} />
  </div>
  <div class="mt-6 flex gap-2">
    <SkeletonLine variant="sketch" minWidth={100} maxWidth={100} class="h-9 w-24" />
    <SkeletonLine variant="sketch" minWidth={100} maxWidth={100} class="h-9 w-24" />
  </div>
</div>`;
</script>

<h1>Skeleton Line</h1>
<p>A skeleton loading placeholder for text content.</p>

<ComponentExample code={defaultCode} controlled>
  <div class="flex w-64 flex-col gap-3">
    <SkeletonLine />
    <SkeletonLine />
    <SkeletonLine />
  </div>
</ComponentExample>

<h2>Installation</h2>

<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />

<h3>Granular</h3>
<Snippet code={`import { SkeletonLine } from '@dxd/kumo/components/skeleton-line';`} lang="js" />

<h2>Custom Widths</h2>
<p>Control the randomized width range for more natural-looking skeletons.</p>
<ComponentExample code={widthCode} controlled>
  <div class="flex w-64 flex-col gap-3">
    <SkeletonLine minWidth={80} maxWidth={100} />
    <SkeletonLine minWidth={60} maxWidth={80} />
    <SkeletonLine minWidth={40} maxWidth={60} />
  </div>
</ComponentExample>

<h2>Custom Height</h2>
<p>
  Override the default height using Tailwind utility classes via <code>class</code>.
  The default height is <code>0.5rem</code>.
</p>
<ComponentExample code={heightCode} controlled>
  <div class="flex w-64 flex-col gap-3">
    <SkeletonLine class="h-2" />
    <SkeletonLine class="h-4" />
    <SkeletonLine class="h-6" />
    <SkeletonLine class="h-8" />
  </div>
</ComponentExample>

<h2>Block Height</h2>
<p>
  Use <code>blockHeight</code> to set the height of a container that vertically centers
  the skeleton line. Useful when replacing text of a known line height. Accepts a number
  (treated as <code>px</code>) or any CSS string value.
</p>
<ComponentExample code={blockHeightCode} controlled>
  <div class="flex w-64 flex-col gap-1">
    <div class="relative">
      <div class="absolute right-full bottom-0 top-0 mr-2 flex items-center border-r-2 border-kumo-fill pr-2 text-sm">32px</div>
      <SkeletonLine blockHeight={32} />
    </div>
    <div class="relative">
      <div class="absolute right-full bottom-0 top-0 mr-2 flex items-center border-r-2 border-kumo-fill pr-2 text-sm">48px</div>
      <SkeletonLine blockHeight={48} />
    </div>
    <div class="relative">
      <div class="absolute right-full bottom-0 top-0 mr-2 flex items-center border-r-2 border-kumo-fill pr-2 text-sm">64px</div>
      <SkeletonLine blockHeight={64} />
    </div>
  </div>
</ComponentExample>

<h2>Sketch Variant</h2>
<p>
  Set <code>variant="sketch"</code> for a wireframe-style placeholder: a rounded fill with the
  same sliding shimmer, a 1px outline, and lighter construction strokes that overshoot each
  corner by 4px. Leave 4px of room around the line so a parent with
  <code>overflow: hidden</code> doesn't clip the strokes. The shimmer stops when reduced motion
  is preferred.
</p>
<ComponentExample code={sketchCode} controlled>
  <div class="flex w-64 flex-col gap-3">
    <SkeletonLine variant="sketch" />
    <SkeletonLine variant="sketch" />
    <SkeletonLine variant="sketch" />
  </div>
</ComponentExample>
<p class="mt-6 mb-4">
  Give it a height and fixed width through <code>class</code> to stand in for buttons, icons
  and badges alongside text lines.
</p>
<ComponentExample code={sketchCardCode} controlled>
  <div class="w-64 rounded-lg p-4 ring ring-kumo-hairline">
    <div class="mb-4">
      <SkeletonLine variant="sketch" blockHeight={16} minWidth={40} maxWidth={60} />
    </div>
    <div class="flex flex-col gap-3">
      <SkeletonLine variant="sketch" />
      <SkeletonLine variant="sketch" />
      <SkeletonLine variant="sketch" minWidth={50} maxWidth={70} />
    </div>
    <div class="mt-6 flex gap-2">
      <SkeletonLine variant="sketch" minWidth={100} maxWidth={100} class="h-9 w-24" />
      <SkeletonLine variant="sketch" minWidth={100} maxWidth={100} class="h-9 w-24" />
    </div>
  </div>
</ComponentExample>

<h2>Card Loading State</h2>
<p>Use skeleton lines to create loading states for cards and content areas.</p>
<ComponentExample code={cardCode} controlled>
  <div class="w-64 rounded-lg p-4 ring ring-kumo-hairline">
    <div class="mb-4 h-4">
      <SkeletonLine minWidth={40} maxWidth={60} />
    </div>
    <div class="flex flex-col gap-2">
      <SkeletonLine />
      <SkeletonLine />
      <SkeletonLine minWidth={50} maxWidth={70} />
    </div>
  </div>
</ComponentExample>

<h2>API Reference</h2>
<table>
  <thead>
    <tr><th>Prop</th><th>Type</th><th>Default</th></tr>
  </thead>
  <tbody>
    <tr><td><code>minWidth</code></td><td><code>number</code></td><td><code>30</code></td></tr>
    <tr><td><code>maxWidth</code></td><td><code>number</code></td><td><code>100</code></td></tr>
    <tr><td><code>minDuration</code></td><td><code>number</code></td><td><code>1.3</code></td></tr>
    <tr><td><code>maxDuration</code></td><td><code>number</code></td><td><code>1.7</code></td></tr>
    <tr><td><code>minDelay</code></td><td><code>number</code></td><td><code>0</code></td></tr>
    <tr><td><code>maxDelay</code></td><td><code>number</code></td><td><code>0.5</code></td></tr>
    <tr><td><code>blockHeight</code></td><td><code>string | number</code></td><td>-</td></tr>
    <tr><td><code>variant</code></td><td><code>&#39;default&#39; | &#39;sketch&#39;</code></td><td><code>&#39;default&#39;</code></td></tr>
    <tr><td><code>class</code></td><td><code>string</code></td><td>-</td></tr>
  </tbody>
</table>
