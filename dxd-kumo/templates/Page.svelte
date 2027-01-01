<script>
  import './page.css';
  import RequestState from '../patterns/RequestState.svelte';
  import { frameStyle } from './design.mjs';
  let { title, caption, actions, loading = false, error, onretry, children, density = 'default', class: klass = '' } = $props();
</script>
<div class={`scope ${klass}`}>
  <div class="page" data-kumo-frame={density} style={frameStyle(density)}>
    <header data-kumo-zone="header" data-kumo-ui="header">
      <div>
        {#if caption}<p>{caption}</p>{/if}
        <h1 data-kumo-ui="title">{title}</h1>
      </div>
      {#if !loading && !error}{@render actions?.()}{/if}
    </header>
    <RequestState {loading} {error} {onretry}>{@render children()}</RequestState>
  </div>
</div>

<style>
  .scope { container: page kumo / inline-size; min-width: 0; color: var(--text-color-kumo-default); font: 0.875rem/1.5 var(--font-sans, system-ui); overflow-wrap: anywhere; }
  header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem; margin-bottom: var(--gap); }
  p { margin: 0 0 0.25rem; color: var(--text-color-kumo-subtle); font-size: 0.75rem; }
  h1 { font-size: 1.25rem; line-height: 1.35; font-weight: 600; margin: 0; }
  @container page (min-width: 40rem) { h1 { font-size: 1.5rem; } }
</style>
