<script>
  import { cn } from '../../utils/cn.js';
  import { ICON_PATHS } from './icon-paths.js';

  // Ikon Phosphor regular — <Icon name="eye" size={16} class="..." />
  let {
    name,
    size = 16,
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  const path = $derived(ICON_PATHS[name]);
  $effect.pre(() => {
    if (!path) console.warn(`[kumo:icon] unknown icon name="${name}"`);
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
  {...rest}
>{#if path}<path d={path} />{/if}</svg>
