<script>
  import { Checkbox as BitsCheckbox } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import Label from './Label.svelte';
  import Icon from './Icon.svelte';
  import { checkboxVariants } from './checkbox-variants.js';

  /**
   * Checkbox — 1:1 port of upstream `CheckboxBase`.
   *
   * A single checkbox. When `label` is provided the control is wrapped in a
   * `<label>` so it gets an accessible name through the enclosing-label
   * pattern (upstream FieldBase.Root + FieldBase.Label). Without a label the
   * bare control renders (for use inside other components); a dev-time console
   * warning fires when no accessible name exists at all.
   *
   * bits-ui has no Checkbox.Indicator, so the check/minus icon renders in the
   * `child` snippet from the snippet's own `checked`/`indeterminate` — the
   * equivalent of Base UI's `<Checkbox.Indicator keepMounted>`.
   */
  let {
    variant = 'default',
    label = undefined,
    labelTooltip = undefined,
    controlFirst = true,
    checked = $bindable(false),
    indeterminate = $bindable(false),
    disabled = false,
    onCheckedChange = undefined,
    name = undefined,
    required = false,
    className = undefined,
    class: klass = undefined,
    ...rest
  } = $props();

  // A11y enforcement: warn in dev if no accessible name provided.
  $effect.pre(() => {
    if (!label && !rest['aria-label'] && !rest['aria-labelledby']) {
      console.warn(
        '[Kumo Checkbox]: Checkbox must have an accessible name. Provide either:\n' +
          "  - label prop: <Checkbox label='Accept terms' />\n" +
          "  - aria-label: <Checkbox aria-label='Select item' />\n" +
          '  - aria-labelledby for custom label association\n' +
          '  Note: When used inside Checkbox.Group, label is optional',
      );
    }
  });

  const variantClasses = $derived(checkboxVariants({ variant }));

  const controlClasses = $derived(
    cn(
      'relative flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border-0 bg-kumo-base ring after:absolute after:-inset-x-3 after:-inset-y-2 focus:outline-hidden',
      label && 'mt-0.5',
      variant === 'error' ? 'ring-kumo-danger' : 'ring-kumo-hairline',
      !disabled &&
        'hover:ring-kumo-hairline focus:ring-2 focus:ring-kumo-focus focus-visible:ring-2 focus-visible:ring-kumo-brand',
      'data-checked:bg-kumo-contrast data-checked:ring-kumo-contrast data-indeterminate:bg-kumo-contrast data-indeterminate:ring-kumo-contrast',
      disabled && 'cursor-not-allowed opacity-50',
      className,
      klass,
    ),
  );
</script>

{#if !label}
  <BitsCheckbox.Root
    bind:checked
    bind:indeterminate
    {disabled}
    {required}
    {name}
    {onCheckedChange}
    data-kumo-component="Checkbox"
    data-kumo-part="item"
    class={controlClasses}
    {...rest}
  >
    {#snippet child({ props, checked, indeterminate })}
      <button
        {...props}
        data-checked={checked ? '' : undefined}
        data-unchecked={checked ? undefined : ''}
        data-indeterminate={indeterminate ? '' : undefined}
      >
        <span
          class="flex items-center justify-center text-kumo-inverse"
          class:invisible={!checked && !indeterminate}
        >
          {#if indeterminate}
            <Icon name="minus" size={12} />
          {:else}
            <Icon name="check" size={12} />
          {/if}
        </span>
      </button>
    {/snippet}
  </BitsCheckbox.Root>
{:else}
  <label
    data-kumo-component="Checkbox"
    data-kumo-part="item-label"
    class={cn(
      '!m-0 inline-flex !min-h-0 items-start gap-2 !text-base',
      controlFirst ? 'flex-row' : 'flex-row-reverse justify-end',
      disabled ? 'cursor-not-allowed' : 'cursor-pointer',
      variantClasses,
      klass,
    )}
  >
    <BitsCheckbox.Root
      bind:checked
      bind:indeterminate
      {disabled}
      {required}
      {name}
      {onCheckedChange}
      data-kumo-component="Checkbox"
      data-kumo-part="item"
      class={controlClasses}
      {...rest}
    >
      {#snippet child({ props, checked, indeterminate })}
        <button
          {...props}
          data-checked={checked ? '' : undefined}
          data-unchecked={checked ? undefined : ''}
          data-indeterminate={indeterminate ? '' : undefined}
        >
          <span
            class="flex items-center justify-center text-kumo-inverse"
            class:invisible={!checked && !indeterminate}
          >
            {#if indeterminate}
              <Icon name="minus" size={12} />
            {:else}
              <Icon name="check" size={12} />
            {/if}
          </span>
        </button>
      {/snippet}
    </BitsCheckbox.Root>
    <Label showOptional={false} tooltip={labelTooltip} asContent>
      <!-- `label` is `string | Snippet`. A bare `{label}` renders a snippet
           FUNCTION as its source text instead of calling it, which is what
           produced "the snippet code stringified" for a rich label. Field
           already branches this way. -->
      {#if typeof label === 'function'}
        {@render label()}
      {:else}
        {label}
      {/if}
    </Label>
  </label>
{/if}
