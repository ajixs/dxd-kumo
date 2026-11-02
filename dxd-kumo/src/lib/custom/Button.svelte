<script>
  import { cn } from '../../utils/cn.js';
  import Loader from './Loader.svelte';
  import Tooltip from './Tooltip.svelte';
  import {
    buttonVariants,
    getTextClasses,
    getEmphasisStyle,
    KUMO_BUTTON_DEFAULT_VARIANTS
  } from './button-variants.js';

  let {
    children,
    icon = null,
    class: className = '',
    disabled = false,
    loading = false,
    shape = KUMO_BUTTON_DEFAULT_VARIANTS.shape,
    size = KUMO_BUTTON_DEFAULT_VARIANTS.size,
    variant = KUMO_BUTTON_DEFAULT_VARIANTS.variant,
    title = undefined,
    type = 'button',
    onclick = undefined,
    style = undefined,
    ...rest
  } = $props();

  const isEmphasis = $derived(variant === 'primary' || variant === 'destructive');
  const emphasisStyle = $derived(getEmphasisStyle(variant));
  const mergedStyle = $derived(emphasisStyle ? { ...emphasisStyle, ...style } : style);
  const isDisabled = $derived(loading || disabled);
  const hasIcon = $derived(icon != null || loading);
  const textClasses = $derived(getTextClasses(shape, size, hasIcon, children != null));
  const loaderSize = $derived(size === 'lg' ? 16 : 14);

  const buttonClass = $derived(
    cn(
      buttonVariants({ variant, size, shape }),
      textClasses,
      disabled && 'cursor-not-allowed opacity-50',
      className
    )
  );
</script>

{#snippet buttonEl()}
  <button
    data-kumo-component="Button"
    class={buttonClass}
    disabled={isDisabled}
    style={mergedStyle}
    {type}
    {onclick}
    {...rest}
  >
    {#if isEmphasis}
      <span
        aria-hidden="true"
        class="absolute inset-0 rounded-[inherit] bg-linear-to-b from-(--kumo-button-emphasis-gradient-start) to-(--kumo-button-emphasis-gradient-end) shadow-[inset_0_1px_0_0_var(--kumo-button-emphasis-bg)] group-hover:from-(--kumo-button-emphasis-bg)"
      ></span>
      <span class="relative flex items-center gap-1.5">
        {#if loading}
          <Loader size={loaderSize} />
        {:else if typeof icon === 'string'}
          {@html icon}
        {:else if icon}
          {@render icon?.()}
        {/if}
        {#if children}
          <span class="contents">{@render children?.()}</span>
        {/if}
      </span>
    {:else}
      {#if loading}
        <Loader size={loaderSize} />
      {:else if typeof icon === 'string'}
        {@html icon}
      {:else if icon}
        {@render icon?.()}
      {/if}
      {#if children}
        <span class="contents">{@render children?.()}</span>
      {/if}
    {/if}
  </button>
{/snippet}

{#if typeof title === 'string' && title}
  <Tooltip content={title} disabled={false}>
    {@render buttonEl()}
  </Tooltip>
{:else}
  {@render buttonEl()}
{/if}
