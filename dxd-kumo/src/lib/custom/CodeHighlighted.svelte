<script>
  import { cn } from '../../utils/cn.js';
  import Button from './Button.svelte';
  import { useCopyFeedback } from './use-copy-feedback.svelte.js';
  import { CODE_LANG_MAP, getCodeHighlighter } from '../docs/code-highlighter.js';

  let {
    code = '', lang = 'ts', class: klass = '', variant = 'default', highlightLines = [],
    showLineNumbers = false, showCopyButton = false,
    labels: labelOverrides = {},
  } = $props();

  const DEFAULT_LABELS = { copy: 'Copy code', copied: 'Copied!' };
  const labels = $derived({ ...DEFAULT_LABELS, ...labelOverrides });

  const isPlain = $derived(variant === 'plain');
  const copyFeedback = useCopyFeedback();
  let html = $state('');
  const lines = $derived(code.split('\n'));
  const lineCount = $derived(lines.length);
  const isSingleLine = $derived(lineCount === 1);
  const highlighted = $derived(new Set(highlightLines));

  $effect(() => {
    const source = code;
    const sourceLang = lang;
    let cancelled = false;
    (async () => {
      try {
        const highlighter = await getCodeHighlighter();
        if (!cancelled) html = highlighter.codeToHtml(source, { lang: CODE_LANG_MAP[sourceLang] ?? 'typescript', themes: { light: 'github-light', dark: 'vesper' } });
      } catch (error) {
        if (!cancelled) console.error('[CodeHighlighted] Shiki failed:', error);
      }
    })();
    return () => { cancelled = true; };
  });

  function highlightHtml(source) {
    if (!highlightLines.length) return source;
    let lineNumber = 0;
    return source.replace(/<span class="line">/g, () => {
      lineNumber += 1;
      return highlightLines.includes(lineNumber)
        ? '<span class="line line-highlighted">'
        : '<span class="line">';
    });
  }

  async function copy() {
    await copyFeedback.runCopy(async () => {
      try {
        await navigator.clipboard.writeText(code);
        return true;
      } catch {
        const textarea = document.createElement('textarea');
        textarea.value = code;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        textarea.remove();
        return true;
      }
    });
  }
</script>

<div data-kumo-component="CodeHighlighted" data-lang={lang} class={cn('group relative isolate', isPlain ? 'm-0 w-full min-w-0 rounded-none border-0 bg-transparent' : 'min-w-0 rounded-md border border-kumo-fill bg-kumo-base', showCopyButton && isSingleLine && 'flex items-center', klass)}>
  {#if showLineNumbers && !isSingleLine}
    <div class="flex w-full">
      <div class={cn('kumo-line-numbers shrink-0 select-none pr-4 text-right font-mono text-sm leading-[20px] text-kumo-subtle opacity-40', isPlain ? 'py-0' : 'py-4')} aria-hidden="true">
        {#each lines as _, index (index)}<div class="leading-relaxed" data-line-number>{index + 1}</div>{/each}
      </div>
      <div class="min-w-0 flex-1 overflow-x-auto">
      {#if html}
        <div class="kumo-shiki">
          <!-- eslint-disable-next-line svelte/no-at-html-tags -->
          {@html highlightHtml(html)}
        </div>
      {:else}
        <pre class={cn('!m-0 min-w-0 overflow-x-auto !rounded-none !border-0 !bg-transparent font-mono text-sm leading-relaxed text-kumo-subtle', isPlain ? '!p-0' : '!p-4')}><code class="!m-0 !border-0 !bg-transparent !p-0">{#each lines as line, index (index)}<span class="block whitespace-pre" data-line={index + 1} data-highlighted={highlighted.has(index + 1) ? 'true' : undefined}>{line}</span>{/each}</code></pre>
      {/if}
    </div>
    </div>
  {:else if html}
    <div class="min-w-0 overflow-x-auto">
      <div class="kumo-shiki" class:plain={isPlain} class:default={!isPlain}>
        <!-- eslint-disable-next-line svelte/no-at-html-tags -->
        {@html highlightHtml(html)}
      </div>
    </div>
  {:else}
    <pre class={cn('!m-0 min-w-0 overflow-x-auto !rounded-none !border-0 !bg-transparent font-mono text-sm leading-relaxed text-kumo-subtle', isPlain ? '!p-0' : '!p-4')}><code class="!m-0 !border-0 !bg-transparent !p-0">{#each lines as line, index (index)}<span class="block whitespace-pre" data-line={index + 1} data-highlighted={highlighted.has(index + 1) ? 'true' : undefined}>{line}</span>{/each}</code></pre>
  {/if}
  {#if showCopyButton}
    <div class={cn(isSingleLine ? 'shrink-0 px-2' : isPlain ? 'absolute top-0 right-0' : 'absolute top-2 right-2', !copyFeedback.copied && 'opacity-0 transition-opacity group-hover:opacity-100')}>
      <Button variant="secondary" size="sm" type="button" onclick={copy} aria-label={copyFeedback.copied ? labels.copied : labels.copy}>
        {copyFeedback.copied ? labels.copied : labels.copy}
      </Button>
    </div>
  {/if}
</div>
<style>
  .snippet-block :global(pre.shiki),
  :global(.kumo-shiki pre.shiki) {
    box-sizing: border-box;
    width: 100%;
    max-width: 100%;
    margin: 0 !important;
    overflow: visible;
    border: 0 !important;
    border-radius: 0 !important;
    background: transparent !important;
    padding: 1rem !important;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.875rem;
    line-height: 20px;
    color: var(--text-color-kumo-subtle);
  }

  :global(.kumo-shiki pre.shiki) {
    background-color: transparent !important;
  }

  :global(.kumo-shiki code) {
    display: block;
    width: fit-content;
    min-width: 100%;
    padding-right: 1rem !important;
    margin: 0 !important;
    border: 0 !important;
    background: transparent !important;
    font: inherit;
  }

  :global([data-mode='dark']) :global(.kumo-shiki span:not(.line-highlighted)) {
    color: var(--shiki-dark) !important;
    background-color: transparent !important;
  }

  :global([data-mode='dark']) :global(.kumo-shiki .line-highlighted) {
    color: var(--shiki-dark) !important;
  }

  :global(.kumo-shiki) {
    --kumo-code-highlight-bg: rgb(0 0 0 / 5%);
  }

  :global([data-mode='dark']) :global(.kumo-shiki) {
    --kumo-code-highlight-bg: rgb(255 255 255 / 8%);
  }

  :global(.kumo-shiki .line-highlighted) {
    display: inline-block;
    width: calc(100% + 2rem);
    margin: 0 -1rem;
    padding: 0 1rem;
    background-color: var(--kumo-code-highlight-bg);
  }

  :global(.kumo-line-numbers > div) { line-height: 20px; }
</style>
