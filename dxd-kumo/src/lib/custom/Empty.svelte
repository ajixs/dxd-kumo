<script>
  import { cn } from '../../utils/cn.js';
  import Button from './Button.svelte';
  import Icon from './Icon.svelte';
  import Text from './Text.svelte';
  import { useCopyFeedback } from './use-copy-feedback.svelte.js';
  import { copyText } from './clipboard.js';
  import { emptyVariants } from './empty-variants.js';

  let {
    icon,
    title,
    description,
    commandLine,
    contents,
    size = 'base',
    class: className = '',
  } = $props();

  const copyFeedback = useCopyFeedback(1000);

  async function handleCopy() {
    if (!commandLine) return;

    await copyFeedback.runCopy(
      () => copyText(commandLine),
      (error) => console.warn('Clipboard copy failed', error),
    );
  }
</script>

<div
  data-kumo-component="Empty"
  class={cn(emptyVariants({ size }), className)}
>
  {@render icon?.()}

  <div class="flex flex-col items-center gap-2.5">
    {#if description}
      <Text variant="heading" size="lg" as="h2">{title}</Text>
    {:else}
      <Text variant="secondary" size="base" as="h2">{title}</Text>
    {/if}

    {#if description}
      <Text
        variant="secondary"
        size="base"
        class="max-w-140 text-center text-balance leading-normal"
      >{description}</Text>
    {/if}
  </div>

  {#if commandLine}
    <div
      class="relative inline-flex h-10 max-w-8/10 transform-gpu items-center gap-2 rounded-lg border border-white bg-kumo-overlay pr-2 pl-3 font-mono shadow-xs ring ring-kumo-line"
    >
      <span class="inline-flex min-w-0 items-baseline gap-2">
        <span class="text-kumo-subtle select-none">$</span>
        <span class="no-scrollbar overflow-scroll text-base whitespace-nowrap">
          {commandLine}
        </span>
      </span>
      <Button
        class="text-kumo-subtle"
        size="sm"
        variant="ghost"
        shape="square"
        aria-label="Copy command"
        onclick={handleCopy}
      >
        {#if copyFeedback.copied}
          <Icon name="check" size={16} class="animate-bounce-in text-kumo-success" />
        {:else}
          <Icon name="copy" size={16} />
        {/if}
      </Button>
      <!-- Upstream swaps the icon but announces nothing, so a screen reader user
           gets no confirmation that the command was copied. ClipboardText and
           InlineCopyText in this port both carry a polite live region; Empty was
           the only copy control without one. Visually hidden, so the rendered
           output is unchanged. -->
      <span class="sr-only" aria-live="polite">
        {copyFeedback.copied ? 'Command copied to clipboard' : ''}
      </span>
    </div>
  {/if}

  {@render contents?.()}
</div>
