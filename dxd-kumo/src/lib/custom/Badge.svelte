<script>
  import { cn } from '../../utils/cn.js';
  import { isComponent, unwrapLazyElement } from '../../utils/unwrap-lazy-element.js';

  let {
    variant = 'primary',
    appearance = 'filled',
    icon,
    class: klass = '',
    className = '',
    children,
    ...rest
  } = $props();

  const variants = {
    primary: 'bg-kumo-badge-inverted text-kumo-badge-inverted',
    secondary: 'bg-kumo-fill text-kumo-badge-neutral-subtle',
    error: 'bg-kumo-danger-tint text-kumo-danger',
    warning: 'bg-kumo-warning-tint text-kumo-warning',
    success: 'bg-kumo-success-tint text-kumo-success',
    destructive: 'bg-kumo-badge-red text-white',
    info: 'bg-kumo-info-tint text-kumo-info',
    beta: 'border border-dashed border-kumo-brand bg-transparent text-kumo-link',
    outline: 'border border-kumo-fill bg-kumo-base text-kumo-default',
    red: 'bg-kumo-badge-red text-white',
    green: 'bg-kumo-badge-green text-white',
    neutral: 'bg-kumo-badge-neutral text-white',
    orange: 'bg-kumo-badge-orange text-black',
    purple: 'bg-kumo-badge-purple text-white',
    teal: 'bg-kumo-badge-teal text-white',
    'teal-subtle': 'bg-kumo-badge-teal-subtle text-kumo-badge-teal-subtle',
    blue: 'bg-kumo-badge-blue text-white'
  };

  const dots = {
    success: 'bg-kumo-success',
    warning: 'bg-kumo-badge-orange',
    error: 'bg-kumo-badge-red',
    neutral: 'bg-kumo-badge-neutral'
  };

  const dotColor = $derived(appearance === 'dot' ? dots[variant] : undefined);
  const badgeClass = $derived(
    cn(
      'inline-flex w-fit flex-none shrink-0 items-center justify-self-start gap-1 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap [a:hover_&]:ring [a:hover_&]:ring-current',
      appearance === 'dot'
        ? 'gap-1.5 bg-transparent text-kumo-default ring ring-kumo-hairline'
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
