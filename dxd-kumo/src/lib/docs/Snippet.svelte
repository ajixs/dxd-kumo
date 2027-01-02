<script>
  import Icon from '../custom/Icon.svelte';
  import { copyText } from '../custom/clipboard.js';
  import { CODE_LANG_MAP, getCodeHighlighter } from './code-highlighter.js';

  let { code = '', lang = 'svelte', editable = false, onDraftChange = null } = $props();

  let copied = $state(false);
  let html = $state('');
  let timer;
  let editing = $state(false);
  let editDraft = $state('');
  let root = $state(null);
  let visible = $state(false);

  $effect(() => {
    if (visible || !root) return;
    let cancelled = false;
    let idleId;
    let timerId;
    const schedule = () => {
      const run = () => {
        visible = true;
      };
      if (typeof requestIdleCallback === 'function') {
        idleId = requestIdleCallback(run, { timeout: 1500 });
      } else {
        timerId = setTimeout(run, 0);
      }
    };
    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          observer.disconnect();
          timerId = setTimeout(schedule, 250);
        },
        { rootMargin: '200px' },
      );
      observer.observe(root);
      return () => {
        cancelled = true;
        observer.disconnect();
        clearTimeout(timerId);
        if (idleId !== undefined && typeof cancelIdleCallback === 'function') cancelIdleCallback(idleId);
      };
    }
    schedule();
    return () => {
      cancelled = true;
      clearTimeout(timerId);
      if (idleId !== undefined && typeof cancelIdleCallback === 'function') cancelIdleCallback(idleId);
    };
  });

  $effect(() => {
    if (!visible) return;
    // Capture reactive props before the first await; Svelte only tracks synchronous reads.
    const source = code;
    const sourceLang = lang;
    let cancelled = false;
    (async () => {
      try {
        const targetLang = CODE_LANG_MAP[sourceLang] ?? 'svelte';
        const highlighter = await getCodeHighlighter(targetLang);
        if (cancelled) return;
        html = highlighter.codeToHtml(source, {
          lang: targetLang,
          themes: { light: 'github-light', dark: 'vesper' },
        });
      } catch (error) {
        if (!cancelled) console.error('[Snippet] shiki failed:', error);
      }
    })();
    return () => { cancelled = true; };
  });

  function toggleEditing() {
    if (!editing) {
      editDraft = code;
      editing = true;
      return;
    }
    onDraftChange?.(editDraft);
    editing = false;
  }

  function handleInput(event) {
    editDraft = event.currentTarget.value;
  }

  async function copy() {
    try {
      await copyText(editing ? editDraft : code);
    } catch {
      // Nothing to copy into — skip the feedback.
      return;
    }
    copied = true;
    clearTimeout(timer);
    timer = setTimeout(() => (copied = false), 1500);
  }
</script>

<div class="not-prose snippet-block" bind:this={root}>
  {#if editable && editing}
    <textarea class="snippet-edit" value={editDraft} oninput={handleInput} rows={Math.min(24, Math.max(4, editDraft.split('\n').length + 1))} spellcheck="false"></textarea>
  {:else if html}
    <div class="snippet-shiki">
      <!-- eslint-disable-next-line svelte/no-at-html-tags -->
      {@html html}
    </div>
  {:else}<pre class="snippet-pre"><code>{code}</code></pre>{/if}
  <div class="snippet-actions">
    {#if editable}
      <button type="button" class="snippet-edit-btn" aria-label={editing ? 'Done editing' : 'Edit code'} title={editing ? 'Done editing' : 'Edit code'} onclick={toggleEditing}>
        <Icon name={editing ? 'check' : 'pencil'} size={16} />
      </button>
    {/if}
  <button type="button" class="snippet-copy-btn" aria-label="Copy code to clipboard" onclick={copy}>
    <span class="snippet-copy-btn__icons">
      <span class="snippet-copy-btn__icon snippet-copy-btn__icon--check" class:show={copied} aria-hidden="true">
        <Icon name="check" size={16} />
      </span>
      <span class="snippet-copy-btn__icon snippet-copy-btn__icon--copy" class:hide={copied} aria-hidden="true">
        <Icon name="copy" size={16} />
      </span>
    </span>
  </button>
  </div>
</div>

<style>
  .snippet-block {
    position: relative;
    margin: 1rem 0;
    max-width: 100%;
    /* Clip to the container so a long `pre.shiki` cannot widen the page on
       mobile. The `pre` itself keeps `overflow-x: auto`, so the code still
       scrolls horizontally inside its own box. */
    overflow: hidden;
  }
  .snippet-shiki {
    max-width: 100%;
    overflow: hidden;
  }
  .snippet-block :global(pre.shiki),
  .snippet-pre {
    overflow: hidden;
    border-radius: 0.5rem;
    border: 1px solid var(--color-kumo-hairline);
    margin: 0;
    /* 1:1 upstream `.code-block .astro-code`: right padding clears the copy button */
    padding: 0.875rem 2rem 0.875rem 1rem;
    font-size: 0.875rem;
    line-height: 1.5;
    overflow-x: auto;
  }
  .snippet-pre code {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    background: none;
    padding: 0;
    color: var(--text-color-kumo-default);
  }
  /* Plain fallback (no Shiki yet) needs its own surface; the highlighted path
     keeps Shiki's inline theme background, exactly like upstream. */
  .snippet-pre {
    background: var(--color-kumo-recessed);
  }
  /* Shiki: light uses Shiki's built-in inline style; dark overrides via data-mode (1:1 global.css source) */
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
  .snippet-actions {
    position: absolute;
    top: 0.75rem;
    right: 0.75rem;
    display: flex;
    gap: 0.375rem;
    align-items: center;
  }
  .snippet-edit-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.625rem;
    height: 1.625rem;
    min-width: 1.625rem;
    padding: 0;
    cursor: pointer;
    border-radius: 0.375rem;
    border: none;
    background: var(--color-kumo-base);
    color: var(--text-color-kumo-subtle);
    font-size: 0.75rem;
    line-height: 1;
    padding: 0.4375rem 0.625rem;
  }
  .snippet-edit-btn:hover {
    background: var(--color-kumo-tint);
  }
  .snippet-edit {
    width: 100%;
    border-radius: 0 0 0.5rem 0.5rem;
    border: 1px solid var(--color-kumo-hairline);
    border-top: 0;
    margin: 0;
    padding: 0.875rem 1rem;
    font-size: 0.875rem;
    line-height: 1.5;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    background: var(--color-kumo-recessed);
    color: var(--text-color-kumo-default);
    resize: vertical;
  }
  .snippet-copy-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.625rem;
    height: 1.625rem;
    min-width: 1.625rem;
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
