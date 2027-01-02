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
    id = undefined,
    inputSide = 'right',
    renderItem = undefined,
    value: controlledValue = undefined,
    class: klass = '',
    className = '',
    children,
    ...rest
  } = $props();

  const ctx = getContext('kumo-combobox') ?? { size: 'base', hasError: false };
  const field = getContext('field') ?? null;
  const minHeight = $derived(KUMO_COMBOBOX_SIZE_MIN_HEIGHT[ctx.size] ?? KUMO_COMBOBOX_SIZE_MIN_HEIGHT.base);

  // Upstream parity: aria-* props must reach the combobox input, not the
  // chip container. Svelte drops undefined attributes on spread, so explicit
  // undefined values cannot clobber bits-ui internals (cf. upstream
  // omitUndefined for Base UI mergeProps).
  const inputAriaProps = $derived.by(() => {
    const aria = {};
    for (const key of Object.keys(rest)) {
      if (key.startsWith('aria-')) aria[key] = rest[key];
    }
    if (id ?? field?.id) aria.id = id ?? field?.id;
    if (field?.describedBy && !aria['aria-describedby']) aria['aria-describedby'] = field.describedBy;
    return aria;
  });

  const classes = $derived(
    cn(
      inputVariants({
        size: ctx.size,
        variant: ctx.hasError ? 'error' : 'default',
        parentFocusIndicator: true,
      }),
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
      ? 'w-full border-0 bg-inherit px-2 py-1 outline-none'
      : 'min-w-[100px] flex-1 border-0 bg-inherit px-2 py-1 outline-none',
  );

  // Upstream parity: an explicit `value` prop wins over the internal value
  // (used for pre-select / rendering chips externally).
  const selected = $derived.by(() => {
    const v = controlledValue !== undefined ? controlledValue : ctx.selectedValues;
    return Array.isArray(v) ? v : v != null ? [v] : [];
  });

  // bits-ui does not open the popup when its combobox input is clicked, and its
  // `inputValue` binding does not reach this layer, so both behaviours are
  // bridged through the root context. TriggerInput does the same; without it,
  // clicking this field does nothing and typing never filters the list.
  function handleInputClick() {
    if (!ctx.open) ctx.setOpen?.(true);
  }

  function handleInput(event) {
    ctx.setInputValue?.(event.currentTarget.value);
  }
</script>

<div class={classes} data-kumo-component="Combobox" data-kumo-part="trigger-multiple" data-kumo-cb-root={ctx.id ?? ''} data-input-side={inputSide} {...rest}>
  {#if inputSide === 'top'}
    <BitsCombobox.Input
      {placeholder}
      class={inputClasses}
      onclick={handleInputClick}
      oninput={handleInput}
      {...inputAriaProps}
    />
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
      <BitsCombobox.Input
        {placeholder}
        class={inputClasses}
        onclick={handleInputClick}
        oninput={handleInput}
        {...inputAriaProps}
      />
    {/if}
  </div>
</div>
