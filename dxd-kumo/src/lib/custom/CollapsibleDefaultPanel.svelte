<script>
  import { Collapsible as BitsCollapsible } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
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

  const PANEL_CLASS =
    'h-[var(--bits-collapsible-content-height)] overflow-hidden will-change-[height,opacity] transition-[height,opacity] duration-200 ease-in-out data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0 [&[hidden]:not([hidden="until-found"])]:hidden';
</script>

{#snippet panelChild(iProps)}
  <div
    {...mergeProps(rest, iProps.props)}
    data-kumo-component="Collapsible"
    data-kumo-part="default-panel"
    class={cn(PANEL_CLASS, klass)}
  >
    <div class="my-2 space-y-4 border-l-2 border-kumo-fill py-1 pr-1 pl-4">
      {@render children?.()}
    </div>
  </div>
{/snippet}

<BitsCollapsible.Content forceMount={mounted} child={panelChild} />
