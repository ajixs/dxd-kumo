<script>
  // DatePicker — 1:1 port dari components/date-picker/date-picker.tsx.
  //
  // Upstream membungkus `react-day-picker`; versi Svelte ini engine kalender
  // sendiri (tanpa dependensi) dengan DOM structure + class yang identik,
  // sehingga semua styling upstream (band range di td, day button via
  // `[td[data-day]...]_&`, dsb.) bekerja tanpa perubahan.
  //
  // Konvensi naming upstream dipertahankan: `selected` + `onChange`
  // (bukan onSelect) — mode: "single" | "multiple" | "range".
  import { cn } from '../../utils/cn.js';
  import { buttonVariants } from './button-variants.js';
  import Icon from './Icon.svelte';
  import {
    startOfDay,
    addMonths,
    addDays,
    diffInDays,
    isSameDay,
    isDateDisabled,
    isBetweenDays,
    yearsBetween,
    getMonthMatrix,
  } from './date-utils.js';

  let {
    /** "single" | "multiple" | "range" — required */
    mode,
    selected = $bindable(undefined),
    onChange = undefined,
    /** Bulan yang ditampilkan (controlled); bind:onMonthChange via callback. */
    month = $bindable(undefined),
    onMonthChange = undefined,
    defaultMonth = undefined,
    numberOfMonths = 1,
    showOutsideDays = undefined,
    fixedWeeks = false,
    disabled = undefined,
    /** Range mode: jumlah hari minimum/maksimum dalam range. */
    min = undefined,
    /** Range mode: jumlah hari maksimum. Multiple mode: jumlah tanggal maksimum. */
    max = undefined,
    startMonth = undefined,
    endMonth = undefined,
    captionLayout = 'label',
    navLayout = undefined,
    /** Snippet di bawah kalender, mis. info usage limit. */
    footer = undefined,
    /** Intl locale, mis. "id" atau "en-US". Default mengikuti runtime. */
    locale = undefined,
    weekStartsOn = 0,
    className = '',
    class: klass = '',
    ...rest
  } = $props();

  const today = startOfDay(new Date());

  // ---------------------------------------------------------------- state

  let currentMonth = $state(startOfDay(month ?? defaultMonth ?? today));
  $effect(() => {
    if (month) currentMonth = startOfDay(month);
  });

  function goTo(next) {
    currentMonth = startOfDay(next);
    month = currentMonth;
    onMonthChange?.(currentMonth);
  }

  const hasDropdowns = $derived(String(captionLayout).startsWith('dropdown'));
  const hasNavAround = $derived(navLayout === 'around');
  const outsideVisible = $derived(showOutsideDays ?? numberOfMonths === 1);

  // Tanggal aktif untuk preview range saat hover.
  let hovered = $state(undefined);

  const intl = (opts) => new Intl.DateTimeFormat(locale ?? undefined, opts);

  const monthsData = $derived.by(() => {
    const out = [];
    for (let i = 0; i < numberOfMonths; i++) {
      const first = addMonths(currentMonth, i);
      out.push({
        date: first,
        year: first.getFullYear(),
        month: first.getMonth(),
        caption: intl({ month: 'long', year: 'numeric' }).format(first),
        weeks: getMonthMatrix(first.getFullYear(), first.getMonth(), { weekStartsOn, fixedWeeks }),
      });
    }
    return out;
  });

  const weekdayLabels = $derived.by(() => {
    // 2024-09-01 adalah hari Minggu.
    const fmt = intl({ weekday: 'narrow' });
    return Array.from({ length: 7 }, (_, i) => fmt.format(addDays(new Date(2024, 8, 1), (i + weekStartsOn) % 7)));
  });

  // ---------------------------------------------------------------- helpers

  const monthBounds = (date) => {
    if (startMonth && date < startOfDay(startMonth)) return false;
    if (endMonth && date > endOfDay(endMonth)) return false;
    return true;
  };
  const endOfDay = (d) => {
    const x = startOfDay(d);
    x.setHours(23, 59, 59, 999);
    return x;
  };

  const monthStartBound = $derived(startMonth ? startOfDay(startMonth) : undefined);
  const monthEndBound = $derived(endMonth ? endOfDay(endMonth) : undefined);

  /** Bulan sebelum/next masih dalam bound startMonth/endMonth? */
  const canGoPrev = $derived(!monthStartBound || addMonths(currentMonth, -1) >= startOfDay(monthStartBound));
  const canGoNext = $derived(
    !monthEndBound ||
      addMonths(currentMonth, numberOfMonths) <=
        endOfDay(monthEndBound)
  );

  const years = $derived.by(() => {
    const base = currentMonth.getFullYear();
    if (!startMonth && !endMonth) {
      return Array.from({ length: 21 }, (_, i) => base - 10 + i);
    }
    return yearsBetween(startMonth, endMonth, base);
  });

  /** Range efektif: {from, to} dari selected, atau preview hover. */
  const rangeActive = $derived.by(() => {
    if (mode !== 'range' || !selected?.from) return undefined;
    return { from: selected.from, to: selected.to ?? hovered };
  });

  function isSelected(date) {
    if (!selected) return false;
    if (mode === 'single') return isSameDay(selected, date);
    if (mode === 'multiple') return selected.some((d) => isSameDay(d, date));
    if (mode === 'range') {
      const from = rangeActive?.from;
      const to = rangeActive.to;
      return from && to ? isBetweenDays(date, from, to) : isSameDay(from, date);
    }
    return false;
  }

  function isDisabled(date) {
    let base = isDateDisabled(date, disabled);
    // Multiple: batas jumlah pilihan.
    if (mode === 'multiple' && max != null && Array.isArray(selected)) {
      if (selected.length >= max && !selected.some((d) => isSameDay(d, date))) base = true;
    }
    // Range: kunci hari di luar rentang min/max saat titik awal sudah dipilih.
    if (mode === 'range' && (min != null || max != null)) {
      const from = selected?.from;
      if (from && !selected?.to && date >= from) {
        const len = diffInDays(from, date) + 1;
        if (min != null && len < min) base = true;
        if (max != null && len > max) base = true;
      }
    }
    return base;
  }

  function handleClick(date) {
    if (isDisabled(date)) return;
    let next;
    if (mode === 'single') {
      next = date;
    } else if (mode === 'multiple') {
      const exists = (selected ?? []).some((d) => isSameDay(d, date));
      next = exists ? (selected ?? []).filter((d) => !isSameDay(d, date)) : [...(selected ?? []), date];
    } else if (mode === 'range') {
      const from = selected?.from;
      const to = selected?.to;
      if (!from || (from && to)) next = { from: date, to: undefined };
      else if (date < from) next = { from: date, to: undefined };
      else next = { from, to: date };
    }
    selected = next;
    onChange?.(next);
  }

  // ---------------------------------------------------------------- render

  const navButtonClass = cn(
    buttonVariants({ variant: 'ghost', shape: 'square' }),
    'size-(--cell-size) rounded-md aria-disabled:cursor-not-allowed aria-disabled:opacity-50'
  );

  const dayButtonClass = cn(
    'flex size-(--cell-size) items-center justify-center rounded-md text-base text-kumo-default tabular-nums transition-colors outline-none',
    'cursor-pointer hover:bg-kumo-tint',
    'focus-visible:relative focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-kumo-brand',
    '[td[data-day][data-disabled]_&]:cursor-not-allowed [td[data-day][data-disabled]_&]:text-kumo-inactive [td[data-day][data-disabled]_&]:hover:bg-transparent',
    '[td[data-day][data-outside]:not([data-selected])_&]:text-kumo-inactive',
    '[td[data-day][data-today]:not([data-selected],[data-outside])_&]:font-semibold [td[data-day][data-today]:not([data-selected],[data-outside],[data-disabled])_&]:text-kumo-link',
    '[td[data-day][data-selected]:not([data-range-middle])_&]:bg-kumo-contrast [td[data-day][data-selected]:not([data-range-middle])_&]:text-kumo-inverse [td[data-day][data-selected]:not([data-range-middle])_&]:hover:bg-kumo-contrast',
    '[td[data-day][data-range-middle]:not([data-disabled])_&]:hover:bg-kumo-interact',
    '[td[data-day][data-range-start]:not([data-range-end],:last-of-type)_&]:rounded-e-none',
    '[td[data-day][data-range-end]:not([data-range-start],:first-of-type)_&]:rounded-s-none'
  );
