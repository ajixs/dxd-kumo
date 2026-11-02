<script>
  let { slug = '' } = $props();
  const label = $derived(
    slug
      .replace(/^(charts|blocks)\//, '')
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ')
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
