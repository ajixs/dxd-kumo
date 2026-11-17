<script>
  import ComponentExample from './ComponentExample.svelte';
  import PropsTable from './PropsTable.svelte';
  import Snippet from './Snippet.svelte';
  import { TableOfContents, useTableOfContentsActiveId } from '../custom/table-of-contents-compound.js';

  const headings = [
    'Introduction',
    'Installation',
    'Usage',
    'API Reference',
    'Examples',
  ];

  // ─── Interactive demo state ────────────────────────────────────────────
  let active = $state('Introduction');

  // ─── Scrollspy demo state ──────────────────────────────────────────────
  const scrollspySections = [
    { id: 'scrollspy-demo-overview', title: 'Overview' },
    { id: 'scrollspy-demo-install', title: 'Installation' },
    { id: 'scrollspy-demo-usage', title: 'Usage' },
    { id: 'scrollspy-demo-api', title: 'API' },
  ];
  let scrollspyRoot = $state(null);
  const toc = useTableOfContentsActiveId({
    ids: scrollspySections.map((s) => s.id),
    root: () => scrollspyRoot,
    trackHash: false,
  });

  function jumpToSection(section) {
    toc.selectSection(section.id);
    // guarded: jsdom has no scrollIntoView (same guard as TabsRoot).
    scrollspyRoot
      ?.querySelector(`#${section.id}`)
      ?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
  }

  // ─── Render-prop demo state ────────────────────────────────────────────
  let clicked = $state(null);

  const installationCode = `import { TableOfContents } from "@dxd/kumo";`;

  const granularCode = `import { TableOfContents } from "@dxd/kumo/components/table-of-contents";`;

  const usageCode = `<script>
  import { TableOfContents } from "@dxd/kumo";
<\/script>

<TableOfContents>
  <TableOfContents.Title>On this page</TableOfContents.Title>
  <TableOfContents.List>
    <TableOfContents.Item href="#intro" active>Introduction</TableOfContents.Item>
    <TableOfContents.Item href="#api">API Reference</TableOfContents.Item>
  </TableOfContents.List>
</TableOfContents>`;

  const scrollTrackingCode = `<script>
  import { TableOfContents, useTableOfContentsActiveId } from "@dxd/kumo";

  const headings = [
    { slug: "introduction", text: "Introduction" },
    { slug: "usage", text: "Usage" },
    { slug: "api-reference", text: "API Reference" },
  ];

  let container = $state(null);

  const toc = useTableOfContentsActiveId({
    ids: headings.map((h) => h.slug),
    offset: 64, // fixed header height in px
    root: () => container, // optional: track a scroll container instead of the viewport
  });
<\/script>

<TableOfContents>
  <TableOfContents.Title>On this page</TableOfContents.Title>
  <TableOfContents.List>
    {#each headings as h (h.slug)}
      <TableOfContents.Item
        href={'#' + h.slug}
        active={toc.activeId === h.slug}
        onclick={() => toc.selectSection(h.slug)}
      >{h.text}</TableOfContents.Item>
    {/each}
  </TableOfContents.List>
</TableOfContents>`;

  const customElementCode = `<script>
  import { TableOfContents } from "@dxd/kumo";
<\/script>

<TableOfContents.Item active>
  Introduction
  {#snippet render({ props, children })}
    <button {...props} type="button">{@render children?.()}</button>
  {/snippet}
</TableOfContents.Item>`;

  const interactiveCode = `<script>
  import { TableOfContents } from '@dxd/kumo';

  const headings = ['Introduction', 'Installation', 'Usage', 'API Reference', 'Examples'];
  let active = $state('Introduction');
<\/script>

<TableOfContents>
  <TableOfContents.Title>On this page</TableOfContents.Title>
  <TableOfContents.List>
    {#each headings as heading (heading)}
      <TableOfContents.Item
        active={heading === active}
        onclick={() => (active = heading)}
        class="cursor-pointer"
      >{heading}</TableOfContents.Item>
    {/each}
  </TableOfContents.List>
</TableOfContents>`;

  const noActiveCode = `<script>
  import { TableOfContents } from '@dxd/kumo';

  const headings = ['Introduction', 'Installation', 'Usage', 'API Reference', 'Examples'];
<\/script>

<TableOfContents>
  <TableOfContents.Title>On this page</TableOfContents.Title>
  <TableOfContents.List>
    {#each headings as heading (heading)}
      <TableOfContents.Item class="cursor-pointer">{heading}</TableOfContents.Item>
    {/each}
  </TableOfContents.List>
</TableOfContents>`;

  const groupsCode = `<script>
  import { TableOfContents } from '@dxd/kumo';
<\/script>

<TableOfContents>
  <TableOfContents.Title>On this page</TableOfContents.Title>
  <TableOfContents.List>
    <TableOfContents.Item active class="cursor-pointer">Overview</TableOfContents.Item>
    <TableOfContents.Group label="Examples" href="#examples">
      <TableOfContents.Item class="cursor-pointer">Basic example</TableOfContents.Item>
      <TableOfContents.Item class="cursor-pointer">Advanced example</TableOfContents.Item>
    </TableOfContents.Group>
    <TableOfContents.Group label="Getting Started">
      <TableOfContents.Item class="cursor-pointer">Installation</TableOfContents.Item>
      <TableOfContents.Item class="cursor-pointer">Configuration</TableOfContents.Item>
    </TableOfContents.Group>
    <TableOfContents.Group label="API" href="#api-reference">
      <TableOfContents.Item class="cursor-pointer">Props</TableOfContents.Item>
      <TableOfContents.Item class="cursor-pointer">Events</TableOfContents.Item>
    </TableOfContents.Group>
  </TableOfContents.List>
</TableOfContents>`;

  const withoutTitleCode = `<script>
  import { TableOfContents } from '@dxd/kumo';

  const headings = ['Introduction', 'Installation', 'Usage'];
<\/script>

<TableOfContents>
  <TableOfContents.List>
    {#each headings as heading (heading)}
      <TableOfContents.Item
        active={heading === 'Introduction'}
        class="cursor-pointer"
      >{heading}</TableOfContents.Item>
    {/each}
  </TableOfContents.List>
</TableOfContents>`;

  const reactRouterCode = `<script>
  import { TableOfContents } from '@dxd/kumo';
<\/script>

<!-- SvelteKit: ganti <a> dengan komponen link-mu lewat snippet render. -->
<TableOfContents>
  <TableOfContents.List>
    <TableOfContents.Item active>
      {#snippet render({ props, children })}
        <a {...props} href="/intro">{@render children?.()}</a>
      {/snippet}
      Introduction
    </TableOfContents.Item>
  </TableOfContents.List>
</TableOfContents>`;

  const nextJsCode = `<script>
  import { TableOfContents } from '@dxd/kumo';
<\/script>

<!-- Router apa pun: yang penting props dari snippet diteruskan ke link-mu,
     termasuk href, aria-current, dan handler klik. -->
<TableOfContents>
  <TableOfContents.List>
    <TableOfContents.Item active>
      {#snippet render({ props, children })}
        <a {...props} href="/intro">{@render children?.()}</a>
      {/snippet}
      Introduction
    </TableOfContents.Item>
  </TableOfContents.List>
</TableOfContents>`;

  const buttonNavCode = `<script>
  import { TableOfContents } from '@dxd/kumo';

  let clicked = $state('');

  function handleClick() {
    clicked = 'Introduction';
  }
<\/script>

<TableOfContents>
  <TableOfContents.List>
    <TableOfContents.Item onclick={handleClick}>
      {#snippet render({ props, children })}
        <button {...props} type="button">{@render children?.()}</button>
      {/snippet}
      Introduction
    </TableOfContents.Item>
  </TableOfContents.List>
</TableOfContents>

{#if clicked}
  <p class="text-xs text-kumo-subtle">Clicked: {clicked}</p>
{/if}`;
</script>

