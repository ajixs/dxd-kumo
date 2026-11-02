<script>
  import { NAV } from './nav-data.js';
  let { current = 'loader', onNavigate } = $props();
</script>

<nav class="sidenav">
  <div class="brand">
    <span class="brand-mark">⬢</span>
    <span class="brand-name">Kumo Svelte</span>
  </div>
  {#each NAV as group}
    <div class="nav-group">
      <p class="nav-title">{group.title}</p>
      <ul>
        {#each group.items as item}
          <li>
            <button
              type="button"
              class="nav-link"
              class:active={current === item.slug}
              onclick={() => onNavigate?.(item.slug)}
            >
              {item.label}
            </button>
          </li>
        {/each}
      </ul>
    </div>
  {/each}
</nav>

<style>
  .sidenav {
    width: 240px;
    flex-shrink: 0;
    border-right: 1px solid var(--color-kumo-hairline);
    padding: 16px 12px;
    height: 100vh;
    position: sticky;
    top: 0;
    overflow-y: auto;
    background: var(--color-kumo-base);
  }
  .brand { display: flex; align-items: center; gap: 8px; padding: 4px 8px 16px; font-weight: 600; }
  .brand-mark { color: var(--text-color-kumo-brand); font-size: 20px; }
  .nav-group { margin-bottom: 16px; }
  .nav-title { font-size: var(--text-xs); color: var(--text-color-kumo-subtle); text-transform: uppercase; letter-spacing: 0.04em; padding: 0 8px; margin: 0 0 4px; }
  ul { list-style: none; margin: 0; padding: 0; }
  .nav-link {
    display: block; width: 100%; text-align: left;
    background: none; border: none; cursor: pointer;
    padding: 6px 8px; border-radius: 6px;
    font-size: var(--text-base); color: var(--text-color-kumo-default);
  }
  .nav-link:hover { background: var(--color-kumo-fill); }
  .nav-link.active { background: var(--color-kumo-fill); font-weight: 600; }
</style>
