<script>
  // ComboboxTriggerValue — 1:1 port of upstream Combobox.TriggerValue
  // (combobox.tsx:283-320). Trigger button that shows the selected value,
  // used in "searchable inside" mode (the popup has its own Input).
  //
  // Live parity: button [role=combobox] with the input classes (h-9 bg-kumo-control
  // ring ring-kumo-line) + absolute right caret icon; the placeholder appears
  // when there is no value yet, in the text-kumo-placeholder color.
  //
  // Divergence: bits-ui has no part that exposes selectedLabel to
  // consumers; the label comes from children (renderValue) or the placeholder.
  // Additionally, the bits-ui 2.20.3 Trigger doesn't register a triggerNode with
  // the floating root — this element registers itself as the anchor via
  // context so the Content positions correctly.
  import { getContext } from 'svelte';
  import { Combobox as BitsCombobox } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { KUMO_COMBOBOX_TRIGGER_VALUE_ICONS } from './combobox-variants.js';
  import { inputVariants } from './input-variants.js';
  import Icon from './Icon.svelte';

  let {
    placeholder = undefined,
    id = undefined,
    class: klass = '',
    className = '',
    children,
    ...rest
  } = $props();

  const ctx = getContext('kumo-combobox') ?? { size: 'base', hasError: false };
  const field = getContext('field') ?? null;
  let triggerEl = $state(null);
  // Register this element as the popup anchor (see note above).
  $effect(() => {
    if (triggerEl) ctx.registerAnchor?.(triggerEl);
  });
  const iconStyles = $derived(KUMO_COMBOBOX_TRIGGER_VALUE_ICONS[ctx.size] ?? KUMO_COMBOBOX_TRIGGER_VALUE_ICONS.base);
  const hasPlaceholder = $derived(placeholder !== undefined && placeholder !== null);
  const showPlaceholder = $derived(hasPlaceholder && !ctx.selectedLabel);

  const classes = $derived(
    cn(
      inputVariants({ size: ctx.size, variant: ctx.hasError ? 'error' : 'default' }),
      'relative flex items-center',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
      iconStyles.padding,
      klass,
      className,
      hasPlaceholder
        ? 'data-[placeholder]:text-kumo-placeholder'
        : '',
    ),
  );
</script>

<BitsCombobox.Trigger
  bind:ref={triggerEl}
  id={id ?? field?.id}
  aria-describedby={rest['aria-describedby'] ?? field?.describedBy}
  class={classes}
  data-kumo-component="Combobox"
  data-kumo-part="trigger"
  data-kumo-cb-root={ctx.id ?? ''}
  {...rest}
>
  {#snippet children()}
    <span class="min-w-0 truncate">
      {#if children}
        {@render children()}
      {:else if showPlaceholder}
        <span data-placeholder>{placeholder}</span>
      {:else}
        {ctx.selectedLabel}
      {/if}
    </span>
    <span class={`pointer-events-none absolute top-1/2 flex -translate-y-1/2 items-center text-kumo-subtle ${iconStyles.iconRight}`}>
      <Icon name="caret-up-down" size={iconStyles.iconSize} class="fill-current" />
    </span>
  {/snippet}
</BitsCombobox.Trigger>
