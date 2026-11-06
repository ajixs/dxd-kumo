<script>
  import { getContext } from 'svelte';
  import { Checkbox as BitsCheckbox } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { CHECKBOX_CONTEXT_KEY } from './checkbox-variants.js';

  /**
   * Checkbox.Item — 1:1 port of upstream `CheckboxItem`.
   *
   * Two presentation branches, each transcribed from the rendered live DOM:
   *   - card: choice row with title + description; joined card group renders
   *     items as cells of one shared card (group draws the outer border/ring).
   *   - default: inline checkbox + label.
   *
   * `controlFirst` falls back to an appearance-appropriate default when the
   * group did not set it: card puts the checkbox last (right), default first.
   */
  let {
    variant = 'default',
    appearance: appearanceProp = undefined,
    label,
    description = undefined,
    value = undefined,
    className = undefined,
    class: klass = undefined,
    checked = $bindable(false),
    indeterminate = $bindable(false),
    disabled = false,
    onCheckedChange = undefined,
    name = undefined,
    ...rest
  } = $props();

  const ctx = getContext(CHECKBOX_CONTEXT_KEY);

  $effect.pre(() => {
    if (value !== undefined) ctx?.registerValue(value);
  });

  const groupAppearance = $derived(ctx?.appearance ?? 'default');
  const appearance = $derived(appearanceProp ?? groupAppearance);
  const isCard = $derived(appearance === 'card');
  // Fall back to an appearance-appropriate default when controlFirst is not
  // provided: card puts the checkbox last (right), default puts it first.
  const controlFirst = $derived(ctx?.controlFirst ?? !isCard);
  // Card items in a card group render as cells of one shared card; the group
  // draws the outer border and each cell draws its own dividers.
  const isJoined = $derived(isCard && groupAppearance === 'card' && ctx?.orientation !== null && ctx?.orientation !== undefined);

  const labelClasses = $derived(
    cn(
      isCard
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
                  ctx?.orientation === 'horizontal' &&
                    'odd:border-r [&:last-child:nth-child(odd)]:border-r-0 [&:nth-last-child(2):nth-child(odd)]:border-b-0',
                )
              : 'rounded-lg border border-kumo-hairline has-data-checked:border-kumo-interact',
            controlFirst && 'flex-row-reverse',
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
            'relative m-0 inline-flex items-start gap-2',
            // Control first (default): checkbox before label
            // Label first: label before checkbox using flex-row-reverse
            !controlFirst && 'flex-row-reverse justify-end',
            disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
          ),
      className,
      klass,
    ),
  );

  const controlClasses = $derived(
    cn(
      'relative mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border-0 bg-kumo-base ring',
      isCard
        ? 'focus:ring-kumo-focus focus:outline-hidden focus-visible:ring-2 focus-visible:ring-kumo-brand'
        : 'peer after:absolute after:-inset-x-3 after:-inset-y-2',
      variant === 'error' ? 'ring-kumo-danger' : isCard ? 'ring-kumo-line' : 'ring-kumo-hairline',
      !disabled &&
        (isCard
          ? variant !== 'error' && 'group-hover:ring-kumo-hairline'
          : 'group-hover:ring-kumo-hairline hover:ring-kumo-hairline focus:ring-2 focus:ring-kumo-focus focus-visible:ring-2 focus-visible:ring-kumo-brand'),
      'data-checked:bg-kumo-contrast data-checked:ring-kumo-contrast data-indeterminate:bg-kumo-contrast data-indeterminate:ring-kumo-contrast',
    ),
  );
</script>

<label data-kumo-component="Checkbox" data-kumo-part="item-label" class={labelClasses}>
  {#if isCard}
    <div class="flex min-w-0 flex-1 flex-col gap-0.5">
      <span class="text-base font-medium text-kumo-default">{label}</span>
      {#if description}
        <span class="text-sm text-kumo-subtle">{description}</span>
      {/if}
    </div>
    <BitsCheckbox.Root
      bind:checked
      bind:indeterminate
      {value}
      {disabled}
      {name}
      {onCheckedChange}
      data-kumo-component="Checkbox"
      data-kumo-part="item"
      class={controlClasses}
      {...rest}
    >
      {#snippet child({ props, checked: isChecked, indeterminate: isIndeterminate })}
        <button
          {...props}
          data-checked={isChecked ? '' : undefined}
          data-unchecked={isChecked ? undefined : ''}
          data-indeterminate={isIndeterminate ? '' : undefined}
        >
          <span
            class="flex items-center justify-center text-kumo-inverse"
            class:invisible={!isChecked && !isIndeterminate}
          >
            {#if isIndeterminate}
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 256 256" fill="currentColor"><path d="M216,128a8,8,0,0,1-8,8H48a8,8,0,0,1,0-16H208A8,8,0,0,1,216,128Z"></path></svg>
            {:else}
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"></path></svg>
            {/if}
          </span>
        </button>
      {/snippet}
    </BitsCheckbox.Root>
  {:else}
    <BitsCheckbox.Root
      bind:checked
      bind:indeterminate
      {value}
      {disabled}
      {name}
      {onCheckedChange}
      data-kumo-component="Checkbox"
      data-kumo-part="item"
      class={controlClasses}
      {...rest}
    >
      {#snippet child({ props, checked: isChecked, indeterminate: isIndeterminate })}
        <button
          {...props}
          data-checked={isChecked ? '' : undefined}
          data-unchecked={isChecked ? undefined : ''}
          data-indeterminate={isIndeterminate ? '' : undefined}
        >
          <span
            class="flex items-center justify-center text-kumo-inverse"
            class:invisible={!isChecked && !isIndeterminate}
          >
            {#if isIndeterminate}
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 256 256" fill="currentColor"><path d="M216,128a8,8,0,0,1-8,8H48a8,8,0,0,1,0-16H208A8,8,0,0,1,216,128Z"></path></svg>
            {:else}
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"></path></svg>
            {/if}
          </span>
        </button>
      {/snippet}
    </BitsCheckbox.Root>
    <span class="text-base text-kumo-default">{label}</span>
  {/if}
</label>
