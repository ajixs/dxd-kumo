<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import Link from '../custom/link-compound.js';

  const barrelCode = `import { Link } from '@dxd/kumo';`;
  const granularCode = `import { Link } from '@dxd/kumo/components/link';`;

  const usageCode = `<script>
  import { Link } from "@dxd/kumo";
<\/script>

<p>
  Read our <Link href="/docs">documentation</Link> for more details.
</p>`;

  const externalCode = `<script>
  import { Link } from '@dxd/kumo';
<\/script>

<Link
  href="https://cloudflare.com"
  target="_blank"
  rel="noopener noreferrer"
>
  Visit Cloudflare <Link.ExternalIcon />
</Link>`;

  const providerCode = `// File: AppLink.svelte
<script>
  // Your wrapper receives href and bridges it to your router.
  // External URLs stay a plain <a>.
  let { href, children, ...rest } = $props();

  const isExternal = $derived(
    typeof href === 'string' &&
      href.startsWith('http') &&
      new URL(href).origin !== window.location.origin
  );
<\/script>

{#if isExternal}
  <a {href} target="_blank" rel="noreferrer noopener" {...rest}>
    {@render children?.()}
  </a>
{:else}
  <!-- Swap this anchor for your router's link component. -->
  <a {href} {...rest}>{@render children?.()}</a>
{/if}

// File: App.svelte
<script>
  import { Link, LinkProvider } from '@dxd/kumo';
  import AppLink from './AppLink.svelte';
<\/script>

<!-- Once at the app root: every <Link href> inside now routes through AppLink. -->
<LinkProvider component={AppLink}>
  <Link href="/dashboard">Dashboard</Link>
</LinkProvider>`;

  const renderCode = `<script>
  import { Link } from '@dxd/kumo';
<\/script>

<Link
  variant="inline"
>
  {#snippet render(props)}
    <a {...props} data-router-link>Dashboard (via render)</a>
  {/snippet}
</Link>`;

  const variantsCode = `<script>
  import { Link } from '@dxd/kumo';
<\/script>

<Link href="#">Default inline link</Link>
<Link href="#" variant="current">Current color link</Link>
<Link href="#" variant="plain">Plain inline link</Link>`;

  const paragraphCode = `<script>
  import { Link } from '@dxd/kumo';
<\/script>

<p class="mx-auto max-w-md text-base leading-relaxed text-kumo-default">
  This is a paragraph with an <Link href="#">inline link</Link> that flows
  naturally with the surrounding text. Links maintain proper underline
  offset for readability.
</p>`;

  const inheritCode = `<script>
  import { Link } from '@dxd/kumo';
<\/script>

<p class="text-base text-kumo-danger">
  This error message contains a
  <Link href="#" variant="current">link</Link>
  that inherits the red color from its parent.
</p>`;
</script>

<h1>Link</h1>
<p>A styled anchor component for inline text links with multiple variants and composition support.</p>

<ComponentExample code={variantsCode} controlled={false}>
  <div class="grid gap-x-6 gap-y-4 text-base md:grid-cols-3">
    <Link href="#">Default inline link</Link>
    <Link href="#" variant="current">Current color link</Link>
    <Link href="#" variant="plain">Plain inline link</Link>
  </div>
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<Snippet code={barrelCode} lang="js" />
<h3>Granular</h3>
<Snippet code={granularCode} lang="js" />

<h2>Usage</h2>

<h3>Basic Link</h3>
<p>
  The default <code>Link</code> renders an underlined anchor with primary color styling. Pass
  <code>href</code> for the destination.
</p>
<Snippet code={usageCode} lang="svelte" />

<h3>External Links</h3>
<p>
  Use the <code>Link.ExternalIcon</code> subcomponent to indicate links that open in a new tab.
</p>
<ComponentExample code={externalCode} controlled={false}>
  <Link href="https://cloudflare.com" target="_blank" rel="noopener noreferrer" class="text-base">
    Visit Cloudflare <Link.ExternalIcon />
  </Link>
</ComponentExample>

<h3>Framework Integration (LinkProvider)</h3>
<p>
  For app-wide routing, configure a <code>LinkProvider</code> at your app root so every
  <code>Link href</code> bridges to your router. Your wrapper component receives <code>href</code>
  and is responsible for bridging to your router's API.
</p>
<Snippet code={providerCode} lang="svelte" />

<h3>Composition with render prop</h3>
<p>
  For exceptional cases where you need direct control over the rendered element, pass a
  <code>render</code> snippet. This bypasses the <code>LinkProvider</code> entirely — all other
  props (<code>href</code>, <code>target</code>, <code>class</code>, etc.) are merged onto the
  provided element automatically.
</p>
<Snippet code={renderCode} lang="svelte" />

<h2>Examples</h2>

