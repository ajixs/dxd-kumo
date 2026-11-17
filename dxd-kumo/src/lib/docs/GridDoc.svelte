<script>
  import Grid from '../custom/Grid.svelte';
  import Text from '../custom/Text.svelte';
  import LayerCard from '../custom/LayerCard.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const installCode = `import { Grid, GridItem } from '@dxd/kumo';
// granular entry point
import { Grid, GridItem } from '@dxd/kumo/components/grid';`;
</script>

<h1>Grid</h1>
<p>A responsive grid layout component for organizing content into columns.</p>

<ComponentExample
  code={`<script>
  import { Grid, LayerCard, Text } from '@dxd/kumo';
<\/script>

<Grid variant="2up" gap="base">
  <Grid item variant="2up">
    <LayerCard class="rounded-lg p-4 overflow-visible">
      <Text bold>Item 1</Text>
      <Text variant="secondary">First grid item</Text>
    </LayerCard>
  </Grid>
  <Grid item variant="2up">
    <LayerCard class="rounded-lg p-4 overflow-visible">
      <Text bold>Item 2</Text>
      <Text variant="secondary">Second grid item</Text>
    </LayerCard>
  </Grid>
</Grid>`}
  controlled={false}>
  <Grid variant="2up" gap="base">
    <Grid item variant="2up">
      <LayerCard class="rounded-lg p-4 overflow-visible">
        <Text bold>Item 1</Text>
        <Text variant="secondary">First grid item</Text>
      </LayerCard>
    </Grid>
    <Grid item variant="2up">
      <LayerCard class="rounded-lg p-4 overflow-visible">
        <Text bold>Item 2</Text>
        <Text variant="secondary">Second grid item</Text>
      </LayerCard>
    </Grid>
  </Grid>
</ComponentExample>

<h2>Installation</h2>
<Snippet code={installCode} lang="js" />

<h2>Grid Variants</h2>
<p>The Grid component supports multiple column layouts that adapt responsively across breakpoints.</p>

<p class="mt-6 mb-2 font-mono text-sm font-semibold text-kumo-strong"><code>variant="2up"</code></p>
<ComponentExample
  code={`<script>
  import { Grid, LayerCard, Text } from '@dxd/kumo';
<\/script>

<Grid variant="2up" gap="sm">
  <Grid item variant="2up"><LayerCard class="rounded-lg p-4 text-center overflow-visible"><Text>1</Text></LayerCard></Grid>
  <Grid item variant="2up"><LayerCard class="rounded-lg p-4 text-center overflow-visible"><Text>2</Text></LayerCard></Grid>
</Grid>`}
  controlled={false}>
  <Grid variant="2up" gap="sm">
    <Grid item variant="2up"><LayerCard class="rounded-lg p-4 text-center overflow-visible"><Text>1</Text></LayerCard></Grid>
    <Grid item variant="2up"><LayerCard class="rounded-lg p-4 text-center overflow-visible"><Text>2</Text></LayerCard></Grid>
  </Grid>
</ComponentExample>

<p class="mt-6 mb-2 font-mono text-sm font-semibold text-kumo-strong"><code>variant="3up"</code></p>
<ComponentExample code={`<script>
  import { Grid, LayerCard, Text } from '@dxd/kumo';
<\/script>

<Grid variant="3up" gap="sm">
  <Grid item variant="3up"><LayerCard class="rounded-lg p-4 text-center"><Text>1</Text></LayerCard></Grid>
  <Grid item variant="3up"><LayerCard class="rounded-lg p-4 text-center"><Text>2</Text></LayerCard></Grid>
  <Grid item variant="3up"><LayerCard class="rounded-lg p-4 text-center"><Text>3</Text></LayerCard></Grid>
</Grid>`}>
  <Grid variant="3up" gap="sm">
    <Grid item variant="3up"><LayerCard class="rounded-lg p-4 text-center"><Text>1</Text></LayerCard></Grid>
    <Grid item variant="3up"><LayerCard class="rounded-lg p-4 text-center"><Text>2</Text></LayerCard></Grid>
    <Grid item variant="3up"><LayerCard class="rounded-lg p-4 text-center"><Text>3</Text></LayerCard></Grid>
  </Grid>
</ComponentExample>

<p class="mt-6 mb-2 font-mono text-sm font-semibold text-kumo-strong"><code>variant="4up"</code></p>
<ComponentExample code={`<script>
  import { Grid, LayerCard, Text } from '@dxd/kumo';
<\/script>

