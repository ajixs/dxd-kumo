<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import BannerHero from './demos/banner/Hero.svelte';
  import BannerDefault from './demos/banner/Default.svelte';
  import BannerAlert from './demos/banner/Alert.svelte';
  import BannerError from './demos/banner/Error.svelte';
  import BannerSecondary from './demos/banner/Secondary.svelte';
  import BannerWithIcon from './demos/banner/WithIcon.svelte';
  import BannerWithAction from './demos/banner/WithAction.svelte';
  import BannerWithMultipleActions from './demos/banner/WithMultipleActions.svelte';
  import BannerCompactLink from './demos/banner/CompactLink.svelte';
  import BannerCompactCta from './demos/banner/CompactCta.svelte';
  import BannerCompactWithoutAction from './demos/banner/CompactWithoutAction.svelte';
  import BannerCustomContent from './demos/banner/CustomContent.svelte';
  import heroCode from './demos/banner/Hero.svelte?raw';
  import defaultCode from './demos/banner/Default.svelte?raw';
  import alertCode from './demos/banner/Alert.svelte?raw';
  import errorCode from './demos/banner/Error.svelte?raw';
  import secondaryCode from './demos/banner/Secondary.svelte?raw';
  import withIconCode from './demos/banner/WithIcon.svelte?raw';
  import withActionCode from './demos/banner/WithAction.svelte?raw';
  import withActionsCode from './demos/banner/WithMultipleActions.svelte?raw';
  import compactCode from './demos/banner/CompactLink.svelte?raw';
  import compactWithCtaCode from './demos/banner/CompactCta.svelte?raw';
  import compactWithoutActionCode from './demos/banner/CompactWithoutAction.svelte?raw';
  import customContentCode from './demos/banner/CustomContent.svelte?raw';

  const barrelCode = `import { Banner } from '@dxd/kumo';`;
  const granularCode = `import { Banner } from '@dxd/kumo/components/banner';`;
  // Upstream `extract-demo-snippet.ts` prepends only the imports a demo uses, so
  // every displayed snippet is copy-paste runnable. These snippets must do the
  // same: a bare `<Banner>` with no import is not runnable code.
  const IMPORT_BANNER = `import { Banner } from '@dxd/kumo';`;
  const IMPORT_ICON = `import { Icon } from '@dxd/kumo';`;
  const IMPORT_LINK = `import { Link } from '@dxd/kumo';`;
  const IMPORT_TEXT = `import { Text } from '@dxd/kumo';`;

  const usageCode = `<script>
  ${IMPORT_BANNER}
  ${IMPORT_ICON}
<\/script>

<Banner title="Update available" description="A new version is ready to install.">
  {#snippet icon()}<Icon name="info" />{/snippet}
</Banner>`;











</script>

<h1>Banner</h1>
<p>Displays contextual inline messages for informational, alert, or error states.</p>

<!-- Hero: all variants -->
<ComponentExample code={heroCode}>
  <BannerHero />
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Examples</h2>

<h3>Variants</h3>
<h4>Default</h4>
<ComponentExample code={defaultCode}>
  <BannerDefault />
</ComponentExample>

<h4>Alert</h4>
<ComponentExample code={alertCode}>
  <BannerAlert />
</ComponentExample>

<h4>Error</h4>
<ComponentExample code={errorCode}>
  <BannerError />
</ComponentExample>

<h4>Secondary</h4>
<ComponentExample code={secondaryCode}>
  <BannerSecondary />
</ComponentExample>

<h3>With icon</h3>
<ComponentExample code={withIconCode}>
  <BannerWithIcon />
</ComponentExample>

<h3>With action</h3>
<ComponentExample code={withActionCode}>
  <BannerWithAction />
</ComponentExample>

<h3>With multiple actions</h3>
<!-- overflow-x-auto: two CTAs cannot fit beside the text on a 320px viewport,
     so this demo scrolls horizontally instead of overflowing the page. -->
<ComponentExample code={withActionsCode}>
  <BannerWithMultipleActions />
</ComponentExample>

<h3>Compact size</h3>
<p>
  Use <code>size="sm"</code> in dialogs and other space-constrained contexts. Here, a banner
  should support the surrounding experience without competing with its primary action, so prefer a
  Kumo <code>Link</code> that renders inline with the description. When greater emphasis is
  warranted, use <code>Banner.Action</code>, which renders at the trailing end.
</p>

<h4>With inline link</h4>
<ComponentExample code={compactCode}>
  <BannerCompactLink />
</ComponentExample>

<h4>With CTA</h4>
<ComponentExample code={compactWithCtaCode}>
  <BannerCompactCta />
</ComponentExample>

<h4>Without action</h4>
<ComponentExample code={compactWithoutActionCode}>
  <BannerCompactWithoutAction />
</ComponentExample>

<h3>Custom content</h3>
<ComponentExample code={customContentCode}>
  <BannerCustomContent />
</ComponentExample>

<!--
  Accessibility note. Banner renders a plain <div> with no role and no aria-live —
  here and upstream. Measured in the browser across all 12 demos: no [role] and
  no [aria-live] anywhere in the component.

  That is defensible for a banner that is part of the page on load: screen readers
  read it in document order, and role="alert" on static content fires on page load
  and reads as noise. It is NOT defensible for a banner inserted after an action —
  which is the common case for variant="error" — because nothing announces it.
  DeleteResource in this package hit exactly that and wraps its own error Banner in
  role="alert".

  So the component keeps its upstream shape and the page documents the pattern.
  This is a div, not a heading, so page parity is unchanged.
-->
<div class="my-6 rounded-md border border-kumo-line bg-kumo-control p-4 text-sm text-kumo-subtle">
  <strong class="text-kumo-default">Announcing a banner:</strong> <code>Banner</code> renders a
  plain <code>&lt;div&gt;</code> with no <code>role</code> and no <code>aria-live</code>. A banner
  that is part of the page when it loads is read in document order, which is fine. A banner that
  appears <em>after</em> an action — the usual case for <code>variant="error"</code> — is not
  announced unless you say so yourself:
  <pre class="mt-3 overflow-x-auto rounded bg-kumo-base p-3 font-mono text-xs"><code>&lt;div role="alert"&gt;
  &lt;Banner variant="error" title="Save failed" description="Please try again." /&gt;
&lt;/div&gt;</code></pre>
  Use <code>role="alert"</code> for failures and <code>role="status"</code> for routine updates.
  Do not put a role on a banner that is always present, or it will announce on every page load.
</div>

<h2>API Reference</h2>
<PropsTable component="Banner" />
