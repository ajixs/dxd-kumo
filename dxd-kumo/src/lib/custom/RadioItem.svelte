<script>
  import { getContext } from 'svelte';
  import { RadioGroup as BitsRadioGroup } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { RADIO_CONTEXT_KEY } from './radio-variants.js';

  /**
   * Radio.Item — 1:1 port of upstream `RadioItem`.
   *
   * Three presentation branches, each transcribed from the rendered live DOM:
   *   - segmented: compact label surface, control visually hidden (`sr-only`)
   *   - card:      choice row with title + description
   *   - default:   inline radio + label
   *
   * The control is bits-ui's `RadioGroup.Item` (a `role="radio"` button);
   * bits-ui has no `Radio.Indicator`, so the dot is a plain always-mounted
   * span — the equivalent of Base UI's `<Radio.Indicator keepMounted>`.
   * bits-ui ships `data-state="checked"`; upstream styling is written against
   * `data-checked`, so both markers are injected here.
   *
   * `size` axis (enhancement beyond upstream, which has no radio size):
   *   sm   → control 14×14, dot 6×6, label text-sm
   *   base → control 16×16, dot 8×8, label text-base
   *   lg   → control 20×20, dot 10×10, label text-lg
   */
  let {
    variant = 'default',
    appearance: appearanceProp = undefined,
    label = undefined,
    description = undefined,
    value,
    className = undefined,
    class: klass = undefined,
    disabled = false,
    size = undefined,
    ...rest
  } = $props();

  const ctx = getContext(RADIO_CONTEXT_KEY);

  // Typed values (numbers, enums) are resolved back from the string primitive.
  $effect(() => {
    ctx?.registerValue(value);
  });

  const groupAppearance = $derived(ctx?.appearance ?? 'default');
  const appearance = $derived(
    groupAppearance === 'segmented' ? 'segmented' : (appearanceProp ?? groupAppearance),
  );
  const isCard = $derived(appearance === 'card');
  const isSegmented = $derived(appearance === 'segmented');
  const orientation = $derived(ctx?.orientation ?? null);
  // Card items in a card group render as cells of one shared card.
  const isJoined = $derived(isCard && groupAppearance === 'card' && orientation !== null);

  const effectiveControlPosition = $derived(
    ctx?.controlPosition ?? (isCard ? 'end' : 'start'),
  );

  /** Item size: own prop > group context > base default. */
  const effectiveSize = $derived(size ?? ctx?.size ?? 'base');

  const sizeScale = {
    sm: { control: 'h-3.5 w-3.5', dot: 'w-1.5 h-1.5', label: 'text-sm' },
    base: { control: 'h-4 w-4', dot: 'w-2 h-2', label: 'text-base' },
    lg: { control: 'h-5 w-5', dot: 'w-2.5 h-2.5', label: 'text-lg' },
  };
  const controlDim = $derived(sizeScale[effectiveSize]?.control ?? sizeScale.base.control);
  const dotDim = $derived(sizeScale[effectiveSize]?.dot ?? sizeScale.base.dot);
  const labelFont = $derived(sizeScale[effectiveSize]?.label ?? sizeScale.base.label);

  const labelClasses = $derived(
    cn(
      isSegmented
        ? 'group relative z-0 my-0 mr-0 -ml-px inline-flex h-8.5 shrink-0 cursor-pointer items-center border-r border-kumo-line/60 bg-transparent first:ml-0 last:border-r-0'
        : isCard
          ? cn(
              'group relative m-0 flex items-start gap-3 bg-kumo-base p-3 has-data-checked:bg-kumo-tint',
              isJoined
                ? cn(
                    // bg-clip-padding keeps the checked tint from darkening the
                    // translucent dividers.
                    'border-b border-kumo-line bg-clip-padding last:border-b-0',
                    // Two-column grid: the left column draws the column divider
                    // (unless it's a lone last item), and the last row drops its
                    // bottom divider.
                    orientation === 'horizontal' &&
                      'odd:border-r [&:last-child:nth-child(odd)]:border-r-0 [&:nth-last-child(2):nth-child(odd)]:border-b-0',
                  )
                : 'rounded-lg border border-kumo-hairline has-data-checked:border-kumo-interact',
              effectiveControlPosition === 'start' && 'flex-row-reverse',
              variant === 'error' &&
                cn(
                  'has-data-checked:bg-kumo-base',
                  !isJoined && 'border-kumo-danger has-data-checked:border-kumo-danger',
                ),
              disabled
                ? 'cursor-not-allowed opacity-50'
                : cn(
                    'cursor-pointer has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50',
                    // The checked row keeps its tint while hovered.
                    variant !== 'error' &&
                      'hover:not-has-data-disabled:not-has-data-checked:bg-kumo-elevated',
                  ),
            )
          : cn(
              'group relative m-0 inline-flex items-start gap-2',
              // "start" (default): radio before label; "end" reverses it.
              effectiveControlPosition === 'end' && 'flex-row-reverse justify-end',
              disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
            ),
      isSegmented &&
        cn(
          'px-3 text-sm font-medium whitespace-nowrap text-kumo-default select-none first:rounded-l-lg first:pl-2.75 last:rounded-r-lg last:pr-2.75',
          'has-data-checked:text-kumo-inverse has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50',
          'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-kumo-brand',
          'before:absolute before:-inset-y-px before:-right-px before:left-0 before:-z-10 first:before:-left-px first:before:rounded-l-[9px] last:before:rounded-r-[9px] hover:not-has-data-disabled:not-has-data-checked:before:bg-kumo-contrast/7 has-data-checked:before:bg-kumo-contrast',
          variant === 'error' &&
            'ring ring-kumo-danger hover:not-has-data-disabled:ring-kumo-danger has-data-checked:ring-kumo-danger',
        ),
      className,
      klass,
    ),
  );

  const controlClasses = $derived(
    cn(
      isSegmented
        ? 'sr-only'
        : isCard
          ? cn(
              `relative mt-0.5 flex ${controlDim} shrink-0 items-center justify-center rounded-full border-0 bg-kumo-base ring focus:ring-kumo-focus focus:outline-hidden focus-visible:ring-2 focus-visible:ring-kumo-brand`,
              variant === 'error' ? 'ring-kumo-danger' : 'ring-kumo-line',
              !disabled &&
                variant !== 'error' &&
                'group-hover:ring-kumo-hairline focus-visible:outline-offset-3',
              !disabled && variant === 'error' && 'focus-visible:outline-offset-3',
              'data-checked:bg-kumo-contrast',
            )
          : cn(
              `relative mt-0.5 flex ${controlDim} shrink-0 items-center justify-center rounded-full border-0 bg-kumo-base ring after:absolute after:-inset-x-3 after:-inset-y-2 focus:outline-hidden`,
              variant === 'error' ? 'ring-kumo-danger' : 'ring-kumo-line',
              !disabled &&
                variant !== 'error' &&
                'group-hover:ring-kumo-hairline focus:ring-2 focus:ring-kumo-focus focus-visible:ring-2 focus-visible:ring-kumo-brand focus-visible:outline-offset-3',
              !disabled &&
                variant === 'error' &&
                'focus:ring-2 focus:ring-kumo-focus focus-visible:ring-2 focus-visible:ring-kumo-brand focus-visible:outline-offset-3',
              'data-checked:bg-kumo-contrast',
            ),
    ),
  );
