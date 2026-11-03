<script>
import ComponentExample from "./ComponentExample.svelte";
import PropsTable from "./PropsTable.svelte";
import LayerCard from "../custom/LayerCard.svelte";
import LayerCardPrimary from "../custom/LayerCardPrimary.svelte";
import LayerCardSecondary from "../custom/LayerCardSecondary.svelte";
import Button from "../custom/Button.svelte";
import Input from "../custom/Input.svelte";

const arrowRightPath = "M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z";

const heroCode = `<script>
  import { LayerCard, Button } from "@dxd/kumo";
<\/script>

<LayerCard>
  <LayerCardSecondary class="flex items-center justify-between">
    <div>Next Steps</div>
    <Button variant="ghost" size="sm" shape="square" aria-label="Go to next steps">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" /></svg>
    </Button>
  </LayerCardSecondary>
  <LayerCardPrimary>Get started with Kumo</LayerCardPrimary>
</LayerCard>`;

const barrelCode = `import { LayerCard, Button } from "@dxd/kumo";`;

const granularCode = `<script>
  import { LayerCard, LayerCardPrimary, LayerCardSecondary } from "@dxd/kumo";
<\/script>

<LayerCard class="w-[250px]">
  <LayerCardSecondary>Documentation</LayerCardSecondary>
  <LayerCardPrimary>Learn how to use Kumo components</LayerCardPrimary>
</LayerCard>`;

const usageCode = `<LayerCard class="w-[250px]">
  <LayerCardSecondary>Documentation</LayerCardSecondary>
  <LayerCardPrimary>Learn how to use Kumo components</LayerCardPrimary>
</LayerCard>`;

const surfaceCode = `<LayerCard class="w-[250px] p-4">
  Learn how to use Kumo components
</LayerCard>`;

const surfaceRichCode = `<LayerCard class="w-[250px] p-4">
  <p class="text-sm text-kumo-subtle">Quick start guide for new users</p>
</LayerCard>`;

const basicCode = `<LayerCard class="w-[250px]">
  <LayerCardSecondary>Getting Started</LayerCardSecondary>
  <LayerCardPrimary>
    <p class="text-sm text-kumo-subtle">Quick start guide for new users</p>
  </LayerCardPrimary>
</LayerCard>`;

const multipleCode = `<div class="flex gap-4">
  <LayerCard class="w-[200px]">
    <LayerCardSecondary>Components</LayerCardSecondary>
    <LayerCardPrimary>
      <p class="text-sm">Browse all components</p>
    </LayerCardPrimary>
  </LayerCard>
  <LayerCard class="w-[200px]">
    <LayerCardSecondary>Examples</LayerCardSecondary>
    <LayerCardPrimary>
      <p class="text-sm">View code examples</p>
    </LayerCardPrimary>
  </LayerCard>
</div>`;

const filterCode = `<script>
  import { LayerCard, LayerCardPrimary, LayerCardSecondary, Input } from "@dxd/kumo";
  let filter = $state("all");
  let search = $state("");
  const origins = [
    { origin: "challenges.cloudflare.com", s2xx: 1, s3xx: 0, s4xx: 0, s5xx: 0, duration: "95.4ms" },
    { origin: "Unknown", s2xx: 19, s3xx: 2, s4xx: 7, s5xx: 1, duration: "463.7ms" },
    { origin: "api.example.com", s2xx: 42, s3xx: 5, s4xx: 3, s5xx: 0, duration: "128.1ms" }
  ];
  let filtered = $derived(
    origins.filter((o) => {
      if (filter === "2xx" && o.s2xx === 0) return false;
      if (filter === "4xx" && o.s4xx === 0) return false;
      if (filter === "3xx" && o.s3xx === 0) return false;
      if (filter === "5xx" && o.s5xx === 0) return false;
      if (search && !o.origin.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    })
  );
<\/script>

<LayerCard class="w-full max-w-[540px]">
  <LayerCardSecondary>Subrequests</LayerCardSecondary>
  <LayerCardPrimary>
    <div class="mb-2 flex items-center gap-3">
      <Input size="sm" placeholder="Filter origins…" aria-label="Filter origins" value={search} oninput={(e) => (search = e.target.value)} class="min-w-0 flex-1" />
      <div class="flex shrink-0 gap-1" role="tablist" aria-label="Status filter">
        {#each ["all", "2xx", "3xx", "4xx", "5xx"] as t}
          <button type="button" role="tab" aria-selected={filter === t} onclick={() => (filter = t)}>{t === "all" ? "All" : t}</button>
        {/each}
      </div>
    </div>
    {#each filtered as row}
      <div>{row.origin} — 2xx {row.s2xx} — {row.duration}</div>
    {/each}
    <div>Showing {filtered.length} of {origins.length}</div>
  </LayerCardPrimary>
</LayerCard>`;

