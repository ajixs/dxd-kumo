<script>
  // ClipboardText — 1:1 port of components/clipboard-text/clipboard-text.tsx.
  //
  // Read-only text field with a one-click copy-to-clipboard button.
  //   - Non-tooltip mode: crossfades the copy icon into a check icon and
  //     announces "Copied" in a screen-reader live region; the feedback window
  //     is a single timer that is re-armed on every click.
  //   - Tooltip mode: hover shows a "Copy" tooltip; click shows a small anchored
  //     "Copied!" toast next to the button, bumping it (replay animation) on each
  //     re-click. bits-ui has no toast primitive, so the anchored toast is
  //     implemented inline (positioned above the copy button).
  import { onDestroy } from 'svelte';
  import { Tooltip } from 'bits-ui';
  import { cn } from '../../utils/cn.js';
  import { buttonVariants } from './button-variants.js';
  import { inputVariants } from './input-variants.js';
  import {
    clipboardTextVariants,
    KUMO_CLIPBOARD_TEXT_VARIANTS,
    KUMO_CLIPBOARD_TEXT_DEFAULT_VARIANTS,
    KUMO_CLIPBOARD_TEXT_ANIMATIONS,
    COPIED_FEEDBACK_MS,
  } from './clipboard-text-variants.js';
  import { resolveVariant } from '../../utils/resolve-variant.js';

  let {
    text,
    textToCopy = undefined,
    masked = false,
    className = '',
    size = KUMO_CLIPBOARD_TEXT_DEFAULT_VARIANTS.size,
    onCopy = undefined,
    tooltip = undefined,
    labels = undefined,
    class: _class,
    ...rest
  } = $props();

  const sizeConfig = $derived(
    resolveVariant(
      KUMO_CLIPBOARD_TEXT_VARIANTS.size,
      size,
      KUMO_CLIPBOARD_TEXT_DEFAULT_VARIANTS.size,
    ),
  );

  const labelCopy = $derived(labels?.copyAction ?? 'Copy to clipboard');
  const labelReveal = $derived(labels?.revealAction ?? 'Reveal value');
  const labelHide = $derived(labels?.hideAction ?? 'Hide value');

  const tooltipText = $derived(tooltip?.text ?? 'Copy');
  const copiedText = $derived(tooltip?.copiedText ?? 'Copied');
  const tooltipSide = $derived(tooltip?.side ?? 'top');

  let copied = $state(false);
  let revealed = $state(false);

  // Anchored toast state (tooltip mode only).
  let toastVisible = $state(false);
  let toastBump = $state(0);
  let copyButtonElement;

  // The toast lives in <body> (the field clips its own overflow), so it must be
  // positioned against the copy button from the document, not from the field.
  function positionToast(node) {
    document.body.appendChild(node);
    const update = () => {
      if (!copyButtonElement) return;
      const anchor = copyButtonElement.getBoundingClientRect();
      const rect = node.getBoundingClientRect();
      const side = tooltipSide;
      let left = anchor.left + (anchor.width - rect.width) / 2;
      let top = anchor.top - rect.height - 8;
      if (side === 'bottom') top = anchor.bottom + 8;
      if (side === 'left' || side === 'right') {
        left = side === 'left' ? anchor.left - rect.width - 8 : anchor.right + 8;
        top = anchor.top + (anchor.height - rect.height) / 2;
      }
      node.style.left = `${Math.max(4, Math.min(left, window.innerWidth - rect.width - 4))}px`;
      node.style.top = `${Math.max(4, Math.min(top, window.innerHeight - rect.height - 4))}px`;
      node.dataset.side = side;
    };
    const observer = new ResizeObserver(update);
    observer.observe(node);
    if (copyButtonElement) observer.observe(copyButtonElement);
    window.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    update();
    return { update, destroy() {
      observer.disconnect();
      window.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
      node.remove();
    } };
  }

  let resetTimeout = null;
  let toastTimeout = null;

  onDestroy(() => {
    if (resetTimeout !== null) clearTimeout(resetTimeout);
    if (toastTimeout !== null) clearTimeout(toastTimeout);
  });

  function scheduleCopiedReset() {
    if (resetTimeout !== null) clearTimeout(resetTimeout);
    resetTimeout = setTimeout(() => {
      copied = false;
      resetTimeout = null;
    }, COPIED_FEEDBACK_MS);
  }

  function scheduleToastReset() {
    if (toastTimeout !== null) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastVisible = false;
      toastBump = 0;
      toastTimeout = null;
      copied = false;
    }, COPIED_FEEDBACK_MS);
  }

  async function copyToClipboard() {
    try {
      const value = textToCopy ?? text;
      if (
        typeof navigator !== 'undefined' &&
        navigator.clipboard &&
        typeof navigator.clipboard.writeText === 'function'
      ) {
        await navigator.clipboard.writeText(value);
      } else if (typeof document !== 'undefined') {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'absolute';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        const selection = document.getSelection();
        const previousRange = selection?.rangeCount
          ? selection.getRangeAt(0)
          : null;
        textarea.select();
        try {
          document.execCommand('copy');
        } finally {
          document.body.removeChild(textarea);
          if (previousRange) {
            selection?.removeAllRanges();
            selection?.addRange(previousRange);
          }
        }
      }

      copied = true;

      if (tooltip) {
        // Anchored toast: keep it visible, and bump it on every re-click so the
        // animation replays. A fresh toast (first click) does not bump.
        if (!toastVisible) {
          toastBump = 0;
        } else {
          toastBump += 1;
        }
        toastVisible = true;
        scheduleToastReset();
      } else {
        // Keep the check icon visible; only reset after the last click settles.
        scheduleCopiedReset();
      }

      onCopy?.();
    } catch (error) {
      console.warn('Clipboard copy failed', error);
    }
  }

  const slide = KUMO_CLIPBOARD_TEXT_ANIMATIONS.slide;

  // Copy button base classes: ghost variant at the resolved button size, plus
  // the upstream overrides (rounded-l-none, left border, etc.).
  const copyButtonClass = $derived(
    cn(
      buttonVariants({ variant: 'ghost', size: sizeConfig.buttonSize, shape: 'base' }),
      'relative isolate overflow-hidden rounded-l-none rounded-r-[inherit] border-l! border-kumo-line! px-3 transition-all duration-200',
      'focus:ring-kumo-focus/50 focus:ring-inset',
      'focus-visible:ring-2 focus-visible:ring-kumo-brand focus-visible:ring-inset',
    ),
  );

  const visibilityButtonClass = $derived(
    cn(
      buttonVariants({ variant: 'ghost', size: sizeConfig.buttonSize, shape: 'base' }),
      'rounded-none border-l! border-kumo-line! px-3',
      'focus:ring-kumo-focus/50 focus:ring-inset',
      'focus-visible:ring-2 focus-visible:ring-kumo-brand focus-visible:ring-inset',
    ),
  );

  const rootClass = $derived(
    cn(
      inputVariants({ size: sizeConfig.buttonSize }),
      clipboardTextVariants({ size }),
      // `relative` anchors the inline copied-toast popover to the field.
      'relative',
      _class,
      className,
    ),
  );
