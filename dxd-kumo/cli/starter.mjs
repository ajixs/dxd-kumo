export function starterFiles({kit, fresh, sample, slug, density, tailwind, pm}) {
  const css = tailwind
    ? '@import "tailwindcss";\n@import "@dxd/kumo/styles";\n@source "../../node_modules/@dxd/kumo/src/lib/custom/**/*.{js,svelte}";'
    : '@import "@dxd/kumo/styles/standalone";';
  const files = {
    'src/kumo/Starter.svelte': sample,
    'src/kumo/kumo.css': css + '\n' + (fresh
      ? 'body { margin: 0; background: var(--color-kumo-base); color: var(--text-color-kumo-default); font: 0.875rem/1.5 var(--font-sans,system-ui); }\n' : ''),
    'src/kumo/Preview.svelte': `<script>
  import './kumo.css';
  import Starter from './Starter.svelte';
  import { Button } from '@dxd/kumo/components/button';
  import { Icon } from '@dxd/kumo/components/icon';
  let dark = $state(false);
  $effect(() => {
    const root = document.documentElement;
    const previous = root.getAttribute('data-mode');
    if (previous == null) dark = matchMedia('(prefers-color-scheme: dark)').matches;
    else dark = previous === 'dark';
    return () => {
      if (previous == null) root.removeAttribute('data-mode');
      else root.setAttribute('data-mode', previous);
    };
  });
  $effect(() => { document.documentElement.dataset.mode = dark ? 'dark' : 'light'; });
</script>

<div class="kumo-starter">
  <div class="bar">
    <strong>DXD Kumo</strong>
    <Button shape="square" variant="ghost" aria-label={dark ? 'Tema terang' : 'Tema gelap'} onclick={() => dark = !dark}>
      <Icon name={dark ? 'sun' : 'moon'} size={19} />
    </Button>
  </div>
  <div data-kumo-page><Starter density="${density}" /></div>
</div>

<style>
  .kumo-starter { background: var(--color-kumo-base); color: var(--text-color-kumo-default); min-height: 100svh; }
  .bar { box-sizing: border-box; max-width: 72rem; margin: auto; padding: 0.625rem clamp(1rem,5vw,1.5rem); display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--color-kumo-line); }
</style>
`,
  };
  if (kit) {
    files['src/routes/kumo/+page.svelte'] = `<script>
  import Preview from '../../kumo/Preview.svelte';
</script>

<Preview />
`;
  } else {
    files[fresh ? 'index.html' : 'kumo.html'] = `<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>DXD Kumo</title>
  </head>
  <body>
    <main id="app"></main>
    <script type="module" src="/src/kumo/main.js"></script>
  </body>
</html>
`;
    files['src/kumo/main.js'] = `import { mount } from 'svelte';
import Preview from './Preview.svelte';

mount(Preview, { target: document.getElementById('app') });
`;
  }
  if (fresh) {
    files['vite.config.js'] = `import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
${tailwind ? "import tailwindcss from '@tailwindcss/vite';\n" : ''}
export default defineConfig({ plugins: [svelte()${tailwind ? ', tailwindcss()' : ''}] });
`;
    // Use esbuild's platform package, without running a dependency postinstall.
    if (pm === 'pnpm') files['pnpm-workspace.yaml'] = 'allowBuilds:\n  esbuild: false\n';
    files['.gitignore'] = 'node_modules/\ndist/\nvisual-results/\n';
    files['kumo.visual.mjs'] = `export default {
  pages: [{ id: '${slug}', density: '${density}', template: '${slug}', url: process.env.KUMO_URL || 'http://localhost:5173/', ready: '[data-kumo-page] h1' }],
  scope: '[data-kumo-page]',
  rows: 'header, .actions, .filters, .settings .row, .status',
  gutters: '.page, .frame',
  async prepare(page, { theme }) {
    await page.locator('html[data-mode]').waitFor();
    if (await page.locator('html').getAttribute('data-mode') !== theme) {
      await page.getByRole('button', {name: theme === 'dark' ? 'Tema gelap' : 'Tema terang'}).click();
    }
  }
};
`;
    files['README.md'] = `# Aplikasi DXD Kumo

Jalankan ${pm} run dev. Edit src/kumo/Starter.svelte untuk mengganti data
contoh ${slug} dengan data aplikasi. Gunakan komponen publik Kumo.

Sebelum coding, jalankan node node_modules/@dxd/kumo/cli/kumo.mjs plan ${slug} --density ${density}
dan sesuaikan prioritas sesuai PAGE-DESIGN.md di paket Kumo.

Gunakan ${pm} run build dan ${pm} run check:design untuk verifikasi.
Gunakan ${pm === 'pnpm' ? 'pnpm exec kumo' : 'npx kumo'} suggest "menu navigasi"
untuk mencari pola dan impor yang sesuai di katalog lokal.
Dengan server berjalan, gunakan ${pm} run visual:candidate sebelum
menetapkan acuan pertama. Jika port berubah, sesuaikan KUMO_URL.
Lihat node_modules/@dxd/kumo/VISUAL.md untuk pengaturan Chromium
dan peninjauan acuan sebelum menjalankan ${pm} run test:visual.
Dengan acuan dan server tersedia, jalankan ${pm} run review:ui untuk
menggabungkan pemeriksaan kode dan visual. Baca UX-REVIEW.md di paket.
`;
  }
  return files;
}
