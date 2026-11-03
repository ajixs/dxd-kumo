<script>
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
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256"><path d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z"></path></svg>
    </span>
  </button>
  <a href={getGitHubUrl()} target="_blank" rel="noopener noreferrer" class="view-source-btn" aria-label="View source on GitHub">
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256"><path d="M128,112.79V32a8,8,0,0,1,16,0v80.79a16,16,0,0,0,23.56,14.08l56.53-32a8,8,0,0,1,8,13.82L168,137.8a16,16,0,0,0-6.48,12.71V224a8,8,0,0,1-16,0V150.51a16,16,0,0,0-6.48-12.71L82,105.78a8,8,0,0,1,8-13.82l56.53,32A16,16,0,0,0,128,112.79Z"></path></svg>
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
  .copy-page-btn__icon, .view-source-btn svg { width: 14px; height: 14px; }
</style>