<Grid variant="4up" gap="sm">
  <Grid item variant="4up"><LayerCard class="rounded-lg p-4 text-center"><Text>1</Text></LayerCard></Grid>
  <Grid item variant="4up"><LayerCard class="rounded-lg p-4 text-center"><Text>2</Text></LayerCard></Grid>
  <Grid item variant="4up"><LayerCard class="rounded-lg p-4 text-center"><Text>3</Text></LayerCard></Grid>
  <Grid item variant="4up"><LayerCard class="rounded-lg p-4 text-center"><Text>4</Text></LayerCard></Grid>
</Grid>`}>
  <Grid variant="4up" gap="sm">
    <Grid item variant="4up"><LayerCard class="rounded-lg p-4 text-center"><Text>1</Text></LayerCard></Grid>
    <Grid item variant="4up"><LayerCard class="rounded-lg p-4 text-center"><Text>2</Text></LayerCard></Grid>
    <Grid item variant="4up"><LayerCard class="rounded-lg p-4 text-center"><Text>3</Text></LayerCard></Grid>
    <Grid item variant="4up"><LayerCard class="rounded-lg p-4 text-center"><Text>4</Text></LayerCard></Grid>
  </Grid>
</ComponentExample>

<h2>Asymmetric Layouts</h2>
<p>Use asymmetric variants for sidebar/main content layouts.</p>

<p class="mt-6 mb-2 font-mono text-sm font-semibold text-kumo-strong"><code>variant="2-1"</code></p>
<ComponentExample code={`<script>
  import { Grid, LayerCard, Text } from '@dxd/kumo';
<\/script>

<Grid variant="2-1" gap="base">
  <Grid item variant="2-1"><LayerCard class="rounded-lg p-4"><Text bold>Two-thirds</Text><Text variant="secondary">66% width</Text></LayerCard></Grid>
  <Grid item variant="2-1"><LayerCard class="rounded-lg p-4"><Text bold>One-third</Text><Text variant="secondary">33% width</Text></LayerCard></Grid>
</Grid>`}>
  <Grid variant="2-1" gap="base">
    <Grid item variant="2-1"><LayerCard class="rounded-lg p-4"><Text bold>Two-thirds</Text><Text variant="secondary">66% width</Text></LayerCard></Grid>
    <Grid item variant="2-1"><LayerCard class="rounded-lg p-4"><Text bold>One-third</Text><Text variant="secondary">33% width</Text></LayerCard></Grid>
  </Grid>
</ComponentExample>

<p class="mt-6 mb-2 font-mono text-sm font-semibold text-kumo-strong"><code>variant="1-2"</code></p>
<ComponentExample code={`<script>
  import { Grid, LayerCard, Text } from '@dxd/kumo';
<\/script>

<Grid variant="1-2" gap="base">
  <Grid item variant="1-2"><LayerCard class="rounded-lg p-4"><Text bold>One-third</Text><Text variant="secondary">33% width</Text></LayerCard></Grid>
  <Grid item variant="1-2"><LayerCard class="rounded-lg p-4"><Text bold>Two-thirds</Text><Text variant="secondary">66% width</Text></LayerCard></Grid>
</Grid>`}>
  <Grid variant="1-2" gap="base">
    <Grid item variant="1-2"><LayerCard class="rounded-lg p-4"><Text bold>One-third</Text><Text variant="secondary">33% width</Text></LayerCard></Grid>
    <Grid item variant="1-2"><LayerCard class="rounded-lg p-4"><Text bold>Two-thirds</Text><Text variant="secondary">66% width</Text></LayerCard></Grid>
  </Grid>
</ComponentExample>

<h2>Gap Sizes</h2>
<p>Control the spacing between grid items with the gap prop.</p>

<p class="mt-6 mb-2 font-mono text-sm font-semibold text-kumo-strong"><code>gap="none"</code></p>
<ComponentExample code={`<script>
  import { Grid, LayerCard, Text } from '@dxd/kumo';
<\/script>

<Grid variant="2up" gap="none">
  <Grid item variant="2up"><LayerCard class="rounded-lg p-4 text-center"><Text>none</Text></LayerCard></Grid>
  <Grid item variant="2up"><LayerCard class="rounded-lg p-4 text-center"><Text>gap-0</Text></LayerCard></Grid>
