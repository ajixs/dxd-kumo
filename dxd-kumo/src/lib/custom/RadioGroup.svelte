<script>
  import { setContext } from 'svelte';
  import { tick } from 'svelte';
  import { RadioGroup as BitsRadioGroup } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { RADIO_CONTEXT_KEY } from './radio-variants.js';
  import { uniqueId } from './field-variants.js';

  /**
   * Radio.Group — 1:1 port of upstream `RadioGroup`.
   *
   * The group is a semantic `<fieldset>` (like Base UI's `Fieldset.Root`) whose
   * label is a styled `<div>`, matching the rendered live DOM; the fieldset is
   * wired to that label through `aria-labelledby` so the group actually has an
   * accessible name (the live page ships the label div without the link).
   *
   * `Radio.Legend` children register themselves through context and render
   * above the items container — that keeps a composable legend outside the
   * segmented surface, exactly like upstream's child-list introspection.
   */
  let {
    legend = undefined,
    children,
    orientation = 'vertical',
    appearance = 'default',
    error = undefined,
    description = undefined,
    defaultValue = undefined,
    value = $bindable(undefined),
    onValueChange = undefined,
    disabled = false,
    controlPosition = undefined,
    name = undefined,
    size = 'base',
    className = undefined,
    class: klass = undefined,
    ...rest
  } = $props();

  const legendId = uniqueId('radio-legend');
  const errorId = uniqueId('radio-error');
  const descriptionId = uniqueId('radio-description');

  /** Legends contributed by `<Radio.Legend>` children, in document order. */
  let legends = $state([]);

  // A group is named by its `legend` prop, or — when callers compose their own
  // with `<Radio.Legend>` — by the first registered legend. Upstream gets this
  // for free: Base UI's `Fieldset.Legend` registers itself with
  // `Fieldset.Root`. Here the legends live in a plain <fieldset>, so without
  // this the fieldset had no accessible name at all (measured: three demos
  // rendered aria-labelledby = null).
  const labelledByLegend = $derived(legend ? legendId : (legends[0]?.id ?? undefined));

  /** String → original value, so typed (non-string) values survive the primitive. */
  const valueMap = new Map();

  const toPrimitive = (v) => (v === undefined || v === null ? '' : String(v));

  // Controlled iff the parent supplied `value` up front — snapshot it, do not
  // derive it. Uncontrolled selection assigns the bindable (`value = resolved`),
  // so a derived check would flip to "controlled" after the first click and then
  // revert every later click to that stale value (radio 2 -> radio 1 stuck).
  // svelte-ignore state_referenced_locally
  const isControlled = value !== undefined;
  let innerValue = $state(defaultValue ?? '');
  const rootValue = $derived(isControlled ? value : innerValue);
  // bits-ui writes into the bindable, so it must be writable state; the effect
  // keeps it reconciled with whatever the parent currently owns.
  let primitiveValue = $state(toPrimitive(rootValue));

  $effect(() => {
    primitiveValue = toPrimitive(rootValue);
  });

  function handleValueChange(next) {
    const resolved = valueMap.has(String(next)) ? valueMap.get(String(next)) : next;
    if (isControlled) {
      // Controlled: the callback requests a change, the parent decides.
      onValueChange?.(resolved);
      void tick().then(() => {
        primitiveValue = toPrimitive(value);
      });
      return;
    }
    value = resolved;
    innerValue = resolved;
    onValueChange?.(resolved);
  }

  setContext(RADIO_CONTEXT_KEY, {
    get appearance() {
      return appearance;
    },
    get orientation() {
      return orientation;
    },
    get controlPosition() {
      return controlPosition;
    },
    get size() {
      return size;
    },
    registerLegend(entry) {
      legends = [...legends, entry];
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
      appearance === 'segmented'
        ? 'inline-flex w-max max-w-full flex-row flex-nowrap items-center self-start overflow-x-auto rounded-lg bg-kumo-control shadow-xs ring ring-kumo-line'
        : orientation === 'vertical'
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
      // min-w-0: fieldsets default to min-width:min-content in the UA sheet,
      // which makes wide segmented groups overflow narrow containers.
      'flex min-w-0 flex-col p-0',
      appearance === 'card' || appearance === 'segmented' ? 'gap-2' : 'gap-4',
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
    <div id={legendId} class="text-base font-medium text-kumo-default">{legend}</div>
  {/if}
  {#each legends as entry (entry.id)}
    <div id={entry.id} class={cn('text-base font-medium text-kumo-default', entry.klass)}>
      {@render entry.children?.()}
    </div>
  {/each}
  <BitsRadioGroup.Root
    bind:value={primitiveValue}
    onValueChange={handleValueChange}
    {disabled}
    {name}
    {orientation}
    data-kumo-component="Radio"
    data-kumo-part="items"
    class={itemsClasses}
  >
    {#if children}
      {@render children()}
    {/if}
  </BitsRadioGroup.Root>
  {#if error}
    <p id={errorId} class="text-sm text-kumo-danger">{error}</p>
  {/if}
  {#if description}
    <p id={descriptionId} class="text-sm text-kumo-subtle">{description}</p>
  {/if}
</fieldset>
