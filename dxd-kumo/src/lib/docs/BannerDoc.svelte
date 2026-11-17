<script>
  import Banner from '../custom/banner-compound.js';
  import Link from '../custom/link-compound.js';
  import Icon from '../custom/Icon.svelte';
  import Text from '../custom/Text.svelte';
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';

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

  const variantsCode = `<script>
  ${IMPORT_BANNER}
  ${IMPORT_ICON}
<\/script>

<Banner title="Update available" description="A new version is ready to install.">
  {#snippet icon()}<Icon name="info" />{/snippet}
</Banner>
<Banner variant="alert" title="Session expiring" description="Your session will expire in 5 minutes.">
  {#snippet icon()}<Icon name="warning" />{/snippet}
</Banner>
<Banner variant="error" title="Save failed" description="We couldn't save your changes. Please try again.">
  {#snippet icon()}<Icon name="warning-circle" />{/snippet}
</Banner>
<Banner variant="secondary" title="Maintenance scheduled" description="This service will be unavailable for 10 minutes.">
  {#snippet icon()}<Icon name="info" />{/snippet}
</Banner>`;

  const alertCode = `<script>
  ${IMPORT_BANNER}
  ${IMPORT_ICON}
<\/script>

<Banner variant="alert" title="Session expiring" description="Your session will expire in 5 minutes.">
  {#snippet icon()}<Icon name="warning" />{/snippet}
</Banner>`;

  const errorCode = `<script>
  ${IMPORT_BANNER}
  ${IMPORT_ICON}
<\/script>

<Banner variant="error" title="Save failed" description="We couldn't save your changes. Please try again.">
  {#snippet icon()}<Icon name="warning-circle" />{/snippet}
</Banner>`;

  const secondaryCode = `<script>
  ${IMPORT_BANNER}
  ${IMPORT_ICON}
<\/script>

<Banner variant="secondary" title="Maintenance scheduled" description="This service will be unavailable for 10 minutes.">
  {#snippet icon()}<Icon name="info" />{/snippet}
</Banner>`;

  const withIconCode = `<script>
  ${IMPORT_BANNER}
  ${IMPORT_ICON}
<\/script>

<Banner variant="alert" title="Review required" description="Please review your billing information before proceeding.">
  {#snippet icon()}<Icon name="warning" />{/snippet}
</Banner>`;

  const withActionCode = `<script>
  ${IMPORT_BANNER}
  ${IMPORT_ICON}
<\/script>

<Banner title="Update available" description="A new version is ready to install.">
  {#snippet icon()}<Icon name="info" />{/snippet}
  {#snippet action()}
    <Banner.Action>Update</Banner.Action>
    <Banner.Action variant="ghost" aria-label="Dismiss">
      {#snippet icon()}<Icon name="x" />{/snippet}
    </Banner.Action>
  {/snippet}
</Banner>`;

  const withActionsCode = `<script>
  ${IMPORT_BANNER}
  ${IMPORT_ICON}
<\/script>

<Banner variant="error" title="Your account is 90 days past due." description="Pay now to avoid interruption.">
  {#snippet icon()}<Icon name="warning" />{/snippet}
  {#snippet action()}
    <Banner.Action>Pay now</Banner.Action>
    <Banner.Action variant="secondary">Go to billing</Banner.Action>
  {/snippet}
</Banner>`;

  const compactCode = `<script>
  ${IMPORT_BANNER}
  ${IMPORT_LINK}
<\/script>

<Banner
  size="sm"
  description="A DNS record for puppies.cloudflare.dev already exists in this zone."
>
  {#snippet action()}
    <Link href="#">Manage DNS for puppies.cloudflare.dev</Link>
  {/snippet}
</Banner>`;

  const compactWithCtaCode = `<script>
  ${IMPORT_BANNER}
  ${IMPORT_ICON}
<\/script>

<Banner
  size="sm"
  description="A DNS record for puppies.cloudflare.dev already exists in this zone."
>
  {#snippet action()}
    <Banner.Action>Manage DNS</Banner.Action>
    <Banner.Action variant="ghost">
      {#snippet icon()}<Icon name="x" />{/snippet}
    </Banner.Action>
  {/snippet}
</Banner>`;

  const compactWithoutActionCode = `<script>
  ${IMPORT_BANNER}
<\/script>

<Banner
  size="sm"
  description="A DNS record for puppies.cloudflare.dev already exists in this zone."
/>`;

  const customContentCode = `<script>
  ${IMPORT_BANNER}
  ${IMPORT_ICON}
  ${IMPORT_TEXT}
<\/script>

<Banner title="Custom content supported">
  {#snippet icon()}<Icon name="info" />{/snippet}
  {#snippet description()}
    <Text class="text-inherit">
      This banner supports <strong>custom content</strong> with Text.
    </Text>
  {/snippet}
</Banner>`;
</script>

<h1>Banner</h1>
<p>Displays contextual inline messages for informational, alert, or error states.</p>

