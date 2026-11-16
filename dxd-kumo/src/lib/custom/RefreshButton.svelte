<script>
  import { cn } from '../../utils/cn.js';
  import Button from './Button.svelte';
  import Icon from './Icon.svelte';

  let {
    'aria-label': ariaLabel = 'Refresh',
    loading = false,
    class: className = '',
    size = 'base',
    ...rest
  } = $props();

  const iconSize = $derived(size === 'sm' ? 'size-4' : size === 'lg' ? 'size-5' : 'size-4.5');
</script>

<!-- Upstream only animates the icon for `loading`; it does not forward it to
     Button, so the button stays enabled and shows no second spinner. -->
<Button shape="square" aria-label={ariaLabel} {size} class={className} {...rest}>
  <Icon name="refresh" size={16} class={cn(iconSize, loading && 'animate-refresh')} />
</Button>