<h1>Table of Contents</h1>
<p class="text-kumo-subtle">
  Presentational compound component for section navigation with an active indicator bar.
</p>

<!-- Hero demo — Basic -->
<ComponentExample code={usageCode}>
  <div class="min-w-48">
    <TableOfContents>
      <TableOfContents.Title>On this page</TableOfContents.Title>
      <TableOfContents.List>
        {#each headings as heading (heading)}
          <TableOfContents.Item active={heading === 'Usage'} class="cursor-pointer">
            {heading}
          </TableOfContents.Item>
        {/each}
      </TableOfContents.List>
    </TableOfContents>
  </div>
</ComponentExample>

<h2>Installation</h2>

<h3>Barrel</h3>
<Snippet code={installationCode} lang="ts" />

<h3>Granular</h3>
<Snippet code={granularCode} lang="ts" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />
<p>
  This component is purely presentational — you control <code>active</code> on each item.
  For automatic scroll tracking, pair it with the <code>useTableOfContentsActiveId</code>
  hook below.
</p>

<h2>Scroll tracking</h2>
<p>
  <code>useTableOfContentsActiveId</code> derives the active section from scroll position:
  pass the section ids in document order and it returns the id of the topmost
  section in view, plus a <code>selectSection</code> action that pins a clicked section
  until the smooth scroll settles (so short sections stay highlighted after a
  jump). Hash deep-links (<code>#usage</code>) are handled automatically. The hook is
  SSR-safe — all DOM access happens in effects.
</p>
<Snippet code={scrollTrackingCode} lang="svelte" />
<p>
  Pass a <code>root</code> element to track a custom scroll container instead of the
  viewport (and <code>trackHash: false</code> when hash navigation doesn't apply):
</p>
<div class="not-prose component-example">
  <div class="component-preview">
    <div class="flex w-full max-w-xl gap-6">
      <div class="min-w-40">
        <TableOfContents>
          <TableOfContents.Title>On this page</TableOfContents.Title>
          <TableOfContents.List>
            {#each scrollspySections as section (section.id)}
              <TableOfContents.Item active={toc.activeId === section.id}>
                {section.title}
                {#snippet render({ props, children })}
                  <button {...props} type="button" onclick={() => jumpToSection(section)}>
                    {@render children?.()}
                  </button>
                {/snippet}
              </TableOfContents.Item>
            {/each}
          </TableOfContents.List>
        </TableOfContents>
      </div>
      <div bind:this={scrollspyRoot} class="h-64 flex-1 overflow-y-auto rounded-lg border border-kumo-hairline p-4">
        {#each scrollspySections as section (section.id)}
          <section>
            <h4 id={section.id} class="mb-2 scroll-mt-2 text-sm font-semibold">{section.title}</h4>
            <p class="mb-6 text-sm text-kumo-subtle">
              Scrollable placeholder copy for the {section.title} section. Scrollable placeholder
              copy for the {section.title} section. Scrollable placeholder copy for the
              {section.title} section. Scrollable placeholder copy for the {section.title} section.
              Scrollable placeholder copy for the {section.title} section. Scrollable placeholder
              copy for the {section.title} section.
            </p>
          </section>
        {/each}
        <div class="h-40"></div>
      </div>
    </div>
  </div>
</div>

<h3>Options</h3>
<p>
  <code>ids</code> — section anchor ids, in document order (required). <code>offset</code> — px from
  the top of the viewport/root to the activation line, typically your fixed
  header height (default <code>0</code>). <code>root</code> — custom scroll container (default:
  viewport). <code>trackHash</code> — select the section from <code>location.hash</code> on load and
  <code>hashchange</code> (default <code>true</code>).
</p>

<h2 id="examples">Examples</h2>

<h3>Interactive</h3>
<p>
  Click an item to set it as active. The consumer controls state via <code>active</code>
  and <code>onclick</code>.
</p>
<ComponentExample code={interactiveCode}>
<div class="min-w-48">
  <TableOfContents>
    <TableOfContents.Title>On this page</TableOfContents.Title>
    <TableOfContents.List>
      {#each headings as heading (heading)}
        <TableOfContents.Item
          active={heading === active}
          onclick={() => (active = heading)}
          class="cursor-pointer"
        >{heading}</TableOfContents.Item>
      {/each}
    </TableOfContents.List>
  </TableOfContents>
</div>
  
</ComponentExample>

<h3>No active item</h3>
<p>
  When no item has <code>active</code> set, all items show the default subtle text style
  with a hover indicator.
</p>
<ComponentExample code={noActiveCode}>
<div class="min-w-48">
  <TableOfContents>
    <TableOfContents.Title>On this page</TableOfContents.Title>
    <TableOfContents.List>
      {#each headings as heading (heading)}
        <TableOfContents.Item class="cursor-pointer">{heading}</TableOfContents.Item>
      {/each}
    </TableOfContents.List>
  </TableOfContents>
</div>
  
</ComponentExample>

<h3>Groups</h3>
<p>
  Use <code>TableOfContents.Group</code> to organize items into labeled sections with
  indented children. Groups support two modes: pass an <code>href</code> to make the group
  label a clickable link (like "Examples" and "API" below), or omit it for a
  plain non-interactive title (like "Getting Started").
</p>
<ComponentExample code={groupsCode}>
<div class="min-w-48">
  <TableOfContents>
    <TableOfContents.Title>On this page</TableOfContents.Title>
    <TableOfContents.List>
      <TableOfContents.Item active class="cursor-pointer">Overview</TableOfContents.Item>
      <TableOfContents.Group label="Examples" href="#examples">
        <TableOfContents.Item class="cursor-pointer">Basic example</TableOfContents.Item>
        <TableOfContents.Item class="cursor-pointer">Advanced example</TableOfContents.Item>
      </TableOfContents.Group>
      <TableOfContents.Group label="Getting Started">
        <TableOfContents.Item class="cursor-pointer">Installation</TableOfContents.Item>
        <TableOfContents.Item class="cursor-pointer">Configuration</TableOfContents.Item>
      </TableOfContents.Group>
      <TableOfContents.Group label="API" href="#api-reference">
        <TableOfContents.Item class="cursor-pointer">Props</TableOfContents.Item>
        <TableOfContents.Item class="cursor-pointer">Events</TableOfContents.Item>
      </TableOfContents.Group>
    </TableOfContents.List>
  </TableOfContents>
</div>
  
</ComponentExample>

<h3>Without title</h3>
<p>
  The title sub-component is optional — use <code>TableOfContents.List</code> directly if
  you don't need a heading.
</p>
<ComponentExample code={withoutTitleCode}>
<div class="min-w-48">
  <TableOfContents>
    <TableOfContents.List>
      {#each headings.slice(0, 3) as heading (heading)}
        <TableOfContents.Item
          active={heading === 'Introduction'}
          class="cursor-pointer"
        >{heading}</TableOfContents.Item>
      {/each}
    </TableOfContents.List>
  </TableOfContents>
</div>
  
</ComponentExample>

<h3>Custom element</h3>
<p>
  Use the <code>render</code> snippet to swap the default anchor for a button, router
  link, or any element.
</p>
<Snippet code={customElementCode} lang="svelte" />
<div class="not-prose component-example">
  <div class="component-preview">
    <div class="min-w-48">
      <div class="space-y-3">
        <TableOfContents>
          <TableOfContents.List>
            {#each ['Introduction', 'Installation', 'Usage'] as text, i (text)}
              <TableOfContents.Item
                active={i === 0}
                onclick={() => (clicked = text)}
              >
                {text}
                {#snippet render({ props, children })}
                  <button {...props} type="button">{@render children?.()}</button>
                {/snippet}
              </TableOfContents.Item>
            {/each}
          </TableOfContents.List>
        </TableOfContents>
        {#if clicked}
          <p class="text-xs text-kumo-subtle">Clicked: {clicked}</p>
        {/if}
      </div>
    </div>
  </div>
</div>

<h4>React Router</h4>
<p>
  Teruskan <code>props</code> dari snippet <code>render</code> ke link router-mu,
  supaya <code>href</code>, <code>aria-current</code>, dan handler klik tetap
  bekerja.
</p>
<Snippet code={reactRouterCode} lang="svelte" />

<h4>Next.js</h4>
<p>
  Polanya sama untuk framework apa pun, termasuk SvelteKit: yang diganti hanya
  elemen di dalam <code>render</code>.
</p>
<Snippet code={nextJsCode} lang="svelte" />

<h4>Button (no navigation)</h4>
<p>
  Tanpa navigasi, ganti anchor dengan <code>&lt;button&gt;</code> dan tangani
  klik sendiri.
</p>
<Snippet code={buttonNavCode} lang="svelte" />

<h2 id="api-reference">API Reference</h2>

<h3>TableOfContents</h3>
<p>Root nav container with a default <code>aria-label</code> of "Table of contents".</p>
<PropsTable component="TableOfContents" />

<h3>TableOfContents.Title</h3>
<p>Optional uppercase heading displayed above the list (renders a <code>p</code>).</p>
<PropsTable component="TableOfContents.Title" />

<h3>TableOfContents.List</h3>
<p>List container with a left border rail.</p>
<PropsTable component="TableOfContents.List" />

<h3>TableOfContents.Item</h3>
<p>
  Individual navigation link. Set <code>active</code> for the current section. Use the
  <code>render</code> snippet to swap the anchor for a router link or button.
</p>
<PropsTable component="TableOfContents.Item" />

<h3>TableOfContents.Group</h3>
<p>Groups items under a labeled section with indented children. Pass <code>href</code> to make the label a clickable link, or omit for a plain title.</p>
<PropsTable component="TableOfContents.Group" />