const testIdCode = `<LayerCard class="w-[250px]">
  <LayerCardSecondary data-testid="card-header">
    Getting Started
  </LayerCardSecondary>
  <LayerCardPrimary data-testid="card-body">
    <p class="text-sm text-kumo-subtle">Quick start guide for new users</p>
  </LayerCardPrimary>
</LayerCard>`;

let filter = $state("all");
let search = $state("");
const origins = [
  { origin: "challenges.cloudflare.com", s2xx: 1, s3xx: 0, s4xx: 0, s5xx: 0, duration: "95.4ms" },
  { origin: "Unknown", s2xx: 19, s3xx: 2, s4xx: 7, s5xx: 1, duration: "463.7ms" },
  { origin: "api.example.com", s2xx: 42, s3xx: 5, s4xx: 3, s5xx: 0, duration: "128.1ms" }
];
let filtered = $derived(
  origins.filter((o) => {
    if (filter === "2xx" && o.s2xx === 0) return false;
    if (filter === "4xx" && o.s4xx === 0) return false;
      if (filter === "3xx" && o.s3xx === 0) return false;
      if (filter === "5xx" && o.s5xx === 0) return false;
    if (search && !o.origin.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  })
);
</script>

<h1>Layer Card</h1>
<p>A card component with a layered visual effect, perfect for navigation or feature highlights.</p>

<ComponentExample code={heroCode} lang="svelte">
  <LayerCard>
    <LayerCardSecondary class="flex items-center justify-between">
      <div>Next Steps</div>
      <Button variant="ghost" size="sm" shape="square" aria-label="Go to next steps">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor" width="16" height="16" aria-hidden="true"><path d={arrowRightPath} /></svg>
      </Button>
    </LayerCardSecondary>
    <LayerCardPrimary>Get started with Kumo</LayerCardPrimary>
  </LayerCard>
</ComponentExample>

<h2>Installation</h2>
<h3>Barrel</h3>
<ComponentExample code={barrelCode} lang="svelte" preview={false} />
<h3>Granular</h3>
<ComponentExample code={granularCode} lang="svelte" preview={false} />

<h2>Usage</h2>
<ComponentExample code={usageCode} lang="svelte">
  <LayerCard class="w-[250px]">
    <LayerCardSecondary>Documentation</LayerCardSecondary>
    <LayerCardPrimary>Learn how to use Kumo components</LayerCardPrimary>
  </LayerCard>
</ComponentExample>
<p><code>LayerCard</code> also supports a simple surface-style mode for cases where you do not need a secondary header row. In those cases, render content directly inside <code>LayerCard</code> instead of wrapping it in <code>LayerCard.Primary</code>.</p>
<ComponentExample code={surfaceCode} lang="svelte">
  <LayerCard class="w-[250px] p-4">
    Learn how to use Kumo components
  </LayerCard>
</ComponentExample>

<h2>Examples</h2>
<h3>Basic Card</h3>
<ComponentExample code={basicCode} lang="svelte">
  <LayerCard class="w-[250px]">
    <LayerCardSecondary>Getting Started</LayerCardSecondary>
    <LayerCardPrimary>
      <p class="text-sm text-kumo-subtle">Quick start guide for new users</p>
    </LayerCardPrimary>
  </LayerCard>
</ComponentExample>

<h3>Surface-style Card</h3>
<ComponentExample code={surfaceRichCode} lang="svelte">
  <LayerCard class="w-[250px] p-4">
    <p class="text-sm text-kumo-subtle">Quick start guide for new users</p>
  </LayerCard>
</ComponentExample>

<h3>Multiple Cards</h3>
<ComponentExample code={multipleCode} lang="svelte">
  <div class="flex gap-4">
    <LayerCard class="w-[200px]">
      <LayerCardSecondary>Components</LayerCardSecondary>
      <LayerCardPrimary>
        <p class="text-sm">Browse all components</p>
      </LayerCardPrimary>
    </LayerCard>
    <LayerCard class="w-[200px]">
      <LayerCardSecondary>Examples</LayerCardSecondary>
      <LayerCardPrimary>
        <p class="text-sm">View code examples</p>
      </LayerCardPrimary>
    </LayerCard>
  </div>
</ComponentExample>

<h3>Filter Toolbar with Small Tabs</h3>
<ComponentExample code={filterCode} lang="svelte">
  <LayerCard class="w-full max-w-[540px]">
    <LayerCardSecondary>Subrequests</LayerCardSecondary>
    <LayerCardPrimary>
      <div class="mb-2 flex items-center gap-3">
        <Input
          size="sm"
          placeholder="Filter origins…"
          aria-label="Filter origins"
          value={search}
          oninput={(e) => (search = e.target.value)}
          class="min-w-0 flex-1"
        />
        <div class="flex shrink-0 gap-1" role="tablist" aria-label="Status filter">
          {#each ["all", "2xx", "3xx", "4xx", "5xx"] as t}
            <button
              type="button"
              role="tab"
              aria-selected={filter === t}
              class="rounded px-2 py-1 text-xs {filter === t ? 'bg-kumo-fill font-medium' : 'text-kumo-subtle'}"
              onclick={() => (filter = t)}
            >{t === "all" ? "All" : t}</button>
          {/each}
        </div>
      </div>
      <div class="-mx-1 text-sm">
        <div class="grid grid-cols-[1fr_auto_auto] gap-x-4 border-b border-kumo-fill px-1 pb-2 text-xs font-medium text-kumo-subtle">
          <span>Origin</span>
          <span class="w-28 text-right">Requests</span>
          <span class="w-20 text-right">Duration</span>
        </div>
        {#each filtered as row, i}
          <div class="grid grid-cols-[1fr_auto_auto] items-center gap-x-4 px-1 py-2.5 {i < filtered.length - 1 ? 'border-b border-kumo-hairline' : ''}">
            <span class="truncate font-medium text-kumo-default">{row.origin}</span>
            <div class="flex w-28 items-center justify-end gap-1.5">
              {#if row.s2xx > 0}<span class="rounded bg-green-100 px-2 py-0.5 text-xs text-green-700">2xx {row.s2xx}</span>{/if}
              {#if row.s4xx > 0}<span class="rounded bg-red-100 px-2 py-0.5 text-xs text-red-700">4xx {row.s4xx}</span>{/if}
            </div>
            <span class="w-20 text-right text-kumo-subtle">{row.duration}</span>
          </div>
        {/each}
      </div>
      <div class="-mx-1 border-t border-kumo-fill pt-2 text-xs text-kumo-subtle">
        Showing {filtered.length} of {origins.length}
      </div>
    </LayerCardPrimary>
  </LayerCard>
</ComponentExample>

<h3>Test IDs</h3>
<ComponentExample code={testIdCode} lang="svelte">
  <LayerCard class="w-[250px]">
    <LayerCardSecondary data-testid="card-header">Getting Started</LayerCardSecondary>
    <LayerCardPrimary data-testid="card-body">
      <p class="text-sm text-kumo-subtle">Quick start guide for new users</p>
    </LayerCardPrimary>
  </LayerCard>
</ComponentExample>

<h2>API Reference</h2>
<PropsTable component="LayerCard" />
<PropsTable component="LayerCardPrimary" />
<PropsTable component="LayerCardSecondary" />
