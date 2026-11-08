<script>
  import { cn } from '../../utils/cn.js';
  import { KUMO_SWITCH_DEFAULT_VARIANTS } from './switch-variants.js';

  let {
    checked,
    props,
    variant = KUMO_SWITCH_DEFAULT_VARIANTS.variant,
    size = KUMO_SWITCH_DEFAULT_VARIANTS.size,
    class: className,
    transitioning = false,
  } = $props();

  const isNeutral = $derived(variant === 'neutral');

  const sizeStyles = {
    sm: { track: 'h-4 w-8', thumb: 'w-4', slide: 'left-4' },
    base: { track: 'h-4.5 w-9', thumb: 'w-4.5', slide: 'left-4.5' },
    lg: { track: 'h-5 w-10', thumb: 'w-5', slide: 'left-5' },
  };

  const s = $derived(sizeStyles[size]);
  const squash =
    'rounded-[5px] supports-[corner-shape:squircle]:rounded-[10px] [corner-shape:squircle]';

  const trackColors = $derived(
    isNeutral
      ? checked
        ? 'bg-neutral-500 dark:bg-kumo-base ring-neutral-600 dark:ring-neutral-700'
        : 'bg-neutral-150 dark:bg-kumo-base ring-kumo-hairline'
      : checked
        ? 'bg-blue-500 dark:bg-blue-600 ring-blue-600 dark:ring-blue-500'
        : 'bg-neutral-200 dark:bg-neutral-700 ring-neutral-300 dark:ring-neutral-600',
  );

  const thumbColors = $derived(
    isNeutral
      ? checked
        ? 'bg-kumo-base dark:bg-neutral-400'
        : 'bg-kumo-base dark:bg-neutral-850'
      : checked
        ? 'bg-kumo-base dark:bg-blue-300'
        : 'bg-kumo-base dark:bg-neutral-850',
  );

  const trackClass = $derived(
    cn(
      'relative inline-flex cursor-pointer items-center border-none p-0 ring',
      'focus:outline-hidden focus-visible:ring-2 focus-visible:ring-kumo-brand',
      'transition-colors duration-150 ease-out motion-reduce:transition-none',
      'disabled:cursor-not-allowed disabled:opacity-50',
      s.track,
      squash,
      trackColors,
      className,
    ),
  );

  const thumbClass = $derived(
    cn(
      'absolute top-0 bottom-0 shadow-[0_0_1px_0.5px_var(--color-kumo-shadow-edge),0_1px_2px_var(--color-kumo-shadow-drop)]',
      s.thumb,
      squash,
      thumbColors,
      'transition-all duration-150 ease-out motion-reduce:transition-none',
      checked ? s.slide : 'left-0',
    ),
  );
</script>

<button {...props} class={trackClass} aria-busy={transitioning || undefined}>
  <div class={thumbClass}></div>
</button>
