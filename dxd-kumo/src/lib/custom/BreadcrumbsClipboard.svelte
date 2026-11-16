<script>
  // Breadcrumbs.Clipboard — 1:1 port of the upstream `Clipboard` member.
  // A ghost square button that copies `text` to the clipboard and swaps the
  // copy icon for a check mark while the feedback state is active.
  import Button from './Button.svelte';
  import Icon from './Icon.svelte';
  import { useCopyFeedback } from './use-copy-feedback.svelte.js';
  import { copyText } from './clipboard.js';

  let { text = '' } = $props();

  const copyFeedback = useCopyFeedback();

  async function handleCopyDeeplink() {
    if (!text) return;

    await copyFeedback.runCopy(
      () => copyText(text),
      (error) => console.error('Failed to copy deeplink', error)
    );
  }
</script>

<Button
  variant="ghost"
  shape="square"
  size="sm"
  class="opacity-0 transition-[opacity] group-hover:opacity-100"
  onclick={handleCopyDeeplink}
  title="Click to copy"
  aria-label="Copy"
>
  {#if copyFeedback.copied}
    <Icon name="check" class="text-kumo-success" />
  {:else}
    <Icon name="copy" />
  {/if}
</Button>
