<script>
  // SensitiveInput — 1:1 port of components/sensitive-input/sensitive-input.tsx.
  //
  // Password/secret input that masks the value by default and reveals it
  // on click. Includes a copy-to-clipboard button shown on hover.
  //
  // Mode (upstream: type Mode = "masked" | "revealed" | "empty"):
  //   masked   — has a value, input type=password, readOnly, bullets overlay,
  //              active copy/paste protection trigger
  //   revealed — value visible, input type=text & editable
  //   empty    — no value, editable input type=password
  import { tick, untrack } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import { inputVariants } from './input-variants.js';
  import { normalizeFieldError, uniqueId } from './field-variants.js';
  import { useCopyFeedback } from './use-copy-feedback.svelte.js';
  import Field from './Field.svelte';
  import Icon from './Icon.svelte';

  let {
    value = undefined,
    defaultValue = '',
    onChange = undefined,
    onValueChange = undefined,
    onCopy = undefined,
    size = 'base',
    variant: variantProp = undefined,
    disabled = false,
    readOnly = false,
    id = undefined,
    autoComplete = 'off',
    class: klass = '',
    className = '',
    label = undefined,
    labelTooltip = undefined,
    description = undefined,
    error = undefined,
    required = undefined,
    ...inputProps
  } = $props();

  // Deprecation warning for variant="error" (upstream: dev only).
  if (import.meta.env?.DEV && variantProp === 'error') {
    console.warn(
      '[Kumo SensitiveInput]: variant="error" is deprecated. ' +
        'Error styling is now automatically applied when the `error` prop is truthy. ' +
        'Simply remove the variant prop and pass an error message instead.',
    );
  }

  // Auto-apply error styling when `error` is truthy; an explicit variant wins
  // (backward compatibility) — parity upstream.
  const variant = $derived(variantProp ?? (error ? 'error' : 'default'));

  // aria-label only from a string label (a ReactNode can't be an aria-label).
  const ariaLabelFallback = $derived(typeof label === 'string' ? label : 'Sensitive value');

  // ---- controlled vs uncontrolled ----
  // Snapshot the flag once at init; do not use $derived (pitfall: the first
  // interaction flips the flag and every later click reverts).
  // svelte-ignore state_referenced_locally
  const isControlled = value !== undefined;
  let internalValue = $state.raw(defaultValue);

  const currentValue = $derived(isControlled ? (value ?? '') : internalValue);

  // Mode (upstream: type Mode = "masked" | "revealed" | "empty")
  const hasValue = $derived(currentValue.length > 0);
  // Initialize mode from the effective initial value (controlled or defaultValue),
  // parity upstream: useState(() => hasValue ? "masked" : "empty").
  let mode = $state(untrack(() => (currentValue.length > 0 ? 'masked' : 'empty')));

  // Sync mode when the value changes externally: losing the value while masked → empty.
  let prevHasValue = untrack(() => currentValue.length > 0);
  $effect(() => {
    const hv = hasValue;
    if (prevHasValue !== hv) {
      prevHasValue = hv;
      if (!hv && untrack(() => mode) === 'masked') mode = 'empty';
    }
  });

  const copyFeedback = useCopyFeedback();
  const copied = $derived(copyFeedback.copied);
  const runCopy = copyFeedback.runCopy;

  let inputEl = $state(null);
  let containerEl = $state(null);

  const liveRegionId = uniqueId('kumo-sensitive-live');
  const inputId = id ?? uniqueId('kumo-sensitive-input');
  const maskedInstructionId = uniqueId('kumo-sensitive-instruction');

  async function copyToClipboard(event) {
    event.stopPropagation();
    const text = currentValue;
    const didCopy = await runCopy(
      async (isCurrent) => {
        try {
          if (
            typeof navigator !== 'undefined' &&
            navigator.clipboard &&
            typeof navigator.clipboard.writeText === 'function'
          ) {
            await navigator.clipboard.writeText(text);
            return;
          }
        } catch {
          // Fall through to the manual fallback.
        }

        if (!isCurrent()) return;

        if (typeof document === 'undefined') {
          throw new Error('Clipboard API is unavailable');
        }

        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'absolute';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        const selection = document.getSelection();
        const previousRange = selection?.rangeCount ? selection.getRangeAt(0) : null;
        textarea.select();
        try {
          if (!document.execCommand('copy')) {
            throw new Error('Copy command was not accepted');
          }
        } finally {
          document.body.removeChild(textarea);
          if (previousRange) {
            selection?.removeAllRanges();
            selection?.addRange(previousRange);
          }
        }
      },
      (err) => console.warn('Clipboard copy failed', err),
    );

    if (didCopy) onCopy?.();
  }

  function handleContainerClick(event) {
    if (disabled) return;
    // Ignore clicks originating outside (e.g. a label click focusing the input):
    // a label click triggers a click on the input but its coordinates fall outside the container.
    if (containerEl) {
      const rect = containerEl.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!inside) return;
    }
    if (mode === 'masked' && hasValue) {
      mode = 'revealed';
      if (!readOnly) setTimeout(() => inputEl?.focus(), 0);
    }
  }

  function handleToggleVisibility(event) {
    event.stopPropagation();
    if (mode === 'revealed') {
      mode = 'masked';
    } else if (mode === 'empty' && hasValue) {
      mode = 'revealed';
    }
  }

  function handleChange(event) {
    const newValue = event.currentTarget.value;
    if (!isControlled) internalValue = newValue;
    // Typing in the empty field: show as type=text (not password).
    if (mode === 'empty' && newValue.length > 0) mode = 'revealed';
    onChange?.(event);
    onValueChange?.(newValue);
  }

  function handleBlur(event) {
    // Don't mask when focus moves to a button inside the container (copy/eye).
    if (containerEl && event.relatedTarget instanceof Node && containerEl.contains(event.relatedTarget)) {
      return;
    }
    if (hasValue) mode = 'masked';
  }

  function handleContainerKeyDown(event) {
    if (disabled) return;
    if (mode === 'masked' && hasValue) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        mode = 'revealed';
        if (!readOnly) setTimeout(() => inputEl?.focus(), 0);
      }
    }
  }

  function handleInputKeyDown(event) {
    if (mode === 'revealed' && event.key === 'Escape') {
      mode = 'masked';
      // Move focus to the container to avoid a focus trap
      // (the input becomes tabIndex=-1 while masked).
      setTimeout(() => containerEl?.focus(), 0);
    }
  }

  const isMaskedWithValue = $derived(mode === 'masked' && hasValue);
  const showEyeButton = $derived(!disabled && (mode === 'revealed' || (mode === 'empty' && hasValue)));

  // Icon size follows the input size.
  const iconSizeClass = $derived(size === 'xs' || size === 'sm' ? 'size-3' : 'size-4');

  const containerClasses = $derived(
    cn(
      inputVariants({ size, variant, parentFocusIndicator: true }),
      'group/container relative flex w-full items-center',
      // Native browser outline on the container while the child input is focused.
      'focus-within:outline-2 focus-within:outline-kumo-focus',
      isMaskedWithValue && !disabled && 'cursor-pointer',
      disabled && 'cursor-not-allowed',
      klass,
      className,
    ),
  );

  const inputClasses = $derived(
    cn(
      'kumo-input-placeholder w-full border-0 bg-transparent p-0 text-kumo-default ring-0 outline-none disabled:cursor-not-allowed disabled:text-kumo-subtle',
      size === 'xs' && 'pr-5',
      size === 'sm' && 'pr-6',
      size === 'base' && 'pr-8',
      size === 'lg' && 'pr-10',
      isMaskedWithValue && 'pointer-events-none text-transparent',
    ),
  );

  const overlayClasses = $derived(
    cn(
      'pointer-events-none absolute inset-y-0 left-0 flex items-center overflow-hidden select-none',
      // Match the input's padding-right (space for the icon).
      size === 'xs' && 'right-5',
      size === 'sm' && 'right-6',
      size === 'base' && 'right-8',
      size === 'lg' && 'right-10',
      // Match the padding from inputVariants.
      size === 'xs' && 'px-1.5',
      size === 'sm' && 'px-2',
      size === 'base' && 'px-3',
      size === 'lg' && 'px-4',
      // Hide when not masked.
      !isMaskedWithValue && 'invisible',
      // While masked: enable pointer events.
      isMaskedWithValue && 'pointer-events-auto',
      'text-kumo-default',
      'group/mask',
    ),
  );

  const eyeButtonClasses = $derived(
    cn(
      'absolute top-1/2 right-0 -translate-y-1/2 cursor-pointer text-kumo-subtle hover:text-kumo-default focus:text-kumo-default focus:ring-kumo-focus/50 focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-kumo-brand',
      // Defensive styles against global CSS pollution (e.g. button { background: gray }).
      'm-0 inline-flex h-auto min-h-0 items-center justify-center border-none bg-transparent p-0 shadow-none',
      // Match the padding-right from inputVariants.
      size === 'xs' && 'right-1.5',
      size === 'sm' && 'right-2',
      size === 'base' && 'right-3',
      size === 'lg' && 'right-4',
      iconSizeClass,
      !showEyeButton && 'pointer-events-none opacity-0',
    ),
  );

  const copyButtonClasses = cn(
    'absolute -top-px right-2 -translate-y-full cursor-pointer rounded-t-md bg-kumo-brand px-2 py-0.5 text-xs text-white opacity-0 transition-opacity group-focus-within/container:opacity-100 group-hover/container:opacity-100 hover:brightness-120 focus:ring-kumo-focus/50 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-kumo-brand',
    // Defensive styles against global CSS pollution.
    'm-0 h-auto min-h-0 border-none shadow-none',
  );
