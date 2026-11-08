<script>
  import { Collapsible as BitsCollapsible } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { mergeProps } from 'svelte-toolbelt';
  import { COLLAPSIBLE_PANEL_TRANSITION_CLASS } from './collapsible-variants.js';

  let {
    children,
    class: klass = '',
    keepMounted = false,
    // Local compatibility alias for bits-ui's underlying `forceMount` prop.
    // `keepMounted` is the canonical Kumo-parity name.
    forceMount = false,
    ...rest
  } = $props();

  const mounted = $derived(keepMounted || forceMount);

  // The transition class animates `height`, so the panel must expose its
  // natural content height as the `--collapsible-panel-height` custom
  // property. A ResizeObserver keeps it in sync with content changes.
  let panelEl = $state(null);
  let contentEl = $state(null);
  let observer;

  $effect(() => {
    if (!panelEl || !contentEl || typeof ResizeObserver === 'undefined') return;
    observer?.disconnect();
    observer = new ResizeObserver(() => {
      const style = getComputedStyle(contentEl);
      panelEl.style.setProperty(
        '--collapsible-panel-height',
        `${contentEl.offsetHeight + parseFloat(style.marginTop) + parseFloat(style.marginBottom)}px`,
      );
    });
    observer.observe(contentEl);
  });
</script>

{#snippet panelChild(iProps)}
  <div
    {...mergeProps(rest, iProps.props)}
    aria-hidden={iProps.open ? undefined : 'true'}
    inert={iProps.open ? undefined : true}
    data-kumo-component="Collapsible"
    data-kumo-part="default-panel"
    bind:this={panelEl}
    class={cn(COLLAPSIBLE_PANEL_TRANSITION_CLASS, klass)}
  >
    <div class="my-2 space-y-4 border-l-2 border-kumo-fill py-1 pr-1 pl-4" bind:this={contentEl}>
      {@render children?.()}
    </div>
  </div>
{/snippet}

<BitsCollapsible.Content forceMount={mounted} child={panelChild} />
