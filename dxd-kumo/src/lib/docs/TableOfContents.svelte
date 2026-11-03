<script>
  let { headings = [] } = $props();
  let active = $state('');

  $effect(() => {
    active = headings[0] ?? '';
  });
</script>

<aside class="not-prose toc">
  <h2 class="toc-title">On this page</h2>
  <ul class="toc-list">
    {#each headings as h (h)}
      <li class:active={h === active}>
        <a href={`#${h}`} class="toc-link">{h}</a>
      </li>
    {/each}
  </ul>
</aside>

<style>
  .toc { position: sticky; top: 60px; }
  .toc-title { font-size: 13px; font-weight: 600; color: var(--text-color-kumo-strong); margin: 0 0 8px; }
  .toc-list { list-style: none; padding: 0; margin: 0; font-size: 13px; }
  .toc-list li { margin: 0; }
  .toc-link { display: block; padding: 4px 0 4px 12px; color: var(--text-color-kumo-subtle); text-decoration: none; border-left: 2px solid transparent; }
  .toc-link:hover { color: var(--text-color-kumo-default); border-left-color: var(--color-kumo-hairline); }
  .toc-list li.active .toc-link { color: var(--text-color-kumo-default); border-left-color: var(--color-kumo-brand); font-weight: 500; }
</style>
