<script>
  import { cn } from '../../utils/cn.js';
  import { tooltipVariants, KUMO_TOOLTIP_DEFAULT_VARIANTS } from './tooltip-variants.js';

  let {
    content,
    children,
    render = null,
    class: klass = '',
    side = KUMO_TOOLTIP_DEFAULT_VARIANTS.side,
    align = 'center',
    delay = 600,
    disabled = false
  } = $props();

  let open = $state(false);
  let timer = null;

  function show() {
    clearTimeout(timer);
    timer = setTimeout(() => (open = true), delay);
  }
  function hide() {
    clearTimeout(timer);
    open = false;
  }

  const sideClass = $derived(
    { top: 'bottom-full mb-2 left-1/2 -translate-x-1/2', bottom: 'top-full mt-2 left-1/2 -translate-x-1/2', left: 'right-full mr-2 top-1/2 -translate-y-1/2', right: 'left-full ml-2 top-1/2 -translate-y-1/2' }[side] ?? ''
  );
</script>

{#if disabled}
  {@render children?.()}
{:else}
  <span class="relative inline-block" onmouseenter={show} onmouseleave={hide} onfocusin={show} onfocusout={hide}>
    {#if render}{@render render()}{/if}{@render children?.()}
    {#if open}
      <span role="tooltip" class={cn(tooltipVariants({ side }), 'absolute z-50 whitespace-nowrap', sideClass, klass, className)}>
        {content}
      </span>
    {/if}
  </span>
{/if}
