<script>
  import { cn } from '../../utils/cn.js';
  import Button from './Button.svelte';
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
    external = false,
    href = undefined,
    shape = 'base',
    size = KUMO_BUTTON_DEFAULT_VARIANTS.size,
    variant = 'ghost',
    title = undefined,
    style = undefined,
    ...rest
  } = $props();

  const emphasisStyle = $derived(getEmphasisStyle(variant));
  const toStyleString = (s) => {
    if (s == null) return undefined;
    if (typeof s === 'string') return s;
    return Object.entries(s)
      .filter(([, v]) => v != null && v !== '')
      .map(([k, v]) => `${k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}: ${v}`)
      .join('; ');
  };
  const mergedStyle = $derived(
    toStyleString(emphasisStyle ? { ...emphasisStyle, ...(typeof style === 'object' ? style : {}) } : style)
  );
  const hasIcon = $derived(icon != null);
  const textClasses = $derived(getTextClasses(shape, size, hasIcon, children != null && children !== ""));
  const linkClass = $derived(
    cn(
      buttonVariants({ variant, size, shape }),
      textClasses,
      'flex items-center no-underline! select-text',
      className
    )
  );
  const externalProps = $derived(external ? { target: '_blank', rel: 'noopener noreferrer' } : {});
</script>

{#snippet iconNode()}
  {#if typeof icon === 'string'}
    <!-- eslint-disable-next-line svelte/no-at-html-tags -->
    {@html icon}
  {:else if icon}
    {@render icon?.()}
  {/if}
{/snippet}

{#snippet linkContent()}
  {#if variant === 'primary' || variant === 'destructive'}
    <span
      aria-hidden="true"
      class="absolute inset-0 rounded-[inherit]"
      style="background-color: var(--kumo-button-emphasis-bg); background-image: linear-gradient(to bottom, var(--kumo-button-emphasis-gradient-start), var(--kumo-button-emphasis-gradient-end))"
    ></span>
    <span class="relative flex items-center gap-1.5">
      {@render iconNode()}
      {#if children}<span class="contents">{@render children?.()}</span>{/if}
    </span>
  {:else}
    {@render iconNode()}
    {#if children}<span class="contents">{@render children?.()}</span>{/if}
  {/if}
{/snippet}

<!-- The anchor itself must be the tooltip trigger: wrapping it in Tooltip's
     default `<button>` trigger nests an anchor inside a button, which is
     invalid HTML and makes the link unclickable (no navigation). Same
     `child={...}` pattern as Button.svelte. -->
{#snippet anchorEl({ props } = {})}
  <a
    {...props}
    data-kumo-component="LinkButton"
    class={cn(linkClass, props?.class)}
    {href}
    style={mergedStyle}
    {...externalProps}
    {...rest}
  >
    {@render linkContent()}
  </a>
{/snippet}

{#snippet disabledEl()}
  {@const safeRest = Object.fromEntries(
    Object.entries(rest).filter(([k]) => !k.startsWith('on') && !k.startsWith('href') && k !== 'target' && k !== 'rel')
  )}
  <Button
    {shape}
    {size}
    {variant}
    {title}
    class={cn('select-text', className)}
    data-kumo-component="LinkButton"
    disabled
    {...safeRest}
  >
    {@render iconNode()}{#if children}{@render children?.()}{/if}
  </Button>
{/snippet}

{#if disabled}
  {@render disabledEl()}
{:else if typeof title === 'string' && title}
  <Tooltip content={title} child={anchorEl} />
{:else}
  {@render anchorEl()}
{/if}
