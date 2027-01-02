<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import BadgePrimaryBadges from './demos/badge/PrimaryBadges.svelte';
  import BadgeColorVariants from './demos/badge/ColorVariants.svelte';
  import BadgeDotBadges from './demos/badge/DotBadges.svelte';
  import BadgeSentence from './demos/badge/Sentence.svelte';
  import BadgeWithIcon from './demos/badge/WithIcon.svelte';
  import BadgeLinkedBadge from './demos/badge/LinkedBadge.svelte';
  import introCode from './demos/badge/PrimaryBadges.svelte?raw';
  import colorCode from './demos/badge/ColorVariants.svelte?raw';
  import dotCode from './demos/badge/DotBadges.svelte?raw';
  import sentenceCode from './demos/badge/Sentence.svelte?raw';
  import iconCode from './demos/badge/WithIcon.svelte?raw';
  import linkCode from './demos/badge/LinkedBadge.svelte?raw';

  const barrelCode = `import { Badge } from '@dxd/kumo';`;
  const granularCode = `import { Badge } from '@dxd/kumo/components/badge';`;
  const usageCode = `<script>
  import { Badge } from '@dxd/kumo';
<\/script>

<Badge variant="secondary">New</Badge>`;
</script>

<h1>Badge</h1>
<p>Displays a small label for status, categorization, or metadata.</p>

<ComponentExample code={introCode}>
  <BadgePrimaryBadges />
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Primary Badges</h3>
<ComponentExample code={introCode}>
  <BadgePrimaryBadges />
</ComponentExample>

<h3>Other color variants</h3>
<p>Other color variants for specific products/use cases where the semantic badges aren't enough to convey intended meaning or status.</p>
<ComponentExample code={colorCode}>
  <BadgeColorVariants />
</ComponentExample>

<h3>Dot badges</h3>
<p>Use <code>appearance="dot"</code> for a subtle status indicator with a colored dot. Supported with <code>success</code>, <code>warning</code>, <code>error</code>, and <code>neutral</code> variants.</p>
<ComponentExample code={dotCode}>
  <BadgeDotBadges />
</ComponentExample>

<h3>In a sentence</h3>
<ComponentExample code={sentenceCode}>
  <BadgeSentence />
</ComponentExample>

<h3>With an icon</h3>
<p>Filled badges accept a Phosphor icon component or snippet through <code>icon</code>. Dot badges use their status dot and do not accept icons.</p>
<ComponentExample code={iconCode}>
  <BadgeWithIcon />
</ComponentExample>

<h3>Linked badge</h3>
<p>Wrap a badge in <code>Link</code> to make it navigable. The badge adds a ring when its ancestor link is hovered.</p>
<ComponentExample code={linkCode}>
  <BadgeLinkedBadge />
</ComponentExample>

<h2 id="badge-api">API Reference</h2>
<PropsTable component="Badge" />