<!-- Hero: all variants -->
<ComponentExample code={variantsCode} controlled>
  <div class="w-full space-y-3">
    <Banner title="Update available" description="A new version is ready to install.">
      {#snippet icon()}<Icon name="info" />{/snippet}
    </Banner>
    <Banner variant="alert" title="Session expiring" description="Your session will expire in 5 minutes.">
      {#snippet icon()}<Icon name="warning" />{/snippet}
    </Banner>
    <Banner variant="error" title="Save failed" description="We couldn't save your changes. Please try again.">
      {#snippet icon()}<Icon name="warning-circle" />{/snippet}
    </Banner>
    <Banner variant="secondary" title="Maintenance scheduled" description="This service will be unavailable for 10 minutes.">
      {#snippet icon()}<Icon name="info" />{/snippet}
    </Banner>
  </div>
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
<ComponentExample code={variantsCode} controlled>
  <Banner title="Update available" description="A new version is ready to install.">
    {#snippet icon()}<Icon name="info" />{/snippet}
  </Banner>
</ComponentExample>

<h4>Alert</h4>
<ComponentExample code={alertCode} controlled>
  <Banner variant="alert" title="Session expiring" description="Your session will expire in 5 minutes.">
    {#snippet icon()}<Icon name="warning" />{/snippet}
  </Banner>
</ComponentExample>

<h4>Error</h4>
<ComponentExample code={errorCode} controlled>
  <Banner variant="error" title="Save failed" description="We couldn't save your changes. Please try again.">
    {#snippet icon()}<Icon name="warning-circle" />{/snippet}
  </Banner>
</ComponentExample>

<h4>Secondary</h4>
<ComponentExample code={secondaryCode} controlled>
  <Banner variant="secondary" title="Maintenance scheduled" description="This service will be unavailable for 10 minutes.">
    {#snippet icon()}<Icon name="info" />{/snippet}
  </Banner>
</ComponentExample>

<h3>With icon</h3>
<ComponentExample code={withIconCode} controlled>
  <Banner variant="alert" title="Review required" description="Please review your billing information before proceeding.">
    {#snippet icon()}<Icon name="warning" />{/snippet}
  </Banner>
</ComponentExample>

<h3>With action</h3>
<ComponentExample code={withActionCode} controlled>
  <div class="w-full space-y-3">
    <Banner title="Update available" description="A new version is ready to install.">
      {#snippet icon()}<Icon name="info" />{/snippet}
      {#snippet action()}
        <Banner.Action>Update</Banner.Action>
        <Banner.Action variant="ghost" aria-label="Dismiss">
          {#snippet icon()}<Icon name="x" />{/snippet}
        </Banner.Action>
      {/snippet}
    </Banner>
    <Banner variant="error" title="Save failed" description="We couldn't save your changes. Please try again.">
      {#snippet icon()}<Icon name="warning-circle" />{/snippet}
      {#snippet action()}
        <Banner.Action>Retry</Banner.Action>
        <Banner.Action variant="ghost" aria-label="Dismiss">
          {#snippet icon()}<Icon name="x" />{/snippet}
        </Banner.Action>
      {/snippet}
    </Banner>
    <Banner variant="alert" title="Save failed" description="We couldn't save your changes. Please try again.">
      {#snippet icon()}<Icon name="warning-circle" />{/snippet}
      {#snippet action()}
        <Banner.Action>Retry</Banner.Action>
        <Banner.Action variant="ghost" aria-label="Dismiss">
          {#snippet icon()}<Icon name="x" />{/snippet}
        </Banner.Action>
      {/snippet}
    </Banner>
    <Banner variant="secondary" title="Save failed" description="We couldn't save your changes. Please try again.">
      {#snippet icon()}<Icon name="warning-circle" />{/snippet}
      {#snippet action()}
        <Banner.Action>Retry</Banner.Action>
        <Banner.Action variant="ghost" aria-label="Dismiss">
          {#snippet icon()}<Icon name="x" />{/snippet}
        </Banner.Action>
      {/snippet}
    </Banner>
  </div>
</ComponentExample>

<h3>With multiple actions</h3>
<!-- overflow-x-auto: two CTAs cannot fit beside the text on a 320px viewport,
     so this demo scrolls horizontally instead of overflowing the page. -->
<ComponentExample code={withActionsCode} controlled>
  <div class="w-full space-y-3 overflow-x-auto">
    <Banner variant="error" title="Your account is 90 days past due." description="Pay now to avoid interruption.">
      {#snippet icon()}<Icon name="warning" />{/snippet}
      {#snippet action()}
        <Banner.Action>Pay now</Banner.Action>
        <Banner.Action variant="secondary">Go to billing</Banner.Action>
      {/snippet}
    </Banner>
  </div>
</ComponentExample>

<h3>Compact size</h3>
<p>
  Use <code>size="sm"</code> in dialogs and other space-constrained contexts. Here, a banner
  should support the surrounding experience without competing with its primary action, so prefer a
  Kumo <code>Link</code> that renders inline with the description. When greater emphasis is
  warranted, use <code>Banner.Action</code>, which renders at the trailing end.
</p>

<h4>With inline link</h4>
<ComponentExample code={compactCode} controlled>
  <Banner
    size="sm"
    description="A DNS record for puppies.cloudflare.dev already exists in this zone."
  >
    {#snippet action()}
      <Link href="#">Manage DNS for puppies.cloudflare.dev</Link>
    {/snippet}
  </Banner>
</ComponentExample>

<h4>With CTA</h4>
<ComponentExample code={compactWithCtaCode} controlled>
  <Banner
    size="sm"
    description="A DNS record for puppies.cloudflare.dev already exists in this zone."
  >
    {#snippet action()}
      <Banner.Action>Manage DNS</Banner.Action>
      <Banner.Action variant="ghost">
        <Icon name="x" />
      </Banner.Action>
    {/snippet}
  </Banner>
</ComponentExample>

<h4>Without action</h4>
<ComponentExample code={compactWithoutActionCode} controlled>
  <Banner
    size="sm"
    description="A DNS record for puppies.cloudflare.dev already exists in this zone."
  />
</ComponentExample>

<h3>Custom content</h3>
<ComponentExample code={customContentCode} controlled>
  <Banner title="Custom content supported">
    {#snippet icon()}<Icon name="info" />{/snippet}
    {#snippet description()}
      <Text class="text-inherit">
        This banner supports <strong>custom content</strong> with Text.
      </Text>
    {/snippet}
  </Banner>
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
