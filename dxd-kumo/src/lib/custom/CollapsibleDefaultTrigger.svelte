<script>
  import { Collapsible as BitsCollapsible } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import Icon from './Icon.svelte';

  let {
    children,
    class: klass = '',
    ...rest
  } = $props();

  // Caller rest props first: primitive ARIA/handlers/data-state always win.
  const merged = $derived({
    ...rest,
    'data-kumo-component': 'Collapsible',
    'data-kumo-part': 'default-trigger',
    class: cn(
      'm-0 border-none bg-transparent p-0 shadow-none flex cursor-pointer items-center gap-1 text-base font-medium text-kumo-default select-none',
      klass
    ),
  });
</script>

{#snippet triggerChild(iProps)}
  <button {...merged} {...iProps.props}>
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
