<script>
  import Badge from '../custom/Badge.svelte';
  import Icon from '../custom/Icon.svelte';
  import Link from '../custom/link-compound.js';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

  const introCode = `<script>
  import { Badge } from '@dxd/kumo';
<\/script>

<Badge variant="primary">Primary</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="error">Error</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="info">Info</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="beta">Beta</Badge>`;
  const barrelCode = `import { Badge } from '@dxd/kumo';`;
  const granularCode = `import { Badge } from '@dxd/kumo/components/badge';`;
  const usageCode = `<script>
  import { Badge } from '@dxd/kumo';
<\/script>

<Badge variant="secondary">New</Badge>`;
  const colorCode = `<script>
  import { Badge } from '@dxd/kumo';
<\/script>

<Badge variant="neutral">Neutral</Badge>
<Badge variant="red">Red</Badge>
<Badge variant="green">Green</Badge>
<Badge variant="orange">Orange</Badge>
<Badge variant="teal">Teal</Badge>
<Badge variant="blue">Blue</Badge>
<Badge variant="purple">Purple</Badge>`;
  const dotCode = `<script>
  import { Badge } from '@dxd/kumo';
<\/script>

<Badge variant="success" appearance="dot">Healthy</Badge>
<Badge variant="warning" appearance="dot">Warning</Badge>
<Badge variant="error" appearance="dot">Error</Badge>
<Badge variant="neutral" appearance="dot">Neutral</Badge>`;
  const sentenceCode = `<script>
  import { Badge } from '@dxd/kumo';
<\/script>

<p class="flex items-center gap-2">
  Workers <Badge variant="secondary">New</Badge>
</p>`;
  const iconCode = `<script>
  import { Badge, Icon } from '@dxd/kumo';
<\/script>

{#snippet checkIcon()}
  <Icon name="check-circle" size={12} />
{/snippet}

<Badge icon={checkIcon} variant="success">Verified</Badge>`;
  const linkCode = `<script>
  import { Badge, Link } from '@dxd/kumo';
<\/script>

<Link href="/changelog" variant="plain">
  <Badge variant="outline">View changelog</Badge>
</Link>`;
</script>

{#snippet checkIcon()}
  <Icon name="check-circle" size={12} />
{/snippet}

<h1>Badge</h1>
<p>Displays a small label for status, categorization, or metadata.</p>

<ComponentExample code={introCode} controlled>
  <Badge variant="primary">Primary</Badge>
  <Badge variant="secondary">Secondary</Badge>
  <Badge variant="error">Error</Badge>
  <Badge variant="success">Success</Badge>
  <Badge variant="warning">Warning</Badge>
  <Badge variant="info">Info</Badge>
  <Badge variant="outline">Outline</Badge>
  <Badge variant="beta">Beta</Badge>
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
<ComponentExample code={introCode} controlled>
  <Badge variant="primary">Primary</Badge>
  <Badge variant="secondary">Secondary</Badge>
  <Badge variant="error">Error</Badge>
  <Badge variant="success">Success</Badge>
  <Badge variant="warning">Warning</Badge>
  <Badge variant="info">Info</Badge>
  <Badge variant="outline">Outline</Badge>
  <Badge variant="beta">Beta</Badge>
</ComponentExample>

<h3>Other color variants</h3>
<p>Other color variants for specific products/use cases where the semantic badges aren't enough to convey intended meaning or status.</p>
<ComponentExample code={colorCode} controlled>
  <Badge variant="neutral">Neutral</Badge>
  <Badge variant="red">Red</Badge>
  <Badge variant="green">Green</Badge>
  <Badge variant="orange">Orange</Badge>
  <Badge variant="teal">Teal</Badge>
  <Badge variant="blue">Blue</Badge>
  <Badge variant="purple">Purple</Badge>
</ComponentExample>

<h3>Dot badges</h3>
<p>Use <code>appearance="dot"</code> for a subtle status indicator with a colored dot. Supported with <code>success</code>, <code>warning</code>, <code>error</code>, and <code>neutral</code> variants.</p>
<ComponentExample code={dotCode} controlled>
  <Badge variant="success" appearance="dot">Healthy</Badge>
  <Badge variant="warning" appearance="dot">Warning</Badge>
  <Badge variant="error" appearance="dot">Error</Badge>
  <Badge variant="neutral" appearance="dot">Neutral</Badge>
</ComponentExample>

<h3>In a sentence</h3>
<ComponentExample code={sentenceCode}>
  <p class="flex items-center gap-2">Workers <Badge variant="secondary">New</Badge></p>
</ComponentExample>

<h3>With an icon</h3>
<p>Filled badges accept a Phosphor icon component or snippet through <code>icon</code>. Dot badges use their status dot and do not accept icons.</p>
<ComponentExample code={iconCode}>
  <Badge icon={checkIcon} variant="success">Verified</Badge>
</ComponentExample>

<h3>Linked badge</h3>
<p>Wrap a badge in <code>Link</code> to make it navigable. The badge adds a ring when its ancestor link is hovered.</p>
<ComponentExample code={linkCode}>
  <Link href="/changelog" variant="plain"><Badge variant="outline">View changelog</Badge></Link>
</ComponentExample>

<h2 id="badge-api">API Reference</h2>
<PropsTable component="Badge" />
