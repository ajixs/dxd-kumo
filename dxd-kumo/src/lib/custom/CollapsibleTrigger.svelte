<script>
  import { Collapsible as BitsCollapsible } from 'bits-ui';
  import { cn } from '../../utils/cn.js';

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
  // Caller rest props first: primitive ARIA/handlers/data-state always win.
  const merged = $derived({
    ...rest,
    'data-kumo-component': 'Collapsible',
    'data-kumo-part': 'trigger',
    class: triggerClass,
  });
</script>

{#snippet triggerChild(iProps)}
  {#if render}
    {@render render({ ...merged, ...iProps.props, class: cn(triggerClass, iProps.props.class) })}
  {:else}
    <button {...merged} {...iProps.props}>
      {@render children?.()}
    </button>
  {/if}
{/snippet}

<BitsCollapsible.Trigger child={triggerChild} />
