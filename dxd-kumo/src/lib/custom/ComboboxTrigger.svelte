<script>
  // ComboboxTrigger — port of upstream Combobox.Trigger (ComboboxBase.Trigger).
  // Custom trigger: the consumer renders its own element (e.g. <Button variant="ghost">)
  // then puts <Combobox.Value> + <Combobox.Icon> inside it.
  //
  // Usage:
  //   <Combobox.Trigger class="..."><Combobox.Value /><Combobox.Icon /></Combobox.Trigger>
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { getContext } from 'svelte';
  import { cn } from '../../utils/cn.js';

  let {
    children,
    id = undefined,
    class: klass = '',
    className = '',
    ...rest
  } = $props();

  const ctx = getContext('kumo-combobox') ?? {};
  const field = getContext('field') ?? null;
  const classes = $derived(cn('relative flex items-center gap-2', klass, className));
  // Register the trigger element as the popup anchor (bits-ui 2.20.3 Combobox.Trigger
  // doesn't register a triggerNode itself — see Combobox.svelte).
  let triggerEl = $state(null);
  $effect(() => {
    if (triggerEl) ctx.registerAnchor?.(triggerEl);
  });
</script>

<BitsCombobox.Trigger bind:ref={triggerEl} id={id ?? field?.id} aria-describedby={rest['aria-describedby'] ?? field?.describedBy} class={classes} data-kumo-component="Combobox" data-kumo-part="trigger" data-kumo-cb-root={ctx.id ?? ''} {...rest}>
  {#if children}
    {@render children()}
  {/if}
</BitsCombobox.Trigger>
