<script>
  import { getContext } from "svelte";
  import { cn } from '../../utils/cn.js';
  import Tooltip from './Tooltip.svelte';
  import Button from './Button.svelte';

  let {
    children,
    showOptional = false,
    optionalLabel = undefined,
    tooltip,
    tooltipAriaLabel = undefined,
    class: klass = '',
    className = '',
    htmlFor,
    asContent = false,
    onclick = undefined,
    onkeydown = undefined,
    tabindex = undefined,
    role = undefined,
  } = $props();

  // Locale via context (KumoLocaleProvider), fallback EN.
  const locale = getContext("kumo-locale") ?? {};
  const effOptional = $derived(optionalLabel ?? locale.optional ?? '(optional)');
  const effTooltipAria = $derived(tooltipAriaLabel ?? locale.infoTooltip ?? 'More information');

  const labelVariants = () => cn('m-0 text-base font-medium text-kumo-default');
  const labelContentVariants = () => cn('inline-flex items-center gap-1');
  const infoPath = "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z";
</script>

{#snippet infoButton()}
  <Button variant="ghost" size="xs" shape="square" aria-label={effTooltipAria}>
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true"><path d={infoPath}></path></svg>
  </Button>
{/snippet}

{#if asContent}
  <span class={cn(labelContentVariants(), klass, className)} {onclick} {onkeydown} {tabindex} {role}>
    {@render children?.()}
    {#if showOptional}
      <span class="font-normal text-kumo-subtle">{effOptional}</span>
    {/if}
    {#if tooltip}
      <Tooltip content={tooltip}>{@render infoButton()}</Tooltip>
    {/if}
  </span>
{:else}
  <label for={htmlFor} class={cn(labelVariants(), labelContentVariants(), klass, className)}>
    {@render children?.()}
    {#if showOptional}
      <span class="font-normal text-kumo-subtle">{effOptional}</span>
    {/if}
    {#if tooltip}
      <Tooltip content={tooltip}>{@render infoButton()}</Tooltip>
    {/if}
  </label>
{/if}
