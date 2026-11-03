<script>
  import { createHighlighterCore } from 'shiki/core';
  import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';

  let { code = '', lang = 'svelte' } = $props();

  let copied = $state(false);
  let html = $state('');
  let timer;

  let highlighterPromise;
  async function getHighlighter() {
    if (!highlighterPromise) {
      highlighterPromise = (async () => {
        const [svelteLang, jsLang, tsLang, tsxLang, bashLang, cssLang, jsonLang, githubLight, vesper] = await Promise.all([
          import('shiki/langs/svelte.mjs'),
          import('shiki/langs/javascript.mjs'),
          import('shiki/langs/typescript.mjs'),
          import('shiki/langs/tsx.mjs'),
          import('shiki/langs/bash.mjs'),
          import('shiki/langs/css.mjs'),
          import('shiki/langs/json.mjs'),
          import('shiki/themes/github-light.mjs'),
          import('shiki/themes/vesper.mjs'),
        ]);
        const hl = await createHighlighterCore({
          themes: [githubLight.default, vesper.default],
          langs: [svelteLang.default, jsLang.default, tsLang.default, tsxLang.default, bashLang.default, cssLang.default, jsonLang.default],
          engine: createJavaScriptRegexEngine(),
        });
        return hl;
      })();
    }
    return highlighterPromise;
  }

  const LANG_MAP = { svelte: 'svelte', js: 'javascript', ts: 'typescript', tsx: 'tsx', bash: 'bash', css: 'css', json: 'json' };

  $effect(() => {
    let cancelled = false;
    (async () => {
      try {
        const hl = await getHighlighter();
        if (cancelled) return;
        html = hl.codeToHtml(code, {
          lang: LANG_MAP[lang] ?? 'svelte',
          themes: { light: 'github-light', dark: 'vesper' },
        });
      } catch (e) { if (!cancelled) console.error('[Snippet] shiki failed:', e); }
    })();
    return () => { cancelled = true; };
  });

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    copied = true;
    clearTimeout(timer);
    timer = setTimeout(() => (copied = false), 1500);
  }
</script>

<div class="not-prose snippet-block">
  {#if html}{@html html}{:else}<pre class="snippet-pre"><code>{code}</code></pre>{/if}
  <button type="button" class="snippet-copy-btn" aria-label="Copy code to clipboard" onclick={copy}>
    <span class="snippet-copy-btn__icons">
      <span class="snippet-copy-btn__icon snippet-copy-btn__icon--check" class:show={copied} aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"></path></svg>
      </span>
      <span class="snippet-copy-btn__icon snippet-copy-btn__icon--copy" class:hide={copied} aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256"><path d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z"></path></svg>
      </span>
    </span>
  </button>
</div>

<style>
  .snippet-block {
    position: relative;
    margin: 1rem 0;
  }
  .snippet-block :global(pre.shiki),
  .snippet-pre {
    overflow: hidden;
    border-radius: 0.5rem;
    border: 1px solid var(--color-kumo-hairline);
    margin: 0;
    padding: 0.875rem 2.5rem 0.875rem 1rem;
    font-size: 0.875rem;
    line-height: 1.5;
    overflow-x: auto;
    background: var(--color-kumo-recessed);
  }
  .snippet-pre code {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    background: none;
    padding: 0;
    color: var(--text-color-kumo-default);
  }
  /* Shiki: light pakai inline style bawaan Shiki; dark override via data-mode (1:1 global.css source) */
  .snippet-block :global(pre.shiki) {
    border: 1px solid var(--color-kumo-hairline);
  }
  :global([data-mode="dark"]) .snippet-block :global(pre.shiki) {
    background-color: var(--shiki-dark-bg) !important;
    color: var(--shiki-dark) !important;
  }
  :global([data-mode="dark"]) .snippet-block :global(pre.shiki span) {
    color: var(--shiki-dark) !important;
  }
  .snippet-copy-btn {
    position: absolute;
    top: 0.75rem;
    right: 0.75rem;
    display: flex;
    width: 1.625rem;
    height: 1.625rem;
    cursor: pointer;
    align-items: center;
    justify-content: center;
    border-radius: 0.375rem;
    border: none;
    box-shadow: none;
    background: var(--color-kumo-base);
    color: var(--text-color-kumo-subtle);
  }
  .snippet-copy-btn:hover {
    background: var(--color-kumo-tint);
  }
  .snippet-copy-btn__icons {
    position: relative;
    width: 1rem;
    height: 1rem;
    overflow: hidden;
  }
  .snippet-copy-btn__icon {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 200ms, opacity 200ms;
  }
  .snippet-copy-btn__icon--check {
    opacity: 0;
    transform: translateY(100%);
  }
  .snippet-copy-btn__icon--check.show {
    opacity: 1;
    transform: translateY(0);
  }
  .snippet-copy-btn__icon--copy.hide {
    opacity: 0;
    transform: translateY(-100%);
  }
  @media (prefers-reduced-motion: reduce) {
    .snippet-copy-btn__icon { transition: none; }
  }
</style>
