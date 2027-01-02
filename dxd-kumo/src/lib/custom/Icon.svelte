<script>
  import { cn } from '../../utils/cn.js';
  import { CORE_ICON_PATHS } from './icon-paths-core.js';

  // Phosphor regular icon — <Icon name="eye" size={16} class="..." />
  let {
    name,
    size = 16,
    variant = 'default',
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  let fullPaths = $state.raw(null);
  let loadingFull = false;
  const path = $derived(fullPaths?.[name] ?? CORE_ICON_PATHS[name]);
  const variantColor = $derived(
    {
      primary: 'var(--text-color-kumo-brand)',
      success: 'var(--text-color-kumo-success)',
      danger: 'var(--text-color-kumo-danger)'
    }[variant] ?? undefined
  );
  $effect(() => {
    const iconName = name;
    if (!iconName || iconName in CORE_ICON_PATHS || fullPaths || loadingFull) return;
    loadingFull = true;
    import('./icon-paths.js').then((mod) => {
      fullPaths = mod.ICON_PATHS;
      loadingFull = false;
    });
  });
  $effect.pre(() => {
    if (!path && fullPaths) console.warn(`[kumo:icon] unknown icon name="${name}"`);
  });
</script>

<svg
  xmlns="http://www.w3.org/2000/svg"
  width={size}
  height={size}
  fill="currentColor"
  viewBox="0 0 256 256"
  aria-hidden="true"
  class={cn(klass, className)}
  style={variantColor ? `color: ${variantColor};` : undefined}
  {...rest}
>{#if path}<path d={path} />{/if}</svg>
