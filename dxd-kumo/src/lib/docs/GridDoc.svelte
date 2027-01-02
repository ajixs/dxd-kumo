<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import GridHero from './demos/grid/Hero.svelte';
  import GridTwoUp from './demos/grid/TwoUp.svelte';
  import GridThreeUp from './demos/grid/ThreeUp.svelte';
  import GridFourUp from './demos/grid/FourUp.svelte';
  import GridTwoOne from './demos/grid/TwoOne.svelte';
  import GridOneTwo from './demos/grid/OneTwo.svelte';
  import GridGapNone from './demos/grid/GapNone.svelte';
  import GridGapSm from './demos/grid/GapSm.svelte';
  import GridGapBase from './demos/grid/GapBase.svelte';
  import GridGapLg from './demos/grid/GapLg.svelte';
  import GridMobileDivider from './demos/grid/MobileDivider.svelte';
  import heroCode from './demos/grid/Hero.svelte?raw';
  import twoUpCode from './demos/grid/TwoUp.svelte?raw';
  import threeUpCode from './demos/grid/ThreeUp.svelte?raw';
  import fourUpCode from './demos/grid/FourUp.svelte?raw';
  import twoOneCode from './demos/grid/TwoOne.svelte?raw';
  import oneTwoCode from './demos/grid/OneTwo.svelte?raw';
  import gapNoneCode from './demos/grid/GapNone.svelte?raw';
  import gapSmCode from './demos/grid/GapSm.svelte?raw';
  import gapBaseCode from './demos/grid/GapBase.svelte?raw';
  import gapLgCode from './demos/grid/GapLg.svelte?raw';
  import mobileDividerCode from './demos/grid/MobileDivider.svelte?raw';

  const installCode = `import { Grid, GridItem } from '@dxd/kumo';
// granular entry point
import { Grid, GridItem } from '@dxd/kumo/components/grid';`;
</script>

<h1>Grid</h1>
<p>A responsive grid layout component for organizing content into columns.</p>

<ComponentExample code={heroCode}>
  <GridHero />
</ComponentExample>

<h2>Installation</h2>
<Snippet code={installCode} lang="js" />

<h2>Grid Variants</h2>
<p>The Grid component supports multiple column layouts that adapt responsively across breakpoints.</p>

<p class="mt-6 mb-2 font-mono text-sm font-semibold text-kumo-strong"><code>variant="2up"</code></p>
<ComponentExample code={twoUpCode}>
  <GridTwoUp />
</ComponentExample>

<p class="mt-6 mb-2 font-mono text-sm font-semibold text-kumo-strong"><code>variant="3up"</code></p>
<ComponentExample code={threeUpCode}>
  <GridThreeUp />
</ComponentExample>

<p class="mt-6 mb-2 font-mono text-sm font-semibold text-kumo-strong"><code>variant="4up"</code></p>
<ComponentExample code={fourUpCode}>
  <GridFourUp />
</ComponentExample>

<h2>Asymmetric Layouts</h2>
<p>Use asymmetric variants for sidebar/main content layouts.</p>

<p class="mt-6 mb-2 font-mono text-sm font-semibold text-kumo-strong"><code>variant="2-1"</code></p>
<ComponentExample code={twoOneCode}>
  <GridTwoOne />
</ComponentExample>

<p class="mt-6 mb-2 font-mono text-sm font-semibold text-kumo-strong"><code>variant="1-2"</code></p>
<ComponentExample code={oneTwoCode}>
  <GridOneTwo />
</ComponentExample>

<h2>Gap Sizes</h2>
<p>Control the spacing between grid items with the gap prop.</p>

<p class="mt-6 mb-2 font-mono text-sm font-semibold text-kumo-strong"><code>gap="none"</code></p>
<ComponentExample code={gapNoneCode}>
  <GridGapNone />
</ComponentExample>

<p class="mt-6 mb-2 font-mono text-sm font-semibold text-kumo-strong"><code>gap="sm"</code></p>
<ComponentExample code={gapSmCode}>
  <GridGapSm />
</ComponentExample>

<p class="mt-6 mb-2 font-mono text-sm font-semibold text-kumo-strong"><code>gap="base"</code></p>
<ComponentExample code={gapBaseCode}>
  <GridGapBase />
</ComponentExample>

<p class="mt-6 mb-2 font-mono text-sm font-semibold text-kumo-strong"><code>gap="lg"</code></p>
<ComponentExample code={gapLgCode}>
  <GridGapLg />
</ComponentExample>

<h2>Mobile Dividers</h2>
<p>Add dividers between items on mobile with the <code>mobileDivider</code> prop (only works with the <code>4up</code> variant).</p>
<ComponentExample code={mobileDividerCode}>
  <GridMobileDivider />
</ComponentExample>

<h2>All Variants</h2>
<p>Reference for all available grid variants:</p>
<table class="w-full text-sm border-collapse">
  <thead>
    <tr class="border-b border-kumo-hairline text-kumo-strong text-left">
      <th class="px-3 py-2 font-semibold">Variant</th>
      <th class="px-3 py-2 font-semibold">Description</th>
    </tr>
  </thead>
  <tbody class="text-kumo-strong">
    <tr class="border-b border-kumo-hairline last:border-0"><td class="px-3 py-2 font-mono text-[13px]">2up</td><td class="px-3 py-2">1 → 2 cols at md</td></tr>
    <tr class="border-b border-kumo-hairline last:border-0"><td class="px-3 py-2 font-mono text-[13px]">side-by-side</td><td class="px-3 py-2">Always 2 cols</td></tr>
    <tr class="border-b border-kumo-hairline last:border-0"><td class="px-3 py-2 font-mono text-[13px]">2-1</td><td class="px-3 py-2">66%/33% split at md</td></tr>
    <tr class="border-b border-kumo-hairline last:border-0"><td class="px-3 py-2 font-mono text-[13px]">1-2</td><td class="px-3 py-2">33%/66% split at md</td></tr>
    <tr class="border-b border-kumo-hairline last:border-0"><td class="px-3 py-2 font-mono text-[13px]">1-3up</td><td class="px-3 py-2">1 → 3 cols at lg</td></tr>
    <tr class="border-b border-kumo-hairline last:border-0"><td class="px-3 py-2 font-mono text-[13px]">3up</td><td class="px-3 py-2">1 → 2 → 3 cols</td></tr>
    <tr class="border-b border-kumo-hairline last:border-0"><td class="px-3 py-2 font-mono text-[13px]">4up</td><td class="px-3 py-2">1 → 2 → 3 → 4 cols</td></tr>
    <tr class="border-b border-kumo-hairline last:border-0"><td class="px-3 py-2 font-mono text-[13px]">6up</td><td class="px-3 py-2">2 → 3 → 4 → 6 cols</td></tr>
    <tr class="last:border-0"><td class="px-3 py-2 font-mono text-[13px]">1-2-4up</td><td class="px-3 py-2">1 → 2 → 4 cols</td></tr>
  </tbody>
</table>

<h2>API Reference</h2>

<h3>Grid</h3>
<PropsTable component="Grid" />

<h3>GridItem</h3>
<p>GridItem is a wrapper component for grid children. It accepts standard div props including <code>class</code> and children. The port also exposes the equivalent <code>&lt;Grid item&gt;</code> form used in the examples above.</p>
