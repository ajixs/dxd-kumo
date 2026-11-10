<script>
  // InlineCopyText — 1:1 port of components/inline-copy-text/inline-copy-text.tsx.
  //
  // Compact, borderless copy control for IDs and other short values displayed
  // inline or inside dense table cells.
  //
  //   - The copy icon appears when the control is hovered or focused. It also
  //     responds to an enclosing unnamed Tailwind `group`, allowing table rows
  //     to reveal the icon when the row is hovered.
  //   - After a successful copy, the icon changes to a checkmark and the copied
  //     message is announced via a screen-reader live region.
  //   - When `children` is a plain string it is used as both the rendered text
  //     and the copied value; for rich content the `value` prop is required.
  import { onDestroy } from 'svelte';
  import { cn } from '../../utils/cn.js';
  import Text from './Text.svelte';
  import { KUMO_INLINE_COPY_TEXT_STYLING, COPIED_FEEDBACK_MS } from './inline-copy-text-variants.js';

  const DEFAULT_COPY_ACTION_LABEL = 'Copy to clipboard';
  const DEFAULT_COPIED_LABEL = 'Copied';

  let {
    children = undefined,
    value = undefined,
    variant = 'mono-secondary',
    size = undefined,
    bold = undefined,
    truncate = true,
    as = 'span',
    className = '',
    class: _class = '',
    onClick = undefined,
    onCopy = undefined,
    labels = undefined,
    ...rest
  } = $props();

  // `children` accepts either a plain string (copied verbatim) or a Svelte 5
  // snippet for rich content (requires the `value` prop).
  const isStringChildren = $derived(typeof children === 'string');
  const childrenString = $derived(isStringChildren ? /** @type {string} */ (children) : '');

  // Svelte can't introspect snippet content, so rich children must always
  // pass `value`. Match upstream: throw when children is not a string and no
  // value is provided.
  const valueToCopy = $derived.by(() => {
    if (!isStringChildren && children && value === undefined) {
      throw new Error(
        'InlineCopyText requires a value prop when children is not a string.',
      );
    }
    return value !== undefined ? value : childrenString;
  });

  const labelCopyAction = $derived(labels?.copyAction ?? DEFAULT_COPY_ACTION_LABEL);
  const labelCopied = $derived(labels?.copied ?? DEFAULT_COPIED_LABEL);

  let copied = $state(false);
  let resetTimeout = null;

  onDestroy(() => {
    if (resetTimeout !== null) {
      clearTimeout(resetTimeout);
      resetTimeout = null;
    }
  });

  async function copyToClipboard() {
    if (resetTimeout !== null) {
      clearTimeout(resetTimeout);
    }
    try {
      await navigator.clipboard.writeText(valueToCopy);
      copied = true;
      resetTimeout = setTimeout(() => {
        copied = false;
        resetTimeout = null;
      }, COPIED_FEEDBACK_MS);
      onCopy?.();
    } catch (error) {
      copied = false;
      console.warn('Clipboard copy failed', error);
    }
  }

  function handleClick(event) {
    onClick?.(event);
    if (!event.defaultPrevented) {
      void copyToClipboard();
    }
  }

  const isMonoVariant = $derived(variant === 'mono' || variant === 'mono-secondary');
  const textHoverClasses = $derived(
    variant === 'mono-secondary'
      ? 'group-hover/inline-copy:text-kumo-default group-focus-visible/inline-copy:text-kumo-default'
      : undefined,
  );

  const rootClass = $derived(
    cn(KUMO_INLINE_COPY_TEXT_STYLING.baseClasses, _class, className),
  );

  const copyIconClass = $derived(
    cn(
      'shrink-0 opacity-0 transition-opacity motion-reduce:transition-none',
      'group-hover/inline-copy:opacity-100 group-focus-visible/inline-copy:opacity-100',
      'group-focus-within:opacity-100 group-hover:opacity-100',
    ),
  );

  // Text props: mono/mono-secondary only accept `size="lg"`, mirroring the
  // upstream `size?: "lg"` narrowing on the monospace variant union.
  const textSize = $derived(isMonoVariant ? (size === 'lg' ? size : undefined) : size);
</script>

<button
  {...rest}
  type="button"
  data-kumo-component="InlineCopyText"
  class={rootClass}
  onclick={handleClick}
  aria-label={copied ? labelCopied : labelCopyAction}
>
  {#if isMonoVariant}
    <Text
      as={as}
      size={textSize ?? undefined}
      truncate={truncate}
      variant={variant}
      class={textHoverClasses}
    >
      {#if isStringChildren}{childrenString}{:else}{@render children?.()}{/if}
    </Text>
  {:else}
    <Text
      as={as}
      bold={bold ?? undefined}
      size={textSize ?? undefined}
      truncate={truncate}
      variant={variant}
      class={textHoverClasses}
    >
      {#if isStringChildren}{childrenString}{:else}{@render children?.()}{/if}
    </Text>
  {/if}

  {#if copied}
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" class="shrink-0">
      <path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z" />
    </svg>
  {:else}
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" class={copyIconClass}>
      <path d="M184,64H96a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8h88a8,8,0,0,0,8-8V72A8,8,0,0,0,184,64Zm-8,144H96V72h80ZM216,40V184a8,8,0,0,1-16,0V40H88a8,8,0,0,1,0-16H200A16,16,0,0,1,216,40Z" />
    </svg>
  {/if}

  <span class="sr-only" aria-live="polite">
    {copied ? labelCopied : ''}
  </span>
</button>
