<script>
  import Icon from '../custom/Icon.svelte';
  import { copyText } from '../custom/clipboard.js';
  import { ICON_PATHS } from '../custom/icon-paths.js';
  import Snippet from './Snippet.svelte';
  import PropsTable from './PropsTable.svelte';
  import ComponentExample from './ComponentExample.svelte';

  const barrelCode = `<script>
  import { Icon } from "@dxd/kumo";
<\/script>`;
  const granularCode = `<script>
  import { Icon } from "@dxd/kumo/components/icon";
<\/script>`;
  const usageCode = `<script>
  import { Icon } from "@dxd/kumo";
<\/script>

<Icon name="bell" size={20} />`;
  const sizesCode = `<script>
  import { Icon } from '@dxd/kumo';
<\/script>

<Icon name="star" size={16} />
<Icon name="star" size={24} />
<Icon name="star" size={32} />`;
    const variantsCode = `<script>
  import { Icon } from '@dxd/kumo';
<\/script>

<Icon name="check" variant="success" />
<Icon name="info" variant="primary" />
<Icon name="warning" variant="danger" />`;

  const names = Object.keys(ICON_PATHS).sort();
  let query = $state('');
  let copied = $state('');
  let timer;

  const filtered = $derived(
    query.trim()
      ? names.filter((n) => n.toLowerCase().includes(query.trim().toLowerCase()))
      : names
  );

  async function copyName(name) {
    try {
      await copyText(name);
    } catch {
      // Nothing to copy into — leave the grid silent.
    }
    copied = name;
    clearTimeout(timer);
    timer = setTimeout(() => (copied = ''), 1200);
  }
</script>

<h1>Icon</h1>
<p>Phosphor regular icons — {names.length} local icons with no dependency. Click an icon to copy its name.</p>

<ComponentExample code={usageCode} controlled>
  <Icon name="bell" size={20} />
</ComponentExample>

<h2>Installation</h2>

<h3>Barrel</h3>
<Snippet code={barrelCode} lang="svelte" />

<h3>Granular</h3>
<Snippet code={granularCode} lang="svelte" />

<h2>Usage</h2>
<Snippet code={usageCode} lang="svelte" />

<h2>Sizes</h2>
<ComponentExample code={sizesCode} controlled>
  <div style="display:flex;align-items:center;gap:16px;">
    <Icon name="star" size={16} />
    <Icon name="star" size={24} />
    <Icon name="star" size={32} />
  </div>
</ComponentExample>

<h2>Color variants</h2>
<ComponentExample code={variantsCode} controlled>
  <div style="display:flex;align-items:center;gap:16px;">
    <Icon name="check" variant="success" size={24} />
    <Icon name="info" variant="primary" size={24} />
    <Icon name="warning" variant="danger" size={24} />
  </div>
</ComponentExample>

<h2>All Icons ({filtered.length}/{names.length})</h2>
<input
  type="search"
  placeholder="Search icons… (e.g. arrow, caret)"
  aria-label="Search icons"
  bind:value={query}
  style="width:100%;max-width:320px;padding:8px 12px;border:1px solid var(--color-kumo-hairline);border-radius:8px;margin-bottom:16px;background:var(--color-kumo-base);color:var(--text-color-kumo-default);"
/>
<span class="sr-only" aria-live="polite">
  {copied ? `${copied} copied to clipboard` : ''}
</span>
{#if filtered.length === 0}
  <p>No icon named "{query}".</p>
{:else}
  <div class="icon-grid">
    {#each filtered as name (name)}
      <button type="button" class="icon-cell" onclick={() => copyName(name)} title="Click to copy: {name}">
        <Icon {name} size={24} />
        <span class="icon-name">{name}</span>
        {#if copied === name}<span class="icon-copied" aria-hidden="true">Copied!</span>{/if}
      </button>
    {/each}
  </div>
{/if}

<h2>API Reference</h2>
<PropsTable component="Icon" />

<style>
  .icon-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
    gap: 8px;
  }
  .icon-cell {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    padding: 12px 6px;
    border: 1px solid var(--color-kumo-hairline);
    border-radius: 8px;
    background: var(--color-kumo-base);
    color: var(--text-color-kumo-default);
    cursor: pointer;
    position: relative;
  }
  .icon-cell:hover { background: var(--color-kumo-fill); }
  .icon-name { font-size: 11px; font-family: ui-monospace, monospace; word-break: break-all; text-align: center; }
  .icon-copied {
    position: absolute; top: 4px; right: 6px;
    font-size: 10px; font-weight: 600; color: green;
  }
</style>
