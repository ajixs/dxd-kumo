<script>
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import Button from './Button.svelte';
  import LinkButton from './LinkButton.svelte';
  import {
    BANNER_ACTION_ACCENTS,
    BANNER_ACTION_CONTEXT_KEY,
    bannerActionAccentVars,
  } from './banner-variants.js';

  /**
   * A banner CTA built on Kumo's `Button`, or `LinkButton` when `href` is set.
   * It inherits their sizing, interaction, and accessibility behavior while
   * supplying banner-specific accent styles from the parent `Banner` variant.
   */
  let {
    children,
    icon = undefined,
    variant = 'primary',
    class: className = '',
    style = undefined,
    href = undefined,
    ...rest
  } = $props();

  const banner =
    getContext(BANNER_ACTION_CONTEXT_KEY) ?? { variant: 'default', size: 'sm' };
  const styles = $derived(BANNER_ACTION_ACCENTS[banner.variant]);
  const buttonVariant = $derived(variant === 'secondary' ? 'outline' : variant);
  const sharedClass = $derived(
    cn(variant !== 'primary' && styles[variant], className)
  );
  const sharedStyle = $derived(
    variant === 'primary'
      ? { ...bannerActionAccentVars(styles.accent), ...(style ?? {}) }
      : style
  );
</script>

{#if href !== undefined}
  <LinkButton
    {href}
    variant={buttonVariant}
    size={banner.size}
    class={sharedClass}
    style={sharedStyle}
    {icon}
    {...rest}
  >
    {#if children}{@render children()}{/if}
  </LinkButton>
{:else}
  <Button
    variant={buttonVariant}
    size={banner.size}
    class={sharedClass}
    style={sharedStyle}
    {icon}
    {...rest}
  >
    {#if children}{@render children()}{/if}
  </Button>
{/if}
