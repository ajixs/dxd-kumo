<script>
  import { Collapsible as BitsCollapsible } from 'bits-ui';
  import { mergeProps } from 'svelte-toolbelt';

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
    {...mergeProps(rest, iProps.props, {
      'data-kumo-component': 'Collapsible',
      'data-kumo-part': 'panel',
      'aria-hidden': iProps.open ? undefined : 'true',
      inert: iProps.open ? undefined : true,
      hidden: panelHidden(iProps),
      class: klass,
    })}
  >
    {@render children?.()}
  </div>
{/snippet}

<BitsCollapsible.Content forceMount={mounted} child={panelChild} />
