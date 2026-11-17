<script>
  import { setContext } from 'svelte';
  import { tick } from 'svelte';
  import { Checkbox as BitsCheckbox } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { CHECKBOX_CONTEXT_KEY } from './checkbox-variants.js';
  import { uniqueId } from './field-variants.js';
  import CheckboxLegend from './CheckboxLegend.svelte';
  import CheckboxItem from './CheckboxItem.svelte';

  /**
   * Checkbox.Group — 1:1 port of upstream `CheckboxGroup`.
   *
   * A semantic `<fieldset>` wrapping bits-ui's `Checkbox.Group` so values are
   * managed as a string[] while the visual shell (legend, description, error,
   * joined-card outer ring) matches upstream exactly.
   */
  let {
    legend = undefined,
    children,
    error = undefined,
    description = undefined,
    defaultValue = undefined,
    value = $bindable(undefined),
    onValueChange = undefined,
    allValues = undefined,
    disabled = false,
    orientation = 'vertical',
    appearance = 'default',
    controlFirst = undefined,
    className = undefined,
    class: klass = undefined,
    ...rest
  } = $props();

  const legendId = uniqueId('checkbox-legend');
  const errorId = uniqueId('checkbox-error');
  const descriptionId = uniqueId('checkbox-description');

  /** Legends contributed by `<Checkbox.Legend>` children, in document order. */
  let legends = $state([]);

  // A group is named by its `legend` prop, or — when callers compose their own
  // with `<Checkbox.Legend>` — by the first registered legend. Upstream gets
  // this for free: Base UI's `Fieldset.Legend` registers itself with
  // `Fieldset.Root`. Here the legends live in a plain <fieldset>, so without
  // this the fieldset had no accessible name at all (measured: no
  // aria-labelledby on the fieldset for the sr-only and custom-styling demos).
  const labelledByLegend = $derived(legend ? legendId : (legends[0]?.id ?? undefined));

  /** String → original value, so typed values survive the primitive. */
  const valueMap = new Map();

  const toPrimitive = (v) => (v === undefined || v === null ? '' : String(v));

  // Controlled iff the parent supplied `value` up front — snapshot it, do not
  // derive it. Uncontrolled selection assigns the bindable (`value = resolved`),
  // so a derived check would flip to "controlled" after the first click and then
  // revert every later click to that stale value (the radio 2 -> radio 1 bug).
  // svelte-ignore state_referenced_locally
  const isControlled = value !== undefined;
  let innerValue = $state(defaultValue ?? []);
  const rootValue = $derived(isControlled ? value : innerValue);
  // bits-ui writes into the bindable, so it must be writable state; the effect
  // keeps it reconciled with whatever the parent currently owns.
  let primitiveValue = $state((rootValue ?? []).map(toPrimitive));

  $effect(() => {
    primitiveValue = (rootValue ?? []).map(toPrimitive);
  });

  function handleValueChange(next) {
    const resolved = (next ?? []).map((v) => valueMap.get(String(v)) ?? v);
    if (isControlled) {
      // Controlled: write the bindable so `bind:value` parents sync and the
      // derived `primitiveValue` follows — without this every click reverts
      // to the stale parent value and the item never checks.
      value = resolved;
      onValueChange?.(resolved);
      return;
    }
    innerValue = resolved;
    onValueChange?.(resolved);
  }

  setContext(CHECKBOX_CONTEXT_KEY, {
    get controlFirst() {
      return controlFirst;
    },
    get appearance() {
      return appearance;
    },
    get orientation() {
      return orientation;
    },
    registerLegend(entry) {
      // Replace any earlier registration with the same id so a re-registered
      // legend (Svelte re-running $effect.pre) can never produce a duplicate
      // keyed-each key.
      legends = [...legends.filter((item) => item.id !== entry.id), entry];
      return () => {
        legends = legends.filter((item) => item !== entry);
      };
    },
    registerValue(v) {
      const key = String(v);
      if (!valueMap.has(key)) valueMap.set(key, v);
    },
  });

  const itemsClasses = $derived(
    cn(
      orientation === 'vertical'
        ? appearance === 'card'
          ? 'flex flex-col overflow-hidden rounded-lg ring ring-kumo-line'
          : 'flex flex-col gap-2'
        : appearance === 'card'
          ? 'grid grid-cols-2 overflow-hidden rounded-lg bg-kumo-base ring ring-kumo-line'
          : 'flex flex-row flex-wrap gap-2',
    ),
  );

  const fieldsetClasses = $derived(
    cn(
      'flex flex-col p-0',
      // Card groups match Field's label-to-control gap.
      appearance === 'card' ? 'gap-2' : 'gap-4',
      className,
      klass,
    ),
  );
</script>

<fieldset
  class={fieldsetClasses}
  {disabled}
  aria-labelledby={labelledByLegend}
  aria-describedby={error ? errorId : description ? descriptionId : undefined}
  {...rest}
>
  {#if legend}
    <legend id={legendId} class="text-base font-medium text-kumo-default">{legend}</legend>
  {/if}
  {#each legends as entry (entry.id)}
    <legend id={entry.id} class={cn('text-base font-medium text-kumo-default', entry.klass)}>
      {@render entry.children?.()}
    </legend>
  {/each}
  <BitsCheckbox.Group
    bind:value={primitiveValue}
    onValueChange={handleValueChange}
    {disabled}
    {allValues}
    data-kumo-component="Checkbox"
    data-kumo-part="items"
    class={itemsClasses}
  >
    {#if children}
      {@render children()}
    {/if}
  </BitsCheckbox.Group>
  {#if error}
    <p id={errorId} class="text-sm text-kumo-danger">{error}</p>
  {/if}
  {#if description}
    <p id={descriptionId} class="text-sm text-kumo-subtle">{description}</p>
  {/if}
</fieldset>
