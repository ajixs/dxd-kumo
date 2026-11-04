<script>
  import { Collapsible as BitsCollapsible } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { mergeProps } from '../../utils/merge-props.js';
  import Icon from './Icon.svelte';

  let {
    children,
    class: klass = '',
    ...rest
  } = $props();

  const triggerClass = $derived(cn(
    'm-0 border-none bg-transparent p-0 shadow-none flex cursor-pointer items-center gap-1 text-base font-medium text-kumo-default select-none',
    klass
  ));

  // Caller rest props first, Kumo data attrs next: primitive ARIA/handlers/
  // data-state are merged last so they always win.
  const merged = $derived(
    mergeProps(rest, {
      'data-kumo-component': 'Collapsible',
      'data-kumo-part': 'default-trigger',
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
  <button {...resolveProps(iProps)}>
    <span>{@render children?.()}</span>
    <span class="inline-grid w-4 shrink-0 place-items-center">
      <Icon
        name="caret-down"
        size={12}
        weight="bold"
        class="block size-3 origin-center transition-transform duration-100 ease-out [[data-state=open]_&]:rotate-180"
      />
    </span>
  </button>
{/snippet}

<BitsCollapsible.Trigger child={triggerChild} />
