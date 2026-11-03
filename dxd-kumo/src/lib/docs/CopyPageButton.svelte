<script>
  import Icon from '../custom/Icon.svelte';
  let { align = 'end' } = $props();

  const COPIED_FEEDBACK_MS = 2000;
  let copied = $state(false);
  let timer;

  const getMarkdownUrl = () => {
    const url = new URL(window.location.href);
    let path = url.pathname.replace(/\/+$/, '');
    path = path.replace(/\/$/, '');
    return `${path}.md`;
  };

  const getGitHubUrl = () => {
    const url = new URL(window.location.href);
    const path = url.pathname.replace(/\/+$/, '');
    return `https://github.com/cloudflare/kumo/blob/main/packages/kumo-docs-astro/src/pages${path}.mdx`;
  };

  async function copyPage() {
    const url = getMarkdownUrl();
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    copied = true;
    clearTimeout(timer);
    timer = setTimeout(() => (copied = false), COPIED_FEEDBACK_MS);
  }
</script>

<div class={align}>
  <button type="button" class="copy-page-btn" onclick={copyPage} aria-label="Copy page to clipboard">
    <span class="copy-page-btn__text">{copied ? 'Copied!' : 'Copy page'}</span>
    <span class="copy-page-btn__icon">
      <Icon name="copy" size={16} />
    </span>
  </button>
  <a href={getGitHubUrl()} target="_blank" rel="noopener noreferrer" class="view-source-btn" aria-label="View source on GitHub">
    <Icon name="share" size={16} />
  </a>
</div>

<style>
  div { display: flex; gap: 8px; }
  .copy-page-btn, .view-source-btn {
    display: flex; align-items: center; justify-content: center; gap: 4px;
    border: none; background: transparent; cursor: pointer;
    font-size: 13px; color: var(--text-color-kumo-subtle);
    border-radius: 6px; padding: 4px 8px;
    text-decoration: none;
  }
  .copy-page-btn:hover, .view-source-btn:hover { background: var(--color-kumo-tint); color: var(--text-color-kumo-default); }
  .copy-page-btn__icon, .copy-page-btn__icon svg, .view-source-btn svg { width: 14px; height: 14px; }
</style>
