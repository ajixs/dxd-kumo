<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import Text from '../custom/Text.svelte';
  import TextVariants from './demos/text/Variants.svelte';
  import TextTruncate from './demos/text/Truncate.svelte';
  import variantsCode from './demos/text/Variants.svelte?raw';
  import truncateCode from './demos/text/Truncate.svelte?raw';


  const barrelCode = `<script>
  import { Text } from "@dxd/kumo";
<\/script>`;
  const granularCode = `<script>
  import { Text } from "@dxd/kumo/components/text";
<\/script>`;
  const usageCode = `<script>
  import { Text } from "@dxd/kumo";
<\/script>

<Text>Your content here</Text>`;
  const semanticCode = `<script>
  import { Text } from "@dxd/kumo";
<\/script>

<!-- Heading variants REQUIRE as — missing it triggers a warning + span fallback -->
<Text variant="heading1">Page Title</Text>

<!-- Real section headings (contribute to the document outline) -->
<Text variant="heading1" as="h1">Page Title</Text>
<Text variant="heading2" as="h2">Section Title</Text>

<!-- Decorative heading-styled text, NOT a section heading -->
<Text variant="heading1" as="span">Big bold card label</Text>

<!-- Visually one size, semantically another -->
<Text variant="heading1" as="h3">Visually large, but semantically h3</Text>`;
  const restrictionsCode = `<script>
  import { Text } from "@dxd/kumo";
<\/script>

<Text size="sm" bold>Body</Text>
<Text variant="secondary" bold>Body secondary</Text>
<Text variant="success" size="lg">Success</Text>
<Text variant="error">Error</Text>`;
  const monoRestrictionsCode = `<script>
  import { Text } from "@dxd/kumo";
<\/script>

<Text variant="mono">Monospace</Text>
<Text variant="mono" size="lg">Monospace</Text>
<!-- bold doesn't compile on mono -->`;
  const headingRestrictionsCode = `<script>
  import { Text } from "@dxd/kumo";
<\/script>

<!-- Doesn't compile: heading variants take no bold or size -->
<Text variant="heading1" as="h1" bold>Heading 1</Text>`;
</script>

<h1>Text</h1>
<p>A typography component for various heading and copy styles.</p>

<ComponentExample code={variantsCode}>
  <TextVariants />
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="svelte" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="svelte" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<div class="mt-8 space-y-4">
  <Text variant="heading" as="h3">Semantic HTML</Text>
  <p>
    The <code>variant</code> prop controls visual styling only — it does not determine the HTML element rendered.
    Heading variants <strong>require</strong> the <code>as</code> prop to avoid silently excluding real section headings from
    the document outline. Body and monospace variants have sensible defaults (<code>&lt;p&gt;</code> and <code>&lt;span&gt;</code>
    respectively) and accept <code>as</code> optionally.
  </p>
  <Snippet code={semanticCode} lang="svelte" />
  <p>
    The <code>as</code> prop accepts: <code>"h1"</code> through <code>"h6"</code>, <code>"p"</code>, and <code>"span"</code>.
    Body variants default to <code>"p"</code>, monospace variants default to <code>"span"</code>,
    and heading variants have no default — you must choose explicitly.
  </p>
</div>

<div class="mt-8 space-y-4">
  <Text variant="heading" as="h3">Restrictions</Text>
  <p>
    The <code>bold</code> and <code>size</code> props are intentionally restricted to the <code>base</code>, <code>secondary</code>, <code>success</code>, and <code>error</code> text variants.
  </p>
  <Snippet code={restrictionsCode} lang="svelte" />
  <p>
    Monospace variants (<code>mono</code> and <code>mono-secondary</code>) can only set <code>size</code> to <code>lg</code>
    and cannot use the <code>bold</code> prop:
  </p>
  <Snippet code={monoRestrictionsCode} lang="svelte" />
  <p>
    Headings (i.e. <code>heading1</code>, <code>heading2</code> and <code>heading3</code> variants) cannot use
    these props at all:
  </p>
  <Snippet code={headingRestrictionsCode} lang="svelte" />
</div>

<h2>Truncate</h2>
<p>Use the <code>truncate</code> prop to clip overflowing text with an ellipsis. This adds <code>truncate min-w-0</code> classes, which is useful when <code>Text</code> is inside a flex or grid container.</p>
<ComponentExample code={truncateCode}>
  <TextTruncate />
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="Text" />