</script>

<label data-kumo-component="Radio" data-kumo-part="item-label" class={labelClasses}>
  {#if isSegmented}
    <BitsRadioGroup.Item
      value={String(value)}
      {disabled}
      data-kumo-component="Radio"
      data-kumo-part="item"
      class={controlClasses}
      {...rest}
    >
      {#snippet child({ props, checked })}
        <button {...props} data-checked={checked ? '' : undefined} data-unchecked={checked ? undefined : ''}>
          <span data-checked={checked ? '' : undefined} data-unchecked={checked ? undefined : ''} class="flex items-center justify-center">
            <span class={`${dotDim} rounded-full bg-kumo-base`}></span>
          </span>
        </button>
      {/snippet}
    </BitsRadioGroup.Item>
    <span>
      {#if label}
        {#if typeof label === 'function'}
          {@render label()}
        {:else}
          {label}
        {/if}
      {/if}
    </span>
  {:else if isCard}
    <div class="flex min-w-0 flex-1 flex-col gap-0.5">
      <span class={`${labelFont} font-medium text-kumo-default`}>
        {#if label}
          {#if typeof label === 'function'}
            {@render label()}
          {:else}
            {label}
          {/if}
        {/if}
      </span>
      {#if description}
        <span class="text-sm text-kumo-subtle">{description}</span>
      {/if}
    </div>
    <BitsRadioGroup.Item
      value={String(value)}
      {disabled}
      data-kumo-component="Radio"
      data-kumo-part="item"
      class={controlClasses}
      {...rest}
    >
      {#snippet child({ props, checked })}
        <button {...props} data-checked={checked ? '' : undefined} data-unchecked={checked ? undefined : ''}>
          <span data-checked={checked ? '' : undefined} data-unchecked={checked ? undefined : ''} class="flex items-center justify-center">
            <span class={`${dotDim} rounded-full bg-kumo-base`}></span>
          </span>
        </button>
      {/snippet}
    </BitsRadioGroup.Item>
  {:else}
    <BitsRadioGroup.Item
      value={String(value)}
      {disabled}
      data-kumo-component="Radio"
      data-kumo-part="item"
      class={controlClasses}
      {...rest}
    >
      {#snippet child({ props, checked })}
        <button {...props} data-checked={checked ? '' : undefined} data-unchecked={checked ? undefined : ''}>
          <span data-checked={checked ? '' : undefined} data-unchecked={checked ? undefined : ''} class="flex items-center justify-center">
            <span class={`${dotDim} rounded-full bg-kumo-base`}></span>
          </span>
        </button>
      {/snippet}
    </BitsRadioGroup.Item>
    <span class={`${labelFont} text-kumo-default`}>
      {#if label}
        {#if typeof label === 'function'}
          {@render label()}
        {:else}
          {label}
        {/if}
      {/if}
    </span>
  {/if}
</label>
