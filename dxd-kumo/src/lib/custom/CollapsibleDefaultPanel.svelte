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
</script>

{#snippet panelChild(iProps)}
  <div
    {...mergeProps(rest, iProps.props)}
    aria-hidden={iProps.open ? undefined : 'true'}
    inert={iProps.open ? undefined : true}
    data-kumo-component="Collapsible"
    data-kumo-part="default-panel"
    class={cn(COLLAPSIBLE_PANEL_TRANSITION_CLASS, klass)}
  >
    <div class="min-h-0 overflow-hidden my-2 space-y-4 border-l-2 border-kumo-fill py-1 pr-1 pl-4">
      {@render children?.()}
    </div>
  </div>
{/snippet}

<BitsCollapsible.Content forceMount={mounted} child={panelChild} />
