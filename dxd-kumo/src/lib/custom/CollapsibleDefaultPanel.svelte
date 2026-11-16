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
      const height =
        contentEl.offsetHeight + parseFloat(style.marginTop) + parseFloat(style.marginBottom);
      // While the panel is hidden it measures 0. Keeping the last real value
      // means the next open still animates from 0 to the right height.
      if (height > 0) panelEl.style.setProperty('--collapsible-panel-height', `${height}px`);
    });
    observer.observe(contentEl);
  });

  /**
   * A closed panel has to be hidden. bits-ui leaves `hidden` undefined when
   * `forceMount` is on, so a `keepMounted` panel stayed visible at full height
   * after collapsing — only `aria-hidden`/`inert` were set. Hide it ourselves,
   * but wait for the exit transition (`data-ending-style`) to finish so the
   * collapse still animates.
   */
  function panelHidden(iProps) {
    if (iProps.open) return undefined;
    const transitioning =
      'data-ending-style' in (iProps.props ?? {}) || 'data-starting-style' in (iProps.props ?? {});
    return transitioning ? undefined : true;
  }
</script>

{#snippet panelChild(iProps)}
  <div
    {...mergeProps(rest, iProps.props)}
    aria-hidden={iProps.open ? undefined : 'true'}
    inert={iProps.open ? undefined : true}
    hidden={panelHidden(iProps)}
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
