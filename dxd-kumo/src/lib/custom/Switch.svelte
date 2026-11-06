<script>
  import { Switch as BitsSwitch } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { KUMO_SWITCH_DEFAULT_VARIANTS } from './switch-variants.js';
  import SwitchRender from './SwitchRender.svelte';
  import Field from './Field.svelte';
  import { setContext, untrack } from 'svelte';

  const SWITCH_GROUP_CONTEXT = 'kumo-switch-group-context';

  let {
    variant = KUMO_SWITCH_DEFAULT_VARIANTS.variant,
    size = KUMO_SWITCH_DEFAULT_VARIANTS.size,
    label,
    labelTooltip,
    required,
    controlFirst = true,
    checked = $bindable(false),
    disabled = false,
    onCheckedChange,
    transitioning = false,
    id,
    'aria-label': ariaLabelProp,
    class: className,
    ...rest
  } = $props();

  // Init-time snapshot only — untrack keeps the props out of the reactive graph
  // (this context is set once when the component mounts).
  untrack(() => setContext(SWITCH_GROUP_CONTEXT, { controlFirst }));

  // One id shared by the Field label (`for`) and the button — so clicking the
  // label toggles the switch even when the caller supplies a custom id.
  const uid = $props.id();
  const controlId = $derived(id ?? uid);
  // Upstream sets aria-label from the string label; non-string labels fall
  // back to "Switch" (ReactNode can't become an aria-label).
  const ariaLabel = $derived(ariaLabelProp ?? (typeof label === 'string' ? label : 'Switch'));
</script>

{#if label}
  <Field
    fieldId={controlId}
    {label}
    labelTooltip={labelTooltip}
    required={required}
    controlFirst={controlFirst}
  >
    <BitsSwitch.Root
      bind:checked
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      required={required}
      value="on"
      id={controlId}
      aria-label={ariaLabel}
      {...rest}
    >
      {#snippet child({ checked, props })}
        <SwitchRender {checked} {props} {variant} {size} class={className} {transitioning} />
      {/snippet}
    </BitsSwitch.Root>
  </Field>
{:else}
  <BitsSwitch.Root
    bind:checked
    onCheckedChange={onCheckedChange}
    disabled={disabled}
    required={required}
    value="on"
    id={controlId}
    aria-label={ariaLabel}
    {...rest}
  >
    {#snippet child({ checked, props })}
      <SwitchRender {checked} {props} {variant} {size} class={className} {transitioning} />
    {/snippet}
  </BitsSwitch.Root>
{/if}
