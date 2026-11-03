<script>
  import { cn } from '../../utils/cn.js';
  import { loaderVariants, KUMO_LOADER_DEFAULT_VARIANTS } from './loader-variants.js';

  let { class: klass = '', className = '', size = KUMO_LOADER_DEFAULT_VARIANTS.size, 'aria-label': ariaLabel = 'Loading' } = $props();
  const sizeValue = $derived(loaderVariants({ size }));
</script>

<svg
  width={sizeValue}
  height={sizeValue}
  viewBox="0 0 24 24"
  xmlns="http://www.w3.org/2000/svg"
  stroke="currentColor"
  class={cn(klass, className)}
  role="status"
  aria-label={ariaLabel}
>
  <circle cx="12" cy="12" r="9.5" fill="none" stroke-width="2" stroke-linecap="round">
    <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="2s" repeatCount="indefinite" />
    <animate attributeName="stroke-dasharray" values="0 150;42 150;42 150" keyTimes="0;0.5;1" dur="1.5s" repeatCount="indefinite" />
    <animate attributeName="stroke-dashoffset" values="0;-16;-59" keyTimes="0;0.5;1" dur="1.5s" repeatCount="indefinite" />
  </circle>
  <circle cx="12" cy="12" r="9.5" fill="none" opacity="0.1" stroke-width="2" stroke-linecap="round" />
</svg>