</Grid>`}>
  <Grid variant="2up" gap="none">
    <Grid item variant="2up"><LayerCard class="rounded-lg p-4 text-center"><Text>none</Text></LayerCard></Grid>
    <Grid item variant="2up"><LayerCard class="rounded-lg p-4 text-center"><Text>gap-0</Text></LayerCard></Grid>
  </Grid>
</ComponentExample>

<p class="mt-6 mb-2 font-mono text-sm font-semibold text-kumo-strong"><code>gap="sm"</code></p>
<ComponentExample code={`<script>
  import { Grid, LayerCard, Text } from '@dxd/kumo';
<\/script>

<Grid variant="2up" gap="sm">
  <Grid item variant="2up"><LayerCard class="rounded-lg p-4 text-center"><Text>sm</Text></LayerCard></Grid>
  <Grid item variant="2up"><LayerCard class="rounded-lg p-4 text-center"><Text>gap-3</Text></LayerCard></Grid>
</Grid>`}>
  <Grid variant="2up" gap="sm">
    <Grid item variant="2up"><LayerCard class="rounded-lg p-4 text-center"><Text>sm</Text></LayerCard></Grid>
    <Grid item variant="2up"><LayerCard class="rounded-lg p-4 text-center"><Text>gap-3</Text></LayerCard></Grid>
  </Grid>
</ComponentExample>

<p class="mt-6 mb-2 font-mono text-sm font-semibold text-kumo-strong"><code>gap="base"</code></p>
<ComponentExample code={`<script>
  import { Grid, LayerCard, Text } from '@dxd/kumo';
<\/script>

<Grid variant="2up" gap="base">
  <Grid item variant="2up"><LayerCard class="rounded-lg p-4 text-center"><Text>base</Text></LayerCard></Grid>
  <Grid item variant="2up"><LayerCard class="rounded-lg p-4 text-center"><Text>default</Text></LayerCard></Grid>
</Grid>`}>
  <Grid variant="2up" gap="base">
    <Grid item variant="2up"><LayerCard class="rounded-lg p-4 text-center"><Text>base</Text></LayerCard></Grid>
    <Grid item variant="2up"><LayerCard class="rounded-lg p-4 text-center"><Text>default</Text></LayerCard></Grid>
  </Grid>
</ComponentExample>

<p class="mt-6 mb-2 font-mono text-sm font-semibold text-kumo-strong"><code>gap="lg"</code></p>
<ComponentExample code={`<script>
  import { Grid, LayerCard, Text } from '@dxd/kumo';
<\/script>

<Grid variant="2up" gap="lg">
  <Grid item variant="2up"><LayerCard class="rounded-lg p-4 text-center"><Text>lg</Text></LayerCard></Grid>
  <Grid item variant="2up"><LayerCard class="rounded-lg p-4 text-center"><Text>gap-8</Text></LayerCard></Grid>
</Grid>`}>
  <Grid variant="2up" gap="lg">
    <Grid item variant="2up"><LayerCard class="rounded-lg p-4 text-center"><Text>lg</Text></LayerCard></Grid>
    <Grid item variant="2up"><LayerCard class="rounded-lg p-4 text-center"><Text>gap-8</Text></LayerCard></Grid>
  </Grid>
</ComponentExample>

<h2>Mobile Dividers</h2>
<p>Add dividers between items on mobile with the <code>mobileDivider</code> prop (only works with the <code>4up</code> variant).</p>
<ComponentExample
  code={`<script>
  import { Grid, LayerCard, Text } from '@dxd/kumo';
<\/script>

<Grid variant="4up" gap="sm" mobileDivider>
  <Grid item variant="4up"><LayerCard class="rounded-lg p-4 text-center"><Text>1</Text></LayerCard></Grid>
  <Grid item variant="4up"><LayerCard class="rounded-lg p-4 text-center"><Text>2</Text></LayerCard></Grid>
  <Grid item variant="4up"><LayerCard class="rounded-lg p-4 text-center"><Text>3</Text></LayerCard></Grid>
  <Grid item variant="4up"><LayerCard class="rounded-lg p-4 text-center"><Text>4</Text></LayerCard></Grid>
</Grid>`}>
  <Grid variant="4up" gap="sm" mobileDivider>
    <Grid item variant="4up"><LayerCard class="rounded-lg p-4 text-center"><Text>1</Text></LayerCard></Grid>
    <Grid item variant="4up"><LayerCard class="rounded-lg p-4 text-center"><Text>2</Text></LayerCard></Grid>
    <Grid item variant="4up"><LayerCard class="rounded-lg p-4 text-center"><Text>3</Text></LayerCard></Grid>
    <Grid item variant="4up"><LayerCard class="rounded-lg p-4 text-center"><Text>4</Text></LayerCard></Grid>
  </Grid>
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