</script>

<div
  class={cn(
    'w-fit rounded-xl bg-kumo-base text-sm select-none [--cell-size:--spacing(8)] [--cell-width:--spacing(9)]',
    className,
    klass
  )}
  data-kumo-component="DatePicker"
  {...rest}
>
  <div class="relative isolate flex flex-col gap-4 sm:flex-row">
    {#each monthsData as m, mi}
      <div class="flex flex-col gap-3 {navLayout ? 'relative' : ''}" data-kumo-part="month">
        {#if hasNavAround}
        {:else}
          <div
            class="absolute end-0.5 top-0 z-1 flex items-center gap-1 rtl:[&_svg]:rotate-180"
            data-kumo-part="nav"
          >
            <button
              type="button"
              class={navButtonClass}
              aria-label="Previous month"
              aria-disabled={!canGoPrev}
              disabled={!canGoPrev}
              onclick={() => goTo(addMonths(currentMonth, -1))}
            >
              <Icon name="caret-left" size={16} />
            </button>
            <button
              type="button"
              class={navButtonClass}
              aria-label="Next month"
              aria-disabled={!canGoNext}
              disabled={!canGoNext}
              onclick={() => goTo(addMonths(currentMonth, 1))}
            >
              <Icon name="caret-right" size={16} />
            </button>
          </div>
        {/if}
        <div
          class="flex h-(--cell-size) items-center px-0.5 {hasNavAround ? 'justify-center px-(--cell-size)' : ''}"
          data-kumo-part="month_caption"
        >
          {#if hasDropdowns}
            <div class="flex items-center gap-1.5">
              <select
                class="text-base font-medium text-kumo-default flex h-7 items-center gap-1 rounded-md ps-2 pe-1 appearance-none bg-transparent cursor-pointer relative z-1 [&>svg]:text-kumo-subtle"
                aria-label="Select month"
                value={m.month}
                onchange={(e) => goTo(new Date(m.year, Number(e.currentTarget.value), 1))}
              >
                {#each Array.from({ length: 12 }, (_, i) => i) as i}
                  <option value={i}>
                    {new Intl.DateTimeFormat(locale ?? undefined, { month: 'long' }).format(new Date(m.year, i, 1))}
                  </option>
                {/each}
              </select>
              <select
                class="text-base font-medium text-kumo-default flex h-7 items-center gap-1 rounded-md ps-2 pe-1 appearance-none bg-transparent cursor-pointer relative z-1 [&>svg]:text-kumo-subtle"
                aria-label="Select year"
                value={m.year}
                onchange={(e) => goTo(new Date(Number(e.currentTarget.value), m.month, 1))}
              >
                {#each years as y}
                  <option value={y}>{y}</option>
                {/each}
              </select>
            </div>
          {:else}
            <span class="text-base font-medium text-kumo-default" data-kumo-part="caption_label">
              {m.caption}
            </span>
          {/if}
        </div>
        {#if hasNavAround}
          <button
            type="button"
            class="{navButtonClass} absolute start-0.5 top-0 z-1"
            aria-label="Previous month"
            aria-disabled={!canGoPrev}
            disabled={!canGoPrev}
            onclick={() => goTo(addMonths(currentMonth, -1))}
          >
            <Icon name="caret-left" size={16} />
          </button>
          <button
            type="button"
            class="{navButtonClass} absolute end-0.5 top-0 z-1"
            aria-label="Next month"
            aria-disabled={!canGoNext}
            disabled={!canGoNext}
            onclick={() => goTo(addMonths(currentMonth, 1))}
          >
            <Icon name="caret-right" size={16} />
          </button>
        {/if}
        <table class="border-collapse" data-kumo-part="month_grid">
          <thead>
            <tr class="flex">
              {#each weekdayLabels as wd, i}
                <th class="flex h-5 w-(--cell-width) items-center justify-center text-xs font-normal text-kumo-subtle" aria-hidden="true">
                  {wd}
                </th>
              {/each}
            </tr>
          </thead>
          <tbody>
            {#each m.weeks as week}
              <tr class="mt-2 flex">
                {#each week as date}
                  {@const outside = date.getMonth() !== m.month}
                  {#if outside && !outsideVisible}
                    <td
                      class="relative flex h-(--cell-size) w-(--cell-width) justify-center p-0 text-center"
                      aria-hidden="true"
                    ></td>
                  {:else}
                    {@const selected = isSelected(date)}
                    {@const disabledDay = isDisabled(date)}
                    {@const from = rangeActive?.from}
                    {@const to = rangeActive?.to}
                    {@const inRange = from && to ? isBetweenDays(date, from, to) : false}
                    {@const isStart = Boolean(inRange && isSameDay(date, from))}
                    {@const isEnd = Boolean(inRange && isSameDay(date, to))}
                    {@const isMiddle = Boolean(inRange && !isStart && !isEnd)}
                    <td
                      class="relative flex h-(--cell-size) w-(--cell-width) justify-center p-0 text-center data-selected:first-of-type:rounded-s-md data-selected:last-of-type:rounded-e-md data-range-start:data-range-end:bg-none {inRange ? (isStart && isEnd ? 'bg-none' : isStart ? 'bg-linear-to-r from-transparent from-50% to-kumo-fill to-50% last-of-type:bg-none rtl:bg-linear-to-l' : isEnd ? 'bg-linear-to-l from-transparent from-50% to-kumo-fill to-50% first-of-type:bg-none rtl:bg-linear-to-r' : 'bg-kumo-fill') : ''}"
                      data-day
                      data-selected={selected ? 'true' : undefined}
                      data-today={isSameDay(date, today) ? 'true' : undefined}
                      data-outside={outside ? 'true' : undefined}
                      data-disabled={disabledDay ? 'true' : undefined}
                      data-range-start={isStart ? 'true' : undefined}
                      data-range-middle={isMiddle ? 'true' : undefined}
                      data-range-end={isEnd ? 'true' : undefined}
                    >
                      <button
                        type="button"
                        class={dayButtonClass}
                        aria-selected={selected ? 'true' : undefined}
                        aria-disabled={disabledDay ? 'true' : undefined}
                        aria-label={intl({ dateStyle: 'full' }).format(date)}
                        onclick={() => handleClick(date)}
                        onpointerenter={() => (hovered = mode === 'range' && selected?.from && !selected?.to ? date : undefined)}
                        onfocus={() => (hovered = mode === 'range' && selected?.from && !selected?.to ? date : undefined)}
                        onblur={() => (hovered = undefined)}
                      >
                        {date.getDate()}
                      </button>
                    </td>
                  {/if}
                {/each}
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {/each}
    {#if footer}
      <div class="w-0 min-w-full pt-3" data-kumo-part="footer">
        {@render footer()}
      </div>
    {/if}
  </div>
</div>
