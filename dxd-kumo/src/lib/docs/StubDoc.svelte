<script>
  let { slug = '' } = $props();

  // Derive a human label from the slug. Two edge cases produce an EMPTY <h1>,
  // which leaves the page with a heading that has no accessible name:
  //   - a bare group slug like "blocks/" strips down to "" before the split
  //   - a trailing or doubled separator produces empty words
  // Fall back to the raw slug, then to a generic label, so the heading is never
  // nameless.
  const label = $derived(
    (() => {
      const words = slug
        .replace(/^(charts|blocks)\//, '')
        .split('-')
        .map((w) => w.trim())
        .filter(Boolean)
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1));
      return words.join(' ') || slug.replace(/\/+$/, '') || 'Documentation';
    })()
  );
</script>

<h1>{label}</h1>
<p class="stub-note">
  Dokumentasi <code>{slug}</code> belum di-port.
  Lihat source asli di <code>original/packages/kumo-docs-astro/src/pages/</code>.
</p>

<style>
  .stub-note { color: var(--text-color-kumo-subtle); }
  .stub-note code {
    background: var(--color-kumo-fill); padding: 2px 6px; border-radius: 4px;
    font-size: 0.9em;
  }
</style>
