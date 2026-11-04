<script>
  import { getContext, setContext } from 'svelte';
  import { cn } from '../../utils/cn.js';

  let {
    variant = undefined,
    gap = undefined,
    mobileDivider = undefined,
    item = false,
    class: klass = '',
    className = '',
    children,
    ...rest
  } = $props();

  const columns = {
    '2up': 'grid-cols-1 md:grid-cols-2',
    'side-by-side': 'grid-cols-2',
    '2-1': 'grid-cols-1 md:grid-cols-[2fr_1fr]',
    '1-2': 'grid-cols-1 md:grid-cols-[1fr_2fr]',
    '1-3up': 'grid-cols-1 lg:grid-cols-3',
    '3up': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    '4up': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
    '6up': 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6',
    '1-2-4up': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };
  const gaps = {
    none: 'gap-0',
    sm: 'gap-3',
    base: 'gap-2 md:gap-6 lg:gap-8',
    lg: 'gap-8',
  };

  const parent = getContext('grid-context');
  const effectiveVariant = $derived(variant ?? parent?.variant ?? '2up');
  const effectiveGap = $derived(gap ?? parent?.gap ?? 'base');
  const effectiveMobileDivider = $derived(
    mobileDivider ?? parent?.mobileDivider ?? false
  );

  setContext('grid-context', {
    get variant() { return effectiveVariant; },
    get gap() { return effectiveGap; },
    get mobileDivider() { return effectiveMobileDivider; },
  });

  const gridClass = $derived(
    item
      ? cn(
          effectiveMobileDivider &&
            effectiveVariant === '4up' &&
            'border-b border-kumo-hairline pb-8 md:border-b-0 md:pb-0',
          klass,
          className,
        )
      : cn(
          'grid',
          columns[effectiveVariant] ?? columns['2up'],
          gaps[effectiveGap] ?? gaps.base,
          klass,
          className,
        ),
  );
</script>

<div
  class={gridClass}
  data-mobile-divider={!item && effectiveMobileDivider || undefined}
  {...rest}
>
  {@render children?.()}
</div>
