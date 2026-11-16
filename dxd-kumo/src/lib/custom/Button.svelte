<script>
  import { cn } from '../../utils/cn.js';
  import { isComponent, unwrapLazyElement } from '../../utils/unwrap-lazy-element.js';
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
  // Parity with the original getTitleLabel: string/number become the tooltip + icon-only aria-label fallback.
  const titleLabel = $derived(typeof title === 'string' ? title : typeof title === 'number' ? String(title) : undefined);
  const effAriaLabel = $derived(
    rest['aria-label'] ??
    (children == null && !rest['aria-labelledby'] ? titleLabel : undefined)
  );
  const emphasisStyle = $derived(getEmphasisStyle(variant));
  // Serialize to a CSS string: the runtime passes the style object as a plain
  // attribute (String(obj) = "[object Object]"), so the vars don't get applied
  // and the button turns transparent.
  const toStyleObject = (s) => {
    if (s == null || typeof s === 'object') return s;
    return Object.fromEntries(
      String(s)
        .split(';')
        .map((d) => d.split(':').map((p) => p.trim()))
        .filter(([k, v]) => k && v != null)
        .map(([k, ...rest]) => [k, rest.join(':')])
    );
  };
  const toStyleString = (s) => {
    if (s == null) return undefined;
    if (typeof s === 'string') return s;
    return Object.entries(s)
      .filter(([, v]) => v != null && v !== '')
      .map(([k, v]) => `${k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}: ${v}`)
      .join('; ');
  };
  const mergedStyle = $derived(
    toStyleString(emphasisStyle ? { ...emphasisStyle, ...toStyleObject(style) } : style)
  );
  const isDisabled = $derived(loading || disabled);
  const hasIcon = $derived(icon != null || loading);
  const textClasses = $derived(getTextClasses(shape, size, hasIcon, children != null && children !== ""));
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

{#snippet buttonEl({ props } = {})}
  <button
    {...props}
    data-kumo-component="Button"
    class={cn(buttonClass, props?.class)}
    disabled={isDisabled}
    style={mergedStyle}
    aria-label={effAriaLabel}
    {type}
    {onclick}
    {...rest}
  >
    {#if isEmphasis}
      <span
        aria-hidden="true"
        class="absolute inset-0 rounded-[inherit] bg-linear-to-b from-(--kumo-button-emphasis-gradient-start) to-(--kumo-button-emphasis-gradient-end) shadow-[inset_0_1px_0_0_var(--kumo-button-emphasis-bg)] group-hover:from-(--kumo-button-emphasis-bg)"
        style="background-color: var(--kumo-button-emphasis-bg); background-image: linear-gradient(to bottom, var(--kumo-button-emphasis-gradient-start), var(--kumo-button-emphasis-gradient-end))"
      ></span>
      <span class="relative flex items-center gap-1.5">
        {#if loading}
          <Loader size={loaderSize} />
        {:else if typeof icon === 'string'}
          <!-- eslint-disable-next-line svelte/no-at-html-tags -->
          {@html icon}
        {:else if isComponent(unwrapLazyElement(icon))}
          {@const IconComponent = icon}
          <IconComponent />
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
        <!-- eslint-disable-next-line svelte/no-at-html-tags -->
        {@html icon}
      {:else if isComponent(unwrapLazyElement(icon))}
        {@const IconComponent = icon}
        <IconComponent />
      {:else if icon}
        {@render icon?.()}
      {/if}
      {#if children}
        <span class="contents">{@render children?.()}</span>
      {/if}
    {/if}
  </button>
{/snippet}

{#snippet disabledTitleTrigger({ props } = {})}
  <span {...props} class={cn('inline-flex', props?.class)}>
    {@render buttonEl()}
  </span>
{/snippet}

{#if titleLabel}
  {#if isDisabled}
    <!-- Upstream: `title && (disabled || loading)` renders the tooltip trigger as
         a span wrapper. A disabled <button> does not dispatch pointer events in
         every browser, so hovering it could never open the tooltip. The span
         takes the hover instead while the button keeps its own semantics. -->
    <Tooltip content={titleLabel} child={disabledTitleTrigger} />
  {:else}
    <Tooltip content={titleLabel} disabled={false} child={buttonEl} />
  {/if}
{:else}
  {@render buttonEl()}
{/if}
