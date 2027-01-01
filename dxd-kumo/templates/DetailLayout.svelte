<script>
  import './page.css';
  import { frameStyle } from './design.mjs';
  let { title, name, context, actions, menu, status, children, aside, density = 'default', class: klass = '' } = $props();
</script>

<div class={`detail ${klass}`}>
  <div class="frame" data-kumo-frame={density} style={frameStyle(density)}>
    <header data-kumo-zone="header" data-kumo-ui="header">
      <div>
        {#if context}<div class="context">{@render context()}</div>{/if}
        <h1 data-kumo-ui="title">{title}</h1>
      </div>
      {#if actions}<div class="actions">{@render actions()}</div>{/if}
    </header>
    <div class="body" data-kumo-layout="split">
      <article data-kumo-zone="detail">
        <div class="heading">
          <h2>{name}</h2>
          {#if menu}<div class="menu">{@render menu()}</div>{/if}
        </div>
        {#if status}<div class="status">{@render status()}</div>{/if}
        <div class="content">{@render children?.()}</div>
      </article>
      {#if aside}<aside data-kumo-zone="history">{@render aside()}</aside>{/if}
    </div>
  </div>
</div>

<style>
  .detail {
    container: detail kumo / inline-size;
    min-width: 0;
    color: var(--text-color-kumo-default);
    font: 0.875rem/1.5 var(--font-sans, system-ui);
    overflow-wrap: anywhere;
  }
  .frame {
    --detail-section: var(--gap);
    --detail-divider: 1rem;
    padding-bottom: 2rem;
  }
  .content { display: grid; gap: var(--detail-section); grid-template-columns: minmax(0, 1fr); }
  header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: var(--detail-divider);
  }
  header > div:first-child { min-width: 0; }
  .context { color: var(--text-color-kumo-subtle); font-size: 0.75rem; margin-bottom: 0.25rem; }
  h1, h2 { margin: 0; font-weight: 600; line-height: 1.35; }
  h1 { font-size: 1.25rem; }
  h2 { font-size: 1.125rem; min-width: 0; padding-block: 0.375rem; }
  .heading { display: flex; align-items: start; justify-content: space-between; gap: 0.5rem; }
  .menu { flex: none; }
  .status, .actions { display: flex; gap: 0.5rem; align-items: center; flex-wrap: wrap; }
  .status { margin-top: 0.5rem; }
  .body { border-top: 1px solid var(--color-kumo-line); padding-top: calc(var(--detail-divider) - 0.375rem); }
  .content { margin-top: var(--detail-section); }
  article, aside { min-width: 0; }
  aside { border-top: 1px solid var(--color-kumo-line); padding-top: var(--detail-divider); }
  @container detail (min-width: 40rem) {
    .frame { --detail-divider: 1.25rem; }
    .actions { justify-content: flex-end; }
    h1 { font-size: 1.5rem; }
  }
  @container detail (min-width: 56rem) {
    aside { border-top: 0; border-inline-start: 1px solid var(--color-kumo-line); padding: 0.375rem 0 0; padding-inline-start: var(--detail-section); }
  }
</style>
