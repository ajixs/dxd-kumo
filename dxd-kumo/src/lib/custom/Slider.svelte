<script>
  import { Slider as BitsSlider } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { KUMO_SLIDER_DEFAULT_VARIANTS, sliderVariants } from './slider-variants.js';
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

  // bits-ui pilih state single vs multi dari prop `type` (bukan dari bentuk
  // value), dan jalur multi memanggil value.some() langsung — value number /
  // undefined membuatnya crash. Tipe di-snapshot sekali dari defaultValue:
  // array => 'multiple' (range), selain itu 'single'.
  // svelte-ignore state_referenced_locally
  const sliderType = Array.isArray(defaultValue) ? 'multiple' : 'single';

  // Controlled iff parent supplied `value` up front — snapshot sekali (pola
  // RadioGroup): uncontrolled handler menulis bindable, jadi derive akan
  // flip jadi controlled setelah klik pertama dan nilai terkunci.
  // svelte-ignore state_referenced_locally
  const isControlled = value !== undefined;

  // Nilai internal untuk mode uncontrolled — selalu berbentuk yang benar
  // sesuai sliderType (number utk single, array utk multiple).
  const coerce = (v) =>
    sliderType === 'multiple'
      ? (Array.isArray(v) ? [...v] : [v])
      : (Array.isArray(v) ? (v[0] ?? min) : (v ?? min));
  let innerValue = $state(coerce(defaultValue));

  // bits-ui menulis ke bindable; effect menjaga sinkron dengan nilai parent
  // atau state internal. Referensi props langsung di effect penting agar update
  // eksternal (rerender/binding parent) mengubah thumb.
  let primitiveValue = $state(coerce(isControlled ? value : innerValue));
  $effect(() => {
    primitiveValue = coerce(isControlled ? value : innerValue);
  });

  function handleValueChange(next) {
    const resolved = coerce(next);
    if (isControlled) {
      // Controlled: tulis bindable dulu supaya parent yang bind:value ikut
      // sinkron — tanpa ini tiap drag revert ke nilai parent yang lama.
      value = resolved;
      onValueChange?.(resolved);
      return;
    }
    innerValue = resolved;
    onValueChange?.(resolved);
  }

  const variants = $derived(sliderVariants({ size }));
  // Upstream: textSize = size === "sm" ? "text-xs" : "text-sm" (label, badge,
  // min/max). Sebelumnya selalu text-sm sehingga slider sm kelebihan besar.
  const textSize = $derived(size === 'sm' ? 'text-xs' : 'text-sm');

  /** Format satu nilai thumb untuk badge di bawah thumb. */
  function formatValue(v) {
    if (!format) return v;
    if (typeof format === 'function') return format(v);
    // Kumo's slider values are percentages on a 0–100 scale, while
    // Intl.NumberFormat percent expects a 0–1 fraction.
    const number = format.style === 'percent' ? Number(v) / 100 : Number(v);
    return new Intl.NumberFormat(undefined, format).format(number);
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

  <!-- shell recessed: track background; bits-ui Root jadi control di dalamnya -->
  <div class={cn('bg-kumo-recessed p-[3px] ring ring-kumo-line', variants.shell)}>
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
        <!-- indicator (filled range) HARUS dirender SEBELUM thumb: upstream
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
            variants.indicator,
            sliderType === 'multiple' ? '-ml-2 pl-2' : ''
          )}
        />
        {#each thumbItems as thumb (thumb.index)}
          <BitsSlider.Thumb
            index={thumb.index}
            class={cn(
              'group h-full cursor-grab outline-none',
              'has-focus-visible:ring-2 has-focus-visible:ring-kumo-focus has-focus-visible:outline-hidden',
              'data-disabled:cursor-not-allowed data-dragging:cursor-grabbing',
              variants.thumb
            )}
          >
            <!-- grip indicator di tengah thumb -->
            <span
              aria-hidden="true"
              class="absolute top-1/2 left-1/2 h-1/2 w-0.5 -translate-1/2 rounded-full bg-kumo-contrast/25"
            ></span>
            <!-- value badge di bawah thumb (upstream: top-full mt-[11px]) -->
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
