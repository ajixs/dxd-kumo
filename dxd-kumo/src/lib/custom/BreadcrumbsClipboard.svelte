<script>
  // Breadcrumbs.Clipboard — 1:1 port of the upstream `Clipboard` member.
  // A ghost square button that copies `text` to the clipboard and swaps the
  // copy icon for a check mark while the feedback state is active.
  import Button from './Button.svelte';
  import Icon from './Icon.svelte';
  import { useCopyFeedback } from './use-copy-feedback.svelte.js';
  import { copyText } from './clipboard.js';

  let {
    text = '',
    label = 'Copy page link',
  } = $props();

  const copyFeedback = useCopyFeedback();

  async function handleCopyDeeplink() {
    if (!text) return;

    await copyFeedback.runCopy(
      () => copyText(text),
      (error) => console.error('Failed to copy deeplink', error)
    );
  }
</script>

<!--
  Three deliberate changes from upstream, all measured in the browser first.

  1. `focus-visible:opacity-100` and `group-focus-within:opacity-100` are added to
     the visibility classes. Upstream (and this port until now) had only
     `opacity-0 group-hover:opacity-100`, so a keyboard user tabbing onto this
     control landed on something with computed opacity 0 while `:focus-visible`
     matched — a control they cannot see. That is a WCAG 2.4.7 (Focus Visible)
     failure, and it is the worst kind: the element is focusable, so the tab order
     stops there and the user has no idea where the focus went.

  2. `aria-label` was the bare word "Copy", which names no object. On a page with
     several copy controls every one of them announced identically. It now defaults
     to "Copy page link" and is overridable through `label`.

  3. A polite live region announces the result. Without it the icon swapped to a
     checkmark and nothing was said — the same gap Empty, DeleteResource and
     Pagination.Info had.
-->
<Button
  variant="ghost"
  shape="square"
  size="sm"
  class="opacity-0 transition-[opacity] group-hover:opacity-100 focus-visible:opacity-100 group-focus-within:opacity-100"
  onclick={handleCopyDeeplink}
  title="Click to copy"
  aria-label={label}
>
  {#if copyFeedback.copied}
    <Icon name="check" class="text-kumo-success" />
  {:else}
    <Icon name="copy" />
  {/if}
</Button>
<span class="sr-only" aria-live="polite">
  {copyFeedback.copied ? 'Link copied to clipboard' : ''}
</span>
