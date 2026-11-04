<script>
  import { Collapsible as BitsCollapsible } from 'bits-ui';
  import { cn } from '../../utils/cn.js';

  let {
    children,
    class: klass = '',
    forceMount = false,
    ...rest
  } = $props();

  const PANEL_CLASS =
    'h-[var(--bits-collapsible-content-height)] overflow-hidden transition-[height,opacity] duration-100 ease-out data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0 [&[hidden]:not([hidden="until-found"])]:hidden';
</script>

{#snippet panelChild(iProps)}
  <div
    {...iProps.props}
    data-kumo-component="Collapsible"
    data-kumo-part="default-panel"
    class={cn(PANEL_CLASS, klass)}
    {...rest}
  >
    <div class="my-2 space-y-4 border-l-2 border-kumo-fill py-1 pr-1 pl-4">
      {@render children?.()}
    </div>
  </div>
{/snippet}

<BitsCollapsible.Content {forceMount} child={panelChild} />
