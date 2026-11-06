<script>
  import { Switch as BitsSwitch } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { KUMO_SWITCH_DEFAULT_VARIANTS } from './switch-variants.js';
  import SwitchRender from './SwitchRender.svelte';
  import { getContext } from 'svelte';

  const SWITCH_GROUP_CONTEXT = 'kumo-switch-group-context';

  let {
    variant = KUMO_SWITCH_DEFAULT_VARIANTS.variant,
    size = KUMO_SWITCH_DEFAULT_VARIANTS.size,
    label,
    className,
    checked = $bindable(false),
    disabled = false,
    onCheckedChange,
    transitioning = false,
    id,
    ...rest
  } = $props();

  const { controlFirst = true } = getContext(SWITCH_GROUP_CONTEXT);
</script>

<label
  class={cn(
    'relative m-0 inline-flex items-center gap-2',
    !controlFirst && 'flex-row-reverse justify-end',
    disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
    className,
  )}
  data-kumo-component="Switch"
  data-kumo-part="item-label"
>
  <BitsSwitch.Root
    bind:checked
    onCheckedChange={onCheckedChange}
    disabled={disabled}
    value="on"
    id={id}
    {...rest}
  >
    {#snippet child({ checked, props })}
      <SwitchRender {checked} {props} {variant} {size} {transitioning} />
    {/snippet}
  </BitsSwitch.Root>
  {#if label}
    <span class="text-base font-medium text-kumo-default">{label}</span>
  {/if}
</label>
