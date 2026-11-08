<script>
  // ComboboxTriggerMultipleWithInput — port of upstream
  // Combobox.TriggerMultipleWithInput (combobox.tsx:555-615). Multi-select
  // trigger: chips for each selected value + inline input.
  //
  // Usage (upstream renderItem parity):
  //   <Combobox.TriggerMultipleWithInput placeholder="Select bots">
  //     {#snippet renderItem(selected)}
  //       <Combobox.Chip value={selected}>{selected.label}</Combobox.Chip>
  //     {/snippet}
  //   </Combobox.TriggerMultipleWithInput>
  //
  // Live parity: the container uses the input classes (ring ring-kumo-line rounded-lg
  // bg-kumo-control) + flex-col gap-1 px-1.5 py-1, min-h per size.
  import { getContext } from 'svelte';
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { KUMO_COMBOBOX_SIZE_MIN_HEIGHT } from './combobox-variants.js';
  import { inputVariants } from './input-variants.js';

  let {
    placeholder = undefined,
    inputSide = 'right',
    renderItem = undefined,
    value: controlledValue = undefined,
    class: klass = '',
    className = '',
    children,
    ...rest
  } = $props();

  const ctx = getContext('kumo-combobox') ?? { size: 'base', hasError: false };
  const minHeight = $derived(KUMO_COMBOBOX_SIZE_MIN_HEIGHT[ctx.size] ?? KUMO_COMBOBOX_SIZE_MIN_HEIGHT.base);

  const classes = $derived(
    cn(
      inputVariants({ size: ctx.size, variant: ctx.hasError ? 'error' : 'default' }),
      'flex flex-col',
      'gap-1 px-1.5 py-1',
      minHeight,
      'h-auto',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
      klass,
      className,
    ),
  );

  const inputClasses = $derived(
    inputSide === 'top'
      ? 'w-full border-0 bg-inherit px-2 py-1'
      : 'min-w-[100px] flex-1 border-0 bg-inherit px-2 py-1',
  );

  // Upstream parity: an explicit `value` prop wins over the internal value
  // (used for pre-select / rendering chips externally).
  const selected = $derived.by(() => {
    const v = controlledValue !== undefined ? controlledValue : ctx.selectedValues;
    return Array.isArray(v) ? v : v != null ? [v] : [];
  });
</script>

<div class={classes} data-kumo-component="Combobox" data-kumo-part="trigger-multiple" data-kumo-cb-root={ctx.id ?? ''} data-input-side={inputSide} {...rest}>
  {#if inputSide === 'top'}
    <BitsCombobox.Input {placeholder} class={inputClasses} />
  {/if}
  <div class="flex flex-1 flex-wrap items-center gap-1.5">
    {#each selected as item, index (item?.value ?? item ?? index)}
      {#if renderItem}
        {@render renderItem(item)}
      {:else if children}
        {@render children(item)}
      {/if}
    {/each}
    {#if inputSide === 'right'}
      <BitsCombobox.Input {placeholder} class={inputClasses} />
    {/if}
  </div>
</div>
