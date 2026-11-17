<script>
  import { Slider as BitsSlider } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { KUMO_SLIDER_DEFAULT_VARIANTS, sliderVariants, sliderInnerRadius } from './slider-variants.js';
  let {
    value = $bindable(),
    defaultValue = 0,
    onValueChange,
    min = 0,
    max = 100,
    step = 1,
    disabled = false,
    orientation = 'horizontal',
    dir = 'ltr',
    size = KUMO_SLIDER_DEFAULT_VARIANTS.size,
    thumbPositioning = 'auto',
    format,
    label,
    class: className,
    'aria-label': ariaLabelProp,
    id,
    ...rest
  } = $props();

  // bits-ui picks single vs multi state from the `type` prop (not from the
  // value's shape), and the multi path calls value.some() directly — a number /
  // undefined value crashes it. The type is snapshotted once from defaultValue:
  // array => 'multiple' (range), anything else 'single'.
  // svelte-ignore state_referenced_locally
  const sliderType = Array.isArray(defaultValue) ? 'multiple' : 'single';

  // Controlled iff parent supplied `value` up front — snapshot once
  // (RadioGroup pattern): the uncontrolled handler writes the bindable, so
  // deriving would flip it to controlled after the first click and lock the value.
  // svelte-ignore state_referenced_locally
  const isControlled = value !== undefined;

  // Internal value for uncontrolled mode — always kept in the correct
  // shape per sliderType (number for single, array for multiple).
  const coerce = (v) =>
    sliderType === 'multiple'
      ? (Array.isArray(v) ? [...v] : [v])
      : (Array.isArray(v) ? (v[0] ?? min) : (v ?? min));
  let innerValue = $state(coerce(defaultValue));

  // bits-ui writes into the bindable; the effect keeps it in sync with the
  // parent value or internal state. Referencing the prop directly in the effect
  // matters so external updates (parent rerender/binding) move the thumb.
  let primitiveValue = $state(coerce(isControlled ? value : innerValue));
  $effect(() => {
    primitiveValue = coerce(isControlled ? value : innerValue);
  });

  function handleValueChange(next) {
    const resolved = coerce(next);
    if (isControlled) {
      // Controlled: write the bindable first so the parent with bind:value
      // stays in sync — without this every drag reverts to the parent's old value.
      value = resolved;
      onValueChange?.(resolved);
      return;
    }
    innerValue = resolved;
    onValueChange?.(resolved);
  }

  const innerRadius = $derived(sliderInnerRadius(size));
  // Upstream: textSize = size === "sm" ? "text-xs" : "text-sm" (label, badge,
  // min/max). Previously always text-sm, making the sm slider oversized.
  const textSize = $derived(size === 'sm' ? 'text-xs' : 'text-sm');

  /** Format a single thumb value for the badge below the thumb. */
  // `format` shapes the visible badge AND the announced value. Without
  // aria-valuetext the thumb announces the raw number (0.25) while the badge
  // reads "25%", which contradicts this page's own Accessibility note that each
  // thumb announces its formatted value.
  function formatValue(v) {
    if (!format) return v;
    if (typeof format === 'function') return format(v);
    // Format the value as given, exactly like upstream's
    // `new Intl.NumberFormat(locale, format)`. Dividing a `percent` value by 100
    // here used to turn the documented demo (min=0 max=1, value 0.25) into
    // "0%" instead of "25%": with a 0-1 scale the value is already the fraction
    // Intl expects, and with a 0-100 scale upstream would print 4000% anyway.
    return new Intl.NumberFormat(undefined, format).format(Number(v));
  }

  const ariaLabel = $derived(ariaLabelProp ?? (typeof label === 'string' ? label : 'Slider'));
</script>

<div
  class={cn(
    'flex w-full flex-col gap-2 data-disabled:opacity-50',
    className
  )}
  data-disabled={disabled ? '' : undefined}
>
  {#if label}
    <div
      id={id ? `${id}-label` : undefined}
      class={cn('font-medium text-kumo-default', textSize)}
    >
      {label}
    </div>
  {/if}

  <!-- recessed shell: track background; the bits-ui Root becomes the control inside it -->
  <div class={sliderVariants({ size })}>
    <BitsSlider.Root
      type={sliderType}
      bind:value={primitiveValue}
      onValueChange={handleValueChange}
      {min}
      {max}
      {step}
      {disabled}
      {orientation}
      {dir}
      {thumbPositioning}
      snapToStep={true}
      class="block relative h-full w-full"
      {id}
      aria-label={ariaLabel}
      {...rest}
    >
      {#snippet children({ tickItems, thumbItems })}
        <!-- the indicator (filled range) MUST render BEFORE the thumb: upstream
             menaruh BaseSlider.Indicator sebagai anak pertama Track, sehingga
             thumb + garis grip-nya menimpa fill. Kalau Range ditaruh setelah
             thumb, fill menutupi grip dan thumb tampak sebagai blok putih polos
             tanpa garis tengah (masalah "garis di dalam kotak" yang hilang).

             Geometri: bits-ui Range berhenti di CENTER thumb, Base UI berhenti
             di TEPI thumb (+8px) → -mr-2 pr-2 memanjang ke kanan; -ml-2 pl-2
             untuk multiple agar tepi kiri fill tepat di tepi thumb pertama. -->
        <BitsSlider.Range
          class={cn(
            'box-content! bg-kumo-overlay shadow-sm ring ring-kumo-line -mr-2 pr-2',
            'h-full',
            innerRadius,
            sliderType === 'multiple' ? '-ml-2 pl-2' : ''
          )}
        />
        {#each thumbItems as thumb (thumb.index)}
          <!-- The element carrying role="slider" is the THUMB, so the
               accessible name has to live here. Putting aria-label on Root only
               labels a plain <span> with no role, which left every thumb
               unnamed — measured: role="slider" with aria-label null. Upstream
               passes getAriaLabel to BaseSlider.Thumb for the same reason. -->
          <BitsSlider.Thumb
            index={thumb.index}
            aria-label={ariaLabel}
            aria-valuetext={formatValue(thumb.value)}
            class={cn(
              'group h-full cursor-grab outline-none',
              'has-focus-visible:ring-2 has-focus-visible:ring-kumo-focus has-focus-visible:outline-hidden',
              'data-disabled:cursor-not-allowed data-dragging:cursor-grabbing',
              cn('w-4', innerRadius)
            )}
          >
            <!-- grip indicator in the center of the thumb -->
            <span
              aria-hidden="true"
              class="absolute top-1/2 left-1/2 h-1/2 w-0.5 -translate-1/2 rounded-full bg-kumo-contrast/25"
            ></span>
            <!-- value badge below the thumb (upstream: top-full mt-[11px]) -->
            <span
              aria-hidden="true"
              class={cn(
                'absolute top-full left-1/2 mt-[11px] -translate-x-1/2 rounded bg-kumo-contrast px-1.5 font-medium whitespace-nowrap text-kumo-inverse tabular-nums group-data-disabled:bg-kumo-fill group-data-disabled:text-kumo-default',
                textSize
              )}
            >
              <output data-orientation={orientation} aria-live="off">{formatValue(thumb.value)}</output>
            </span>
          </BitsSlider.Thumb>
        {/each}
      {/snippet}
    </BitsSlider.Root>
  </div>

  <!-- min/max labels -->
  <div aria-hidden="true" class={cn('flex justify-between text-kumo-subtle tabular-nums', textSize)}>
    <span>{formatValue(min)}</span>
    <span>{formatValue(max)}</span>
  </div>
</div>
