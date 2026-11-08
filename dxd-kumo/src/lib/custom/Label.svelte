<script>
  import { getContext } from "svelte";
  import { cn } from '../../utils/cn.js';
  import Tooltip from './Tooltip.svelte';
  import Button from './Button.svelte';
  import Icon from './Icon.svelte';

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
  const effOptional = $derived(optionalLabel ?? locale.label?.optional ?? '(optional)');
  const effTooltipAria = $derived(tooltipAriaLabel ?? locale.label?.tooltip ?? 'More information');

  const labelVariants = () => cn('m-0 text-base font-medium text-kumo-default select-none');
  const labelContentVariants = () => cn('inline-flex items-center gap-1');
</script>

{#snippet infoButton({ props } = {})}
  <Button {...props} variant="ghost" size="xs" shape="square" aria-label={effTooltipAria}>
    <Icon name="info" size={16} />
  </Button>
{/snippet}

{#if asContent}
  {#if onclick || onkeydown || tabindex !== undefined}
    <button type="button" class={cn(labelContentVariants(), klass, className)} {onclick} {onkeydown} {tabindex} {role}>
      {@render children?.()}
      {#if showOptional}
        <span class="font-normal text-kumo-subtle">{effOptional}</span>
      {/if}
      {#if tooltip}
        <Tooltip content={tooltip} child={infoButton} />
      {/if}
    </button>
  {:else}
    <span class={cn(labelContentVariants(), klass, className)} {role}>
      {@render children?.()}
      {#if showOptional}
        <span class="font-normal text-kumo-subtle">{effOptional}</span>
      {/if}
      {#if tooltip}
        <Tooltip content={tooltip} child={infoButton} />
      {/if}
    </span>
  {/if}
{:else}
  <label for={htmlFor} class={cn(labelVariants(), labelContentVariants(), klass, className)}>
    {@render children?.()}
    {#if showOptional}
      <span class="font-normal text-kumo-subtle">{effOptional}</span>
    {/if}
    {#if tooltip}
      <Tooltip content={tooltip} child={infoButton} />
    {/if}
  </label>
{/if}