</script>

{#snippet copyButton(triggerProps = {})}
  <button
    type="button"
    bind:this={copyButtonElement}
    {...triggerProps.props ?? {}}
    class={copyButtonClass}
    aria-label={labelCopy}
    onclick={copyToClipboard}
  >
    <span
      class={cn(
        'flex items-center gap-1 transition-all duration-200',
        copied ? slide.animate : slide.initial,
      )}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" class="size-4">
        <path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/>
      </svg>
    </span>
    <span
      class={cn(
        'flex items-center justify-center transition-all duration-200',
        copied ? slide.end : slide.animate,
      )}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" class="size-4">
        <path d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z"/>
      </svg>
    </span>
  </button>
{/snippet}

{#snippet visibilityButton()}
  <button
    type="button"
    class={visibilityButtonClass}
    aria-label={revealed ? labelHide : labelReveal}
    aria-pressed={revealed}
    onclick={() => (revealed = !revealed)}
  >
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" class="size-4">
      {#if revealed}
        <path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/>
      {:else}
        <path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/>
      {/if}
    </svg>
  </button>
{/snippet}

<div class={rootClass} {...rest}>
  <span class="grow truncate ps-4 pe-2">
    {masked && !revealed ? '••••••••' : text}
  </span>
  {#if masked}
    {@render visibilityButton()}
  {/if}
  {#if tooltip}
    <Tooltip.Provider>
      <Tooltip.Root
        disabled={copied}
        disableCloseOnTriggerClick
      >
        <Tooltip.Trigger child={copyButton} />
        <Tooltip.Portal>
          <Tooltip.Content
            side={tooltipSide}
            sideOffset={8}
            class={cn(
              'flex origin-[var(--transform-origin)] flex-col rounded-md bg-kumo-base px-3 py-1.5 text-xs text-kumo-default',
              'shadow-md outline outline-kumo-line',
            )}
          >
            {tooltipText}
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  {:else}
    {@render copyButton()}
  {/if}

  {#if tooltip && toastVisible}
    {#key toastBump}
    <span
      use:positionToast={tooltipSide}
      data-kumo-part="clipboard-toast"
      class={cn(
        // Rendered into <body> by positionToast; anchored to the copy button.
        'pointer-events-none fixed z-50 origin-center whitespace-nowrap',
        'flex origin-[var(--transform-origin)] flex-col rounded-md bg-kumo-base px-3 py-1.5 font-sans text-xs text-kumo-default',
        'shadow-lg outline outline-kumo-line',
        toastBump > 0 && 'animate-clipboard-toast-bump',
      )}
    >
      {copiedText}
    </span>
    {/key}
  {/if}

  <span class="sr-only" aria-live="polite">
    {copied ? copiedText : ''}
  </span>
</div>

<style>
  /* 1:1 from kumo-binding.css — subtle bump for small anchored "Copied" toasts.
     Keyframes are global by default; the class reference is wrapped in
     `:global` so the `animate-clipboard-toast-bump` name stays unmangled and
     is queryable by docs/tests. */
  @keyframes clipboard-toast-bump {
    0% { transform: scale(1); }
    35% { transform: scale(1.04); }
    100% { transform: scale(1); }
  }
  :global(.animate-clipboard-toast-bump) {
    animation: clipboard-toast-bump 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
    transform-origin: center;
  }
  @media (prefers-reduced-motion: reduce) {
    :global(.animate-clipboard-toast-bump) {
      animation: none;
    }
  }
</style>
