<script>
  // TagInput — 1:1 port of components/tag-input/tag-input.tsx.
  //
  // Creatable multi-value input: values separated by comma/newline, committed
  // on Enter / comma / Tab / blur, multi-value paste merges into the draft at
  // the caret position, duplicates are ignored, validation + maxValues yield feedback.
  import { cn } from '../../utils/cn.js';
  import { inputVariants } from './input-variants.js';
  import { normalizeFieldError, uniqueId } from './field-variants.js';
  import Field from './Field.svelte';
  import FieldContextProbe from './FieldContextProbe.svelte';
  import Button from './Button.svelte';
  import Icon from './Icon.svelte';

  const DEFAULT_LABELS = {
    input: 'Add tag',
    removeValue: (value) => `Remove ${value}`,
    invalidValue: (value) => `"${value}" is not valid.`,
    maxValuesReached: (maxValues) => `Limit of ${maxValues} tags reached.`,
  };

  let {
    value = undefined,
    defaultValue = [],
    onValueChange = undefined,
    validateValue = undefined,
    maxValues = undefined,
    labels = undefined,
    label = undefined,
    labelTooltip = undefined,
    description = undefined,
    error = undefined,
    variant: variantProp = undefined,
    disabled = false,
    readOnly = false,
    name = undefined,
    form = undefined,
    required = undefined,
    className = '',
    class: klass = '',
    placeholder = undefined,
    id = undefined,
    autoComplete = 'off',
    onBlur = undefined,
    onChange = undefined,
    onKeyDown: onKeyDownProp = undefined,
    onPaste: onPasteProp = undefined,
    ...rest
  } = $props();

  const resolvedLabels = $derived.by(() => {
    const l = labels ?? {};
    return {
      input: l.input ?? DEFAULT_LABELS.input,
      removeValue: l.removeValue ?? DEFAULT_LABELS.removeValue,
      invalidValue: l.invalidValue ?? DEFAULT_LABELS.invalidValue,
      maxValuesReached: l.maxValuesReached ?? DEFAULT_LABELS.maxValuesReached,
    };
  });

  // ---- controlled vs uncontrolled ----
  // The flag is captured once; do not use $derived (feedback-interaction pitfall).
  // svelte-ignore state_referenced_locally
  const isControlled = value !== undefined;
  // svelte-ignore state_referenced_locally
  let internalValue = $state.raw(Array.isArray(defaultValue) ? [...defaultValue] : []);
  const values = $derived(isControlled ? (value ?? []) : internalValue);

  let inputValue = $state('');
  let message = $state(undefined);

  const inputId = $derived(id ?? uniqueId('kumo-tag-input'));

  function splitValues(raw) {
    return raw
      .split(/[\n,]+/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  function setValues(nextValue) {
    if (!isControlled) internalValue = nextValue;
    onValueChange?.(nextValue);
  }

  function commit(rawValue) {
    const entries = splitValues(rawValue);
    const nextValues = [...values];
    for (let index = 0; index < entries.length; index += 1) {
      const entry = entries[index];
      if (nextValues.includes(entry)) continue;
      if (maxValues !== undefined && nextValues.length >= maxValues) {
        inputValue = entries.slice(index).join(', ');
        message = resolvedLabels.maxValuesReached(maxValues);
        setValues(nextValues);
        return false;
      }
      if (validateValue && !validateValue(entry, nextValues)) {
        inputValue = entries.slice(index).join(', ');
        message = resolvedLabels.invalidValue(entry);
        setValues(nextValues);
        return false;
      }
      nextValues.push(entry);
    }
    setValues(nextValues);
    inputValue = '';
    message = undefined;
    return true;
  }

  function handleKeyDown(event) {
    onKeyDownProp?.(event);
    if (event.defaultPrevented || readOnly) return;
    // Sync the draft from the DOM for keydown events arriving after native
    // input editing (browser automation and IME can bypass the input binding).
    const draft = syncDraft(event);
    // Enter/Tab/comma during IME composition only confirms the conversion, not a tag.
    if (event.isComposing || event.keyCode === 229) return;
    const currentDraft = event.currentTarget.value;
    if (!currentDraft && event.key === 'Backspace') {
      setValues(values.slice(0, -1));
      return;
    }
    if (!currentDraft || !['Enter', ',', 'Tab'].includes(event.key)) return;
    const didCommit = commit(currentDraft);
    if (event.key !== 'Tab' || didCommit) event.preventDefault();
  }

  function handlePaste(event) {
    onPasteProp?.(event);
    if (event.defaultPrevented || readOnly) return;
    const text = event.clipboardData?.getData('text') ?? '';
    if (!/[\n,]/.test(text)) return;
    event.preventDefault();
    const { selectionStart, selectionEnd } = event.currentTarget;
    const start = selectionStart ?? inputValue.length;
    const end = selectionEnd ?? start;
    commit(inputValue.slice(0, start) + text + inputValue.slice(end));
  }

  function handleInput(event) {
    inputValue = event.currentTarget.value;
    message = undefined;
    onChange?.(event);
  }

  function syncDraft(event) {
    const next = event.currentTarget.value;
    if (next !== inputValue) inputValue = next;
    return next;
  }

  function handleBlur(event) {
    onBlur?.(event);
    if (!event.defaultPrevented && !readOnly) commit(inputValue);
  }

  function handleRemove(item) {
    if (disabled || readOnly) return;
    setValues(values.filter((value) => value !== item));
  }

  const fieldError = $derived(
    normalizeFieldError(error) ?? normalizeFieldError(message),
  );
  const inputVariant = $derived(variantProp ?? (fieldError ? 'error' : 'default'));
  const hasMessageField = $derived(Boolean(label || description || message || error));

  const ariaLabel = $derived(
    rest['aria-label'] ??
      (typeof label === 'string' ? label : resolvedLabels.input),
  );

  const chipClassName =
    'flex w-fit max-w-full shrink-0 items-center gap-2.5 rounded-sm bg-kumo-overlay ring-1 ring-kumo-hairline h-6 py-0 pr-[3px] pl-2 text-sm';

  const controlClass = $derived(
    cn(
      inputVariants({ variant: inputVariant, parentFocusIndicator: true }),
      'flex h-auto min-h-9 flex-wrap items-center gap-x-2 gap-y-1.5 px-2 py-1.5',
      className,
      klass,
    ),
  );

  const inputClass =
    'min-w-32 flex-1 border-0 bg-transparent outline-none px-1 py-0.5';
</script>

{#snippet xIcon()}
  <Icon name="x" size={10} />
{/snippet}

{#snippet control(describedBy)}
  <div class={controlClass}>
    {#each values as item (item)}
      <span class={cn(chipClassName, 'text-kumo-default')}>
        <span class="truncate">{item}</span>
        <Button
          aria-label={resolvedLabels.removeValue(item)}
          icon={xIcon}
          shape="square"
          size="xs"
          variant="ghost"
          disabled={disabled || readOnly}
          onmousedown={(e) => e.preventDefault()}
          onclick={() => handleRemove(item)}
        />
        {#if name}
          <input type="hidden" {name} {form} disabled={disabled} value={item} />
        {/if}
      </span>
    {/each}
    <input
      {...rest}
      id={inputId}
      name={undefined}
      aria-invalid={Boolean(fieldError)}
      aria-label={ariaLabel}
      aria-describedby={describedBy}
      class={inputClass}
      {disabled}
      readOnly={readOnly}
      {form}
      required={required && values.length === 0}
      autoComplete={autoComplete}
      {placeholder}
      value={inputValue}
      onblur={handleBlur}
      oninput={handleInput}
      onkeydown={handleKeyDown}
      onpaste={handlePaste}
    />
  </div>
{/snippet}

{#if hasMessageField}
  <Field
    fieldId={inputId}
    {label}
    {labelTooltip}
    {description}
    error={fieldError}
  >
    <FieldContextProbe>
      {#snippet children({ describedBy })}
        {@render control(describedBy)}
      {/snippet}
    </FieldContextProbe>
  </Field>
{:else}
  {@render control(undefined)}
{/if}