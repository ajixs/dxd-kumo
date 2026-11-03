<script>
  import { cn } from '../../utils/cn.js';
  import Button from './Button.svelte';

  let {
    'aria-label': ariaLabel = 'Refresh',
    loading = false,
    class: className = '',
    size = 'base',
    ...rest
  } = $props();

  const iconSize = $derived(size === 'sm' ? 'size-4' : size === 'lg' ? 'size-5' : 'size-4.5');
</script>

<Button shape="square" aria-label={ariaLabel} {size} loading={loading} class={className} {...rest}>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    fill="currentColor"
    viewBox="0 0 256 256"
    class={cn(iconSize, loading && 'animate-refresh')}
    aria-hidden="true"
  >
    <path d="M232.86,134.39a8,8,0,0,1,0,8.22A104,104,0,1,1,184,48a8,8,0,0,1,8,8V88a8,8,0,0,1-8,8H152a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8h.34A88,88,0,1,0,216.94,134.39,8,8,0,0,1,232.86,134.39Z"></path>
  </svg>
</Button>
