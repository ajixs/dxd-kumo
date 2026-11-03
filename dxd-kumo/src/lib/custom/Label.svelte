<script>
  import { cn } from '../../utils/cn.js';
  import Tooltip from './Tooltip.svelte';
  import Button from './Button.svelte';

  let {
    children,
    showOptional = false,
    optionalLabel = '(optional)',
    tooltip,
    tooltipAriaLabel = 'More information',
    class: klass = '',
    htmlFor,
    asContent = false,
  } = $props();

  const labelVariants = () => cn('m-0 text-base font-medium text-kumo-default');
  const labelContentVariants = () => cn('inline-flex items-center gap-1');
</script>

{#snippet infoButton()}
  <Button variant="ghost" size="xs" shape="square" aria-label={tooltipAriaLabel}>
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256"><path d="M128,112.79V32a8,8,0,0,1,16,0v80.79a16,16,0,0,0,23.56,14.08l56.53-32a8,8,0,0,1,8,13.82L168,137.8a16,16,0,0,0-6.48,12.71V224a8,8,0,0,1-16,0V150.51a16,16,0,0,0-6.48-12.71L82,105.78a8,8,0,0,1,8-13.82l56.53,32A16,16,0,0,0,128,112.79Z"></path></svg>
  </Button>
{/snippet}

{#if asContent}
  <span class={cn(labelContentVariants(), klass, className)}>
    {@render children?.()}
    {#if showOptional}
      <span class="font-normal text-kumo-subtle">{optionalLabel}</span>
    {/if}
    {#if tooltip}
      <Tooltip content={tooltip}>{@render infoButton()}</Tooltip>
    {/if}
  </span>
{:else}
  <label for={htmlFor} class={cn(labelVariants(), labelContentVariants(), klass)}>
    {@render children?.()}
    {#if showOptional}
      <span class="font-normal text-kumo-subtle">{optionalLabel}</span>
    {/if}
    {#if tooltip}
      <Tooltip content={tooltip}>{@render infoButton()}</Tooltip>
    {/if}
  </label>
{/if}
