<script>
  import { cn } from '../../utils/cn.js';
  import Icon from './Icon.svelte';
  import { CODE_LANG_MAP, getCodeHighlighter } from '../docs/code-highlighter.js';

  let {
    code = '', lang = 'ts', class: klass = '', variant = 'surface', highlightLines = [],
    showLineNumbers = false, showCopyButton = false,
  } = $props();
  const isPlain = $derived(variant === 'plain');
  let copied = $state(false);
  let html = $state('');
  let copyTimer;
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
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
    }
    copied = true;
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => (copied = false), 1500);
  }
</script>

<div data-kumo-component="CodeHighlighted" data-lang={lang} class={cn('group relative isolate', isPlain ? 'm-0 w-full min-w-0 rounded-none border-0 bg-transparent p-0' : 'min-w-0 rounded-md border border-kumo-fill bg-kumo-base', showCopyButton && isSingleLine && 'flex items-center', klass)}>
  {#if showLineNumbers && !isSingleLine}
    <div class="flex w-full">
      <div class={cn('kumo-line-numbers shrink-0 select-none pr-4 text-right font-mono text-sm leading-[20px] text-kumo-subtle opacity-40', isPlain ? 'py-0' : 'py-2.5')} aria-hidden="true">
        {#each lines as _, index (index)}<div class="leading-relaxed" data-line-number>{index + 1}</div>{/each}
      </div>
      <div class="min-w-0 flex-1 overflow-x-auto">
      {#if html}
        <div class="kumo-shiki">
          <!-- eslint-disable-next-line svelte/no-at-html-tags -->
          {@html highlightHtml(html)}
        </div>
      {:else}
        <pre class={cn('!m-0 min-w-0 overflow-x-auto !rounded-none !border-0 !bg-transparent p-2.5! font-mono text-sm leading-[20px] text-kumo-subtle', isPlain ? '!p-0' : '')}><code class="!m-0 !border-0 !bg-transparent !p-0">{#each lines as line, index (index)}<span class="block whitespace-pre" data-line={index + 1} data-highlighted={highlighted.has(index + 1) ? 'true' : undefined}>{line}</span>{/each}</code></pre>
      {/if}
    </div>
    </div>
  {:else if html}
    <div class="min-w-0 overflow-x-auto">
      <div class="kumo-shiki">
        <!-- eslint-disable-next-line svelte/no-at-html-tags -->
        {@html highlightHtml(html)}
      </div>
    </div>
  {:else}
    <pre class={cn('!m-0 min-w-0 overflow-x-auto !rounded-none !border-0 !bg-transparent p-2.5! font-mono text-sm leading-[20px] text-kumo-subtle', isPlain ? '!p-0' : '')}><code class="!m-0 !border-0 !bg-transparent !p-0">{#each lines as line, index (index)}<span class="block whitespace-pre" data-line={index + 1} data-highlighted={highlighted.has(index + 1) ? 'true' : undefined}>{line}</span>{/each}</code></pre>
  {/if}
  {#if showCopyButton}<div class="code-highlighted-actions"><button type="button" class="code-highlighted-copy-btn" aria-label={copied ? 'Copied code' : 'Copy code'} title={copied ? 'Copied' : 'Copy code'} onclick={copy}>
    <span class="code-highlighted-copy-icons">
      <span class:show={copied} class="code-highlighted-copy-icon code-highlighted-copy-icon--check" aria-hidden="true"><Icon name="check" size={16} /></span>
      <span class:hide={copied} class="code-highlighted-copy-icon code-highlighted-copy-icon--copy" aria-hidden="true"><Icon name="copy" size={16} /></span>
    </span>
  </button></div>{/if}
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
    padding: 0.625rem !important;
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
    padding-right: 0.625rem !important;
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
    width: calc(100% + 1.25rem);
    margin: 0 -0.625rem;
    padding: 0 0.625rem;
    background-color: var(--kumo-code-highlight-bg);
  }

  :global(.kumo-line-numbers > div) { line-height: 20px; }

  .code-highlighted-actions {
    position: absolute;
    top: 0.75rem;
    right: 0.75rem;
    z-index: 10;
    display: flex;
    align-items: center;
  }
  .code-highlighted-copy-btn {
    display: inline-flex;
    width: 1.625rem;
    height: 1.625rem;
    min-width: 1.625rem;
    align-items: center;
    justify-content: center;
    padding: 0;
    cursor: pointer;
    border: 0;
    border-radius: 0.375rem;
    background: var(--color-kumo-base);
    color: var(--text-color-kumo-subtle);
  }
  .code-highlighted-copy-btn:hover { background: var(--color-kumo-tint); }
  .code-highlighted-copy-icons {
    position: relative;
    width: 1rem;
    height: 1rem;
    overflow: hidden;
  }
  .code-highlighted-copy-icon {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 200ms, opacity 200ms;
  }
  .code-highlighted-copy-icon--check { opacity: 0; transform: translateY(100%); }
  .code-highlighted-copy-icon--check.show { opacity: 1; transform: translateY(0); }
  .code-highlighted-copy-icon--copy.hide { opacity: 0; transform: translateY(-100%); }

  @media (prefers-reduced-motion: reduce) {
    div[data-kumo-component='CodeHighlighted'] button { transition: none; }
    .code-highlighted-copy-icon { transition: none; }
  }
</style>
