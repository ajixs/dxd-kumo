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
</script>

{#snippet panelChild(iProps)}
  <div
    {...mergeProps(rest, iProps.props, {
      'data-kumo-component': 'Collapsible',
      'data-kumo-part': 'panel',
      'aria-hidden': iProps.open ? undefined : 'true',
      inert: iProps.open ? undefined : true,
      class: klass,
    })}
  >
    {@render children?.()}
  </div>
{/snippet}

<BitsCollapsible.Content forceMount={mounted} child={panelChild} />
