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
    text = '',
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
        <path d="M224 64H88a48.05 48.05 0 0 0-48 48v48a48.05 48.05 0 0 0 48 48h136a16 16 0 0 0 16-16V80a16 16 0 0 0-16-16ZM88 152a16 16 0 0 1 0-32h96a16 16 0 0 1 0 32Z" />
      </svg>
    </span>
    <span
      class={cn(
        'flex items-center justify-center transition-all duration-200',
        copied ? slide.end : slide.animate,
      )}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" class="size-4">
        <path d="M216 64a8 8 0 0 1-8 8H152v112a8 8 0 0 1-8 8H64a8 8 0 0 1-8-8V72a8 8 0 0 1 8-8h112a8 8 0 0 1 8 8Zm-56-8H64a24 24 0 0 0-24 24v112a24 24 0 0 0 24 24h80a24 24 0 0 0 24-24V64Zm88 28a24 24 0 0 0-24-24h-40a8 8 0 0 0 0 16h40a8 8 0 0 1 8 8v112a8 8 0 0 1-8 8H128a8 8 0 0 0 0 16h80a24 24 0 0 0 24-24Z" />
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
        <path d="M222.63,104.05a8.2,8.2,0,0,0-.76-2.05C209.74,80.89,181.73,64,151.29,64c-13.52,0-26.53,3.86-38.37,10.4a103.29,103.29,0,0,0-30.24,25.75,116.09,116.09,0,0,0-6.76,9.24L23.57,86.42a8.42,8.42,0,0,0-7.57,1.53,8.28,8.28,0,0,0-1.57,7.57l120.66,120.51a8.42,8.42,0,0,0,2.05.76A8.24,8.24,0,0,0,140,216a8.23,8.23,0,0,0,7.5-4.86l15.29-33.29a116,116,0,0,0,6.76-9.24c10.29-14.25,38.3-31.11,68.75-31.11a8.24,8.24,0,0,0,4.42-1.29,8.29,8.29,0,0,0,1.57-7.57ZM157.5,152.48A87.71,87.71,0,0,1,148.41,164a75.24,75.24,0,0,1-4.43,5.65L84.67,109.46a75.24,75.24,0,0,1,4.43-5.65A87.72,87.72,0,0,1,104.57,90.23c9.64-5.92,20-9.23,30.88-9.23,21.16,0,40.9,10.28,52.56,19.89A87.74,87.74,0,0,1,157.5,152.48Zm16.82-48.64c-11.23-8.84-28.41-17.29-48.49-17.29-12.13,0-24.71,3.91-36.49,11.28A103.11,103.11,0,0,0,58.84,120.17,115.93,115.93,0,0,0,52,130.37L40.11,117.74l29.43-29.43L161,179.29l-13.31,29.15L222,107.59l-12.33,12.15A104,104,0,0,0,174.32,103.84Z" />
      {:else}
        <path d="M128,64C61,64,17.13,126.4,16,128.23a8,8,0,0,0,0,5.54C17.13,135.6,61,192,128,192s110.87-56.4,112-58.23a8,8,0,0,0,0-5.54C238.87,126.4,195,64,128,64Zm0,112a71.82,71.82,0,0,1-40-12C59.54,151.4,40,128,40,128S59.54,104.6,88,92a71.82,71.82,0,0,1,40-12c29.41,0,56.72,14.79,72.7,38.32C183.48,144.31,157.91,176,128,176Zm0-88a40,40,0,1,0,40,40A40,40,0,0,0,128,88Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,152Z" />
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
    <span
      class={cn(
        // Anchored to the field's top-right, just above the trailing copy button.
        'pointer-events-none absolute -top-2 right-3 translate-x-1/2 translate-y-[-100%] origin-center whitespace-nowrap',
        'flex origin-[var(--transform-origin)] flex-col rounded-md bg-kumo-base px-3 py-1.5 font-sans text-xs text-kumo-default',
        'shadow-lg outline outline-kumo-line',
        toastBump > 0 && 'animate-clipboard-toast-bump',
      )}
    >
      {copiedText}
    </span>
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
