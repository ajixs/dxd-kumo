<script>
  // ComboboxTrigger — port dari upstream Combobox.Trigger (ComboboxBase.Trigger).
  // Trigger custom: consumer merender elemen sendiri (mis. <Button variant="ghost">)
  // lalu menaruh <Combobox.Value> + <Combobox.Icon> di dalamnya.
  //
  // Pemakaian:
  //   <Combobox.Trigger class="..."><Combobox.Value /><Combobox.Icon /></Combobox.Trigger>
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';

  let {
    children,
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  const ctx = getContext('kumo-combobox') ?? {};
  const classes = $derived(cn('relative flex items-center gap-2', klass, className));
  // Register element trigger sebagai anchor popup (bits-ui 2.20.3 Combobox.Trigger
  // tidak mendaftarkan triggerNode sendiri — lihat Combobox.svelte).
  let triggerEl = $state(null);
  $effect(() => {
    if (triggerEl) ctx.registerAnchor?.(triggerEl);
  });
</script>

<BitsCombobox.Trigger bind:this={triggerEl} class={classes} data-kumo-component="Combobox" data-kumo-part="trigger" data-kumo-cb-root={ctx.id ?? ''} {...rest}>
  {#if children}
    {@render children()}
  {/if}
</BitsCombobox.Trigger>
