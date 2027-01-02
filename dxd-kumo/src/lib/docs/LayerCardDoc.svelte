<script>
import ComponentExample from "./ComponentExample.svelte";
import LayerCardHero from './demos/layer-card/Hero.svelte';
import LayerCardUsage from './demos/layer-card/Usage.svelte';
import LayerCardSurface from './demos/layer-card/Surface.svelte';
import LayerCardBasic from './demos/layer-card/Basic.svelte';
import LayerCardSurfaceRich from './demos/layer-card/SurfaceRich.svelte';
import LayerCardMultiple from './demos/layer-card/Multiple.svelte';
import LayerCardFilter from './demos/layer-card/Filter.svelte';
import LayerCardTestId from './demos/layer-card/TestId.svelte';
import heroCode from './demos/layer-card/Hero.svelte?raw';
import usageCode from './demos/layer-card/Usage.svelte?raw';
import surfaceCode from './demos/layer-card/Surface.svelte?raw';
import basicCode from './demos/layer-card/Basic.svelte?raw';
import surfaceRichCode from './demos/layer-card/SurfaceRich.svelte?raw';
import multipleCode from './demos/layer-card/Multiple.svelte?raw';
import filterCode from './demos/layer-card/Filter.svelte?raw';
import testIdCode from './demos/layer-card/TestId.svelte?raw';
import PropsTable from "./PropsTable.svelte";


const barrelCode = `import { LayerCard, Button } from "@dxd/kumo";`;

const granularCode = `<script>
  import { LayerCard, LayerCardPrimary, LayerCardSecondary } from "@dxd/kumo";
<\/script>

<LayerCard class="w-[250px]">
  <LayerCardSecondary>Documentation</LayerCardSecondary>
  <LayerCardPrimary>Learn how to use Kumo components</LayerCardPrimary>
</LayerCard>`;








</script>

<h1>Layer Card</h1>
<p>A card component with a layered visual effect, perfect for navigation or feature highlights.</p>

<ComponentExample code={heroCode}>
  <LayerCardHero />
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<ComponentExample code={barrelCode} lang="svelte" preview={false} controlled />
<h3>Granular</h3>
<ComponentExample code={granularCode} lang="svelte" preview={false} controlled />

<h2>Usage</h2>
<ComponentExample code={usageCode}>
  <LayerCardUsage />
</ComponentExample>
<p><code>LayerCard</code> also supports a simple surface-style mode for cases where you do not need a secondary header row. In those cases, render content directly inside <code>LayerCard</code> instead of wrapping it in <code>LayerCard.Primary</code>.</p>
<ComponentExample code={surfaceCode}>
  <LayerCardSurface />
</ComponentExample>

<h2>Examples</h2>
<h3>Basic Card</h3>
<ComponentExample code={basicCode}>
  <LayerCardBasic />
</ComponentExample>

<h3>Surface-style Card</h3>
<ComponentExample code={surfaceRichCode}>
  <LayerCardSurfaceRich />
</ComponentExample>

<h3>Multiple Cards</h3>
<ComponentExample code={multipleCode}>
  <LayerCardMultiple />
</ComponentExample>

<h3>Filter Toolbar with Small Tabs</h3>
<ComponentExample code={filterCode}>
  <LayerCardFilter />
</ComponentExample>

<h3>Test IDs</h3>
<ComponentExample code={testIdCode}>
  <LayerCardTestId />
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="LayerCard" />
<PropsTable component="LayerCardPrimary" />
<PropsTable component="LayerCardSecondary" />