</script>

{#snippet containerContent()}
  <!-- Input — defines the width, always rendered (upstream sensitive-input.tsx:339). -->
  <input
    bind:this={inputEl}
    id={inputId}
    type={mode === 'revealed' ? 'text' : 'password'}
    value={currentValue}
    oninput={handleChange}
    onblur={handleBlur}
    onkeydown={handleInputKeyDown}
    {disabled}
    readOnly={readOnly || isMaskedWithValue}
    {autoComplete}
    tabindex={isMaskedWithValue ? -1 : 0}
    class={inputClasses}
    aria-hidden={isMaskedWithValue}
    {...inputProps}
  />

  <!-- Mask overlay — absolute, does not affect layout (upstream:363-405). -->
  <span class={overlayClasses} aria-hidden="true">
    <!-- Both texts render stacked; visibility is swapped on hover to
         avoid a layout shift. -->
    <span class="relative">
      <span class={cn(isMaskedWithValue && !disabled && 'group-focus-within/container:invisible group-hover/mask:invisible')}>
        ••••••••
      </span>
      {#if isMaskedWithValue && !disabled}
        <span class="invisible absolute top-0 left-0 whitespace-nowrap text-kumo-subtle group-focus-within/container:visible group-hover/mask:visible">
          Click to reveal
        </span>
      {/if}
    </span>
  </span>

  <!-- Eye button — absolute on the right (upstream:408-434). -->
  <button
    type="button"
    data-kumo-component="SensitiveInput"
    data-kumo-part="toggle-visibility"
    onclick={handleToggleVisibility}
    onkeydown={(e) => e.stopPropagation()}
    aria-label={mode === 'revealed' ? 'Hide value' : 'Reveal value'}
    tabindex={showEyeButton ? 0 : -1}
    class={eyeButtonClasses}
  >
    <Icon name={mode === 'revealed' ? 'eye-slash' : 'eye'} size="100%" class="size-full" />
  </button>

  <!-- Copy tab — appears on hover/focus at the top right (hidden while disabled).
       upstream:437-453 -->
  {#if hasValue && !disabled}
    <button
      type="button"
      data-kumo-component="SensitiveInput"
      data-kumo-part="copy"
      onclick={copyToClipboard}
      onkeydown={(e) => e.stopPropagation()}
      aria-label={copied ? 'Copied' : 'Copy to clipboard'}
      class={copyButtonClasses}
    >
      {copied ? 'Copied' : 'Copy'}
    </button>
  {/if}
{/snippet}

{#snippet inputCore()}
  <div>
    {#if isMaskedWithValue}
      <div
        bind:this={containerEl}
        role="button"
        data-kumo-component="SensitiveInput"
        data-kumo-part="masked-container"
        tabindex={disabled ? -1 : 0}
        class={containerClasses}
        onclick={handleContainerClick}
        onkeydown={handleContainerKeyDown}
        aria-label={`${ariaLabelFallback}, masked.`}
        aria-describedby={`${maskedInstructionId} ${liveRegionId}`}
        aria-disabled={disabled}
      >
        {@render containerContent()}
      </div>
    {:else}
      <div bind:this={containerEl} class={containerClasses}>
        {@render containerContent()}
      </div>
    {/if}
    {#if isMaskedWithValue}
      <span id={maskedInstructionId} class="sr-only">Click or press Enter to reveal.</span>
    {/if}
    <span id={liveRegionId} class="sr-only" aria-live="polite">
      {mode === 'masked' && hasValue ? 'Value hidden' : ''}
      {copied ? 'Copied to clipboard' : ''}
    </span>
  </div>
{/snippet}

{#if label}
  <Field
    fieldId={inputId}
    {label}
    {required}
    {labelTooltip}
    {description}
    error={normalizeFieldError(error)}
  >
    {@render inputCore()}
  </Field>
{:else}
  {@render inputCore()}
{/if}