<h3>Inline in Paragraph</h3>
<p>Links flow naturally within paragraph text with proper underline offset.</p>
<ComponentExample code={paragraphCode} controlled={false}>
  <p class="mx-auto max-w-md text-base leading-relaxed text-kumo-default">
    This is a paragraph with an <Link href="#">inline link</Link> that flows naturally with the
    surrounding text. Links maintain proper underline offset for readability.
  </p>
</ComponentExample>

<h3>External Link with Icon</h3>
<p>
  Use <code>Link.ExternalIcon</code> to visually indicate links that navigate away from
  your site.
</p>
<ComponentExample code={externalCode} controlled={false}>
  <Link href="https://cloudflare.com" target="_blank" rel="noopener noreferrer" class="text-base">
    Visit Cloudflare <Link.ExternalIcon />
  </Link>
</ComponentExample>

<h3>Current Variant (Color Inheritance)</h3>
<p>
  The <code>current</code> variant inherits color from its parent, useful for links within colored
  contexts like alerts.
</p>
<ComponentExample code={inheritCode} controlled={false}>
  <p class="text-base text-kumo-danger">
    This error message contains a <Link href="#" variant="current">link</Link> that inherits the red
    color from its parent.
  </p>
</ComponentExample>

<h3>Composition with render prop</h3>
<p>
  The render prop lets you compose Link styling onto any element, enabling
  integration with framework routing components.
</p>
<ComponentExample code={renderCode} controlled={false}>
  <Link href="#" variant="inline">
    {#snippet render(props)}
      <a {...props} data-router-link>Dashboard (via render)</a>
    {/snippet}
  </Link>
</ComponentExample>

<h2>API Reference</h2>

<h3>Link Props</h3>
<p>Extends all native anchor element attributes.</p>
<PropsTable component="Link" />

<h3>Variants</h3>
<div class="not-prose overflow-x-auto">
  <table class="w-full text-sm">
    <thead>
      <tr class="border-b border-kumo-hairline text-kumo-strong">
        <th class="px-4 py-3 text-left font-semibold">Variant</th>
        <th class="px-4 py-3 text-left font-semibold">Description</th>
        <th class="px-4 py-3 text-left font-semibold">Use case</th>
      </tr>
    </thead>
    <tbody class="text-kumo-strong">
      <tr class="border-b border-kumo-hairline">
        <td class="px-4 py-3 font-mono text-xs">inline</td>
        <td class="px-4 py-3 text-xs">Primary color with underline</td>
        <td class="px-4 py-3 text-xs">Default for inline text links</td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-4 py-3 font-mono text-xs">current</td>
        <td class="px-4 py-3 text-xs">Inherits parent text color with underline</td>
        <td class="px-4 py-3 text-xs">Links within colored contexts (alerts, errors)</td>
      </tr>
      <tr class="border-b border-kumo-hairline">
        <td class="px-4 py-3 font-mono text-xs">plain</td>
        <td class="px-4 py-3 text-xs">Primary color without underline</td>
        <td class="px-4 py-3 text-xs">Navigation links, menus, footers</td>
      </tr>
    </tbody>
  </table>
</div>

<h3>Link.ExternalIcon</h3>
<p>
  SVG icon component to indicate external links. Accepts all SVG element attributes.
</p>
<PropsTable component="LinkExternalIcon" />

<h2>Design Guidelines</h2>

<h3>When to Use Each Variant</h3>
<ul>
  <li><strong>inline</strong> — default choice for links within body text</li>
  <li><strong>current</strong> — links inside alerts, banners, or other colored containers</li>
  <li><strong>plain</strong> — navigation menus, footers, or where underlines are distracting</li>
</ul>

<h3>External Link Indicators</h3>
<ul>
  <li>Always use <code>Link.ExternalIcon</code> for links that open in new tabs</li>
  <li>Set <code>target="_blank"</code> and <code>rel="noopener noreferrer"</code> for security</li>
  <li>The icon provides a visual cue that users will leave the current site</li>
</ul>

<h3>Framework Integration</h3>
<ul>
  <li>
    Configure a <code>LinkProvider</code> at your app root to integrate with your
    client-side router
  </li>
  <li>
    Your wrapper receives <code>href</code> and maps it to your router's
    navigation prop
  </li>
  <li>
    The wrapper should handle external URLs by rendering a plain
    <code>&lt;a&gt;</code> instead of routing them
  </li>
  <li>
    Use the <code>render</code> prop as an escape hatch for exceptional cases that
    need direct control over the rendered element
  </li>
  <li>The <code>to</code> prop is deprecated — use <code>href</code> for all link destinations</li>
</ul>

<h3>Accessibility</h3>
<ul>
  <li>Links are keyboard focusable by default</li>
  <li>
    The external icon has <code>aria-hidden="true"</code> — make sure the link text itself
    explains the destination
  </li>
  <li>Ensure sufficient color contrast for all variants</li>
  <li>Use descriptive link text (avoid "click here")</li>
</ul>
