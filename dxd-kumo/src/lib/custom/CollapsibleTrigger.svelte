<script>
  import { Collapsible as BitsCollapsible } from 'bits-ui';
  import { cn } from '../../utils/cn.js';

  let {
    children,
    class: klass = '',
    ...rest
  } = $props();
</script>

{#snippet triggerChild(iProps)}
  <button
    {...iProps.props}
    data-kumo-component="Collapsible"
    data-kumo-part="trigger"
    class={cn('cursor-pointer', klass)}
    {...rest}
  >
    {@render children?.()}
  </button>
{/snippet}

<BitsCollapsible.Trigger child={triggerChild} />
