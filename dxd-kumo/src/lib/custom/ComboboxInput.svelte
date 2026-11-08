<script>
  // ComboboxInput — 1:1 port of upstream Combobox.Input (combobox.tsx:462-473).
  // Search input INSIDE the popup ("searchable inside" variant), used
  // together with Combobox.TriggerValue.
  //
  // Live parity: inputVariants() + mx-0 -mt-1.5 w-full shrink-0
  // rounded-b-none first:mb-2 (sticky above the list, flush with the popup edge).
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import { inputVariants } from './input-variants.js';

  let { class: klass = '', className = '', oninput = undefined, ...rest } = $props();

  const ctx = getContext('kumo-combobox') ?? {};

  // The filter query is tracked in the port layer (the bits-ui inputValue binding doesn't
  // propagate to consumers — verified in the browser 7 Nov).
  function handleInput(event) {
    ctx.setInputValue?.(event.currentTarget.value);
    oninput?.(event);
  }

  const classes = $derived(
    cn(
      inputVariants(),
      'mx-0 -mt-1.5 w-full shrink-0 rounded-b-none first:mb-2',
      klass,
      className,
    ),
  );
</script>

<BitsCombobox.Input
  {...rest}
  class={classes}
  oninput={handleInput}
  data-kumo-component="Combobox"
  data-kumo-part="input"
/>
