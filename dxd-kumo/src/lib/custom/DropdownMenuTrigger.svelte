<script>
  import { DropdownMenu as BitsMenu } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { mergeProps } from 'svelte-toolbelt';
  import { asRenderArg } from '../../utils/render-arg.js';

  let { children, render = undefined, class: klass = '', ...rest } = $props();

  function resolveProps(iProps) {
    const props = mergeProps({
      'data-kumo-component': 'DropdownMenu',
      'data-kumo-part': 'trigger',
      class: klass,
    }, iProps.props);
    props.class = cn(klass, iProps.props?.class);
    return props;
  }
</script>

{#snippet triggerChild(iProps)}
  {#if render}
    {@render render(asRenderArg(resolveProps(iProps)))}
  {:else}
    <button {...resolveProps(iProps)}>{@render children?.()}</button>
  {/if}
{/snippet}

<BitsMenu.Trigger {...rest} child={triggerChild} />
