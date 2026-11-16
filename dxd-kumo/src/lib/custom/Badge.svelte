<script>
  import { cn } from '../../utils/cn.js';
  import { isComponent, unwrapLazyElement } from '../../utils/unwrap-lazy-element.js';
  import {
    KUMO_BADGE_BASE_STYLES,
    KUMO_BADGE_VARIANTS,
    KUMO_BADGE_DOT_COLORS,
  } from './badge-variants.js';

  let {
    variant = 'primary',
    appearance = 'filled',
    icon,
    class: klass = '',
    className = '',
    children,
    ...rest
  } = $props();

  const variants = Object.fromEntries(
    Object.entries(KUMO_BADGE_VARIANTS.variant).map(([k, v]) => [k, v.classes])
  );
  const dots = KUMO_BADGE_DOT_COLORS;

  const dotColor = $derived(appearance === 'dot' ? dots[variant] : undefined);
  const badgeClass = $derived(
    cn(
      KUMO_BADGE_BASE_STYLES,
      appearance === 'dot'
        ? KUMO_BADGE_VARIANTS.appearance.dot.classes
        : (variants[variant] ?? variants.primary),
      icon && appearance !== 'dot' && 'pl-1.5',
      klass,
      className
    )
  );
</script>

<span data-kumo-component="Badge" class={badgeClass} {...rest}>
  {#if dotColor}
    <span aria-hidden="true" class={cn('size-1.75 shrink-0 rounded-full', dotColor)}></span>
  {:else if icon && appearance !== 'dot'}
    <span class="flex h-lh w-3 shrink-0 items-center justify-center [&>svg]:size-3">
      {#if isComponent(unwrapLazyElement(icon))}
        {@const IconComponent = icon}
        <IconComponent />
      {:else}
        {@render icon()}
      {/if}
    </span>
  {/if}
  {@render children?.()}
</span>
