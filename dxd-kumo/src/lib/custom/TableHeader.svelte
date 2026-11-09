<script>
  import { cn } from '../../utils/cn.js';

  /**
   * Table header section — 1:1 port of upstream `TableHeader`.
   * Supports a compact variant and a sticky mode for scrollable containers.
   */
  let {
    /** Header variant: "default" or "compact". @default "default" */
    variant = 'default',
    /** Make the header row stick to the top of the scroll container. */
    sticky = false,
    class: klass = undefined,
    children,
    ...rest
  } = $props();

  const isCompact = $derived(variant === 'compact');
  const className = $derived(
    cn(
      'group/header',
      isCompact &&
        'text-xs text-kumo-strong [&_th]:bg-kumo-elevated [&_th]:py-2',
      sticky && '[&_th]:sticky [&_th]:top-0 [&_th]:z-1',
      klass,
    ),
  );
</script>

<thead
  class={className}
  data-compact={isCompact ? '' : undefined}
  {...rest}
>
  {@render children?.()}
</thead>
