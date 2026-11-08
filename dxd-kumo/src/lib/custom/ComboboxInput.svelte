<script>
  // ComboboxInput — 1:1 port dari upstream Combobox.Input (combobox.tsx:462-473).
  // Input pencarian DI DALAM popup (varian "searchable inside"), dipakai
  // bersama Combobox.TriggerValue.
  //
  // Live parity: inputVariants() + mx-0 -mt-1.5 w-full shrink-0
  // rounded-b-none first:mb-2 (sticky di atas list, menempel ke tepi popup).
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import { inputVariants } from './input-variants.js';

  let { class: klass = '', className = '', oninput = undefined, ...rest } = $props();

  const ctx = getContext('kumo-combobox') ?? {};

  // Query filter di-track di layer port (binding bits-ui inputValue tidak
  // terpropagasi ke consumer — diverifikasi browser 7 Nov).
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
