<script>
  import { Collapsible as BitsCollapsible } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { mergeProps } from 'svelte-toolbelt';
  import { asRenderArg } from '../../utils/render-arg.js';

  let {
    children,
    class: klass = '',
    /**
     * Svelte-native equivalent of upstream's `render` prop: a snippet that
     * receives the primitive props (role, aria-*, handlers) and is responsible
     * for spreading them onto the caller's custom element.
     */
    render = undefined,
    ...rest
  } = $props();

  const triggerClass = $derived(cn('cursor-pointer', klass));
  // Caller rest props first, Kumo data attrs next: primitive ARIA/handlers/
  // data-state are merged last so they always win.
  const merged = $derived(
    mergeProps(rest, {
      'data-kumo-component': 'Collapsible',
      'data-kumo-part': 'trigger',
    })
  );

  /**
   * Caller handlers (rest) and primitive handlers (iProps.props) are composed,
   * so both run exactly once, while primitive ARIA/data attributes still win.
   */
  function resolveProps(iProps) {
    const props = mergeProps(merged, iProps.props);
    props.class = cn(triggerClass, iProps.props?.class);
    return props;
  }
</script>

{#snippet triggerChild(iProps)}
  {#if render}
    {@render render(asRenderArg(resolveProps(iProps)))}
  {:else}
    <button {...resolveProps(iProps)}>
      {@render children?.()}
    </button>
  {/if}
{/snippet}

<BitsCollapsible.Trigger child={triggerChild} />
