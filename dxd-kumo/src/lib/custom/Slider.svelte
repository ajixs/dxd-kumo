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

  /** Format satu nilai thumb untuk badge di atas thumb. */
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
  class={cn(variants.track, className)}
  {id}
  aria-label={ariaLabel}
  {...rest}
>
  {#snippet children({ tickItems, thumbItems })}
    {#each thumbItems as thumb (thumb.index)}
      <BitsSlider.Thumb
        index={thumb.index}
        class={cn(
          'absolute rounded-full cursor-grab active:cursor-grabbing',
          'ring-1 ring-kumo-line hover:bg-kumo-hover',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kumo-focus',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          variants.thumb
        )}
      >
        <BitsSlider.ThumbLabel
          index={thumb.index}
          position="top"
          class={cn(
            'rounded bg-kumo-emphasis text-kumo-onEmphasis text-xs font-medium',
            'inline-block px-1.5 py-0.5 -mb-0.5 whitespace-nowrap',
            'focus-visible:outline-none'
          )}
        >
          {formatValue(thumb.value)}
        </BitsSlider.ThumbLabel>
      </BitsSlider.Thumb>
    {/each}
    <span class="relative block w-full overflow-hidden">
      <BitsSlider.Range
        class="absolute inset-y-0 left-0 bg-kumo-brand select-none pointer-events-none"
      />
    </span>
  {/snippet}
</BitsSlider.Root>
