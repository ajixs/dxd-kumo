// Test the actual npm tarball without the documentation site's Vite aliases.
import { strict as assert } from 'node:assert';
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { chromium } from 'playwright';

const root = mkdtempSync(resolve('.consumer-'));
const pkg = join(root, 'node_modules/@dxd/kumo');
const put = (name, content) => writeFileSync(join(root, name), content);
const read = (name) => readFileSync(join(root, name), 'utf8');
const output = process.env.KUMO_PREVIEW_DIR;
let browser;

try {
  mkdirSync(pkg, { recursive: true });
  const tar = execFileSync(process.execPath, [process.env.npm_execpath, 'pack', '--silent',
    '--pack-destination', root], { encoding: 'utf8' }).trim();
  execFileSync('tar', ['-xzf', join(root, tar), '--strip-components=1', '-C', pkg]);
  for (const file of ['components.json', 'patterns.json', 'ENFORCEMENT.md', 'VISUAL-HIERARCHY.md', 'PAGE-DESIGN.md', 'UX-REVIEW.md', 'visual/run.mjs', 'visual/review.mjs', 'templates/design.mjs', 'templates/page.css', 'visual/design.mjs', 'AI-GUIDE.md', 'DESIGN.md', 'PATTERNS.md', 'VISUAL.md', 'visual/check.mjs', 'visual/report.mjs', 'AGENTS-KOMPONEN.md']) {
    assert.ok(existsSync(join(pkg, file)), file);
  }
  put('package.json', JSON.stringify({ type: 'module', dependencies: { '@dxd/kumo': '*' } }));
  const setup = (...args) => execFileSync(process.execPath, [join(pkg, 'setup-ai.mjs'), ...args], { cwd: root });
  setup();
  assert.ok(!existsSync(join(root, 'AGENTS.md')));
  put('AGENTS.md', '# Existing rules\r\n');
  setup('--write');
  const first = read('AGENTS.md');
  assert.ok(first.startsWith('# Existing rules\r\n') && first.includes('AI-GUIDE.md'));
  setup('--write');
  assert.equal(read('AGENTS.md'), first);
  assert.ok(first.includes('check-navigation.mjs'));
  assert.ok(first.includes('gallery/catalog.json'));
  assert.ok(first.includes('VISUAL-HIERARCHY.md'));
  put('AGENTS.md',first.split('<!-- dxd-kumo:hierarchy -->')[0]);
  setup('--write');
  assert.equal(read('AGENTS.md'),first);
  assert.ok(first.includes('PAGE-DESIGN.md') && first.includes('UX-REVIEW.md'));
  put('AGENTS.md',first.split('<!-- dxd-kumo:ux-review -->')[0]);
  setup('--write');
  assert.equal(read('AGENTS.md'),first);
  put('AGENTS.md',first.split('<!-- dxd-kumo:page-design -->')[0]);
  setup('--write');
  assert.equal(read('AGENTS.md'),first);
  const m6 = first.split('<!-- dxd-kumo:design -->')[0];
  put('AGENTS.md',m6);
  setup('--write');
  assert.equal(read('AGENTS.md'),first);
  assert.ok(first.includes('components.json') && first.includes('check --strict src'));
  const m4 = first.split('<!-- dxd-kumo:visual -->')[0];
  put('AGENTS.md', m4);
  setup('--write');
  assert.equal(read('AGENTS.md'), first);
  assert.ok(first.includes('visual/check.mjs'));
  const m3 = first.split('<!-- dxd-kumo:gallery -->')[0];
  put('AGENTS.md', m3);
  setup('--write');
  assert.ok(read('AGENTS.md').startsWith(m3) && read('AGENTS.md').includes('gallery/catalog.json'));
  const legacy = first.split('<!-- dxd-kumo:menus -->')[0];
  put('AGENTS.md', legacy);
  setup('--write');
  const upgraded = read('AGENTS.md');
  assert.ok(upgraded.startsWith(legacy) && upgraded.includes('SectionNav'));
  assert.equal(upgraded.match(/<!-- dxd-kumo:guide -->/g).length, 1);

  copyFileSync('examples/RequirementsDemo.svelte', join(root, 'Demo.svelte'));
  const audit = (...args) => execFileSync(process.execPath, [join(pkg, 'check-navigation.mjs'), ...args], { cwd: root, encoding: 'utf8' });
  put('Bad.svelte', `<script>import { Button as Btn } from '@dxd/kumo';</script>
    <nav><Btn>A</Btn><button>B</button></nav>
    <Btn onclick={() => goto('/x')}>Route</Btn>
    <nav>{#each items as item}<Btn>{item.label}</Btn>{/each}</nav>`);
  const report = audit('Bad.svelte');
  for (const rule of ['KUMO01', 'KUMO02', 'KUMO03']) assert.ok(report.includes(rule));
  assert.throws(() => audit('--strict', 'Bad.svelte'), error => error.status === 1);
  put('Good.svelte', '<form><Button>Batal</Button><Button>Simpan</Button></form>');
  audit('--strict', 'Good.svelte', 'Demo.svelte');
  put('main.js', `import './style.css';
    import { mount } from 'svelte';
    import Demo from './Demo.svelte';
    import DetailLayout from '@dxd/kumo/layouts/detail';
    if (!DetailLayout) throw Error('Missing DetailLayout');
    mount(Demo, { target: document.querySelector('#app') });`);
  const executablePath = process.env.CHROME_PATH || ['/usr/bin/chromium', '/usr/bin/google-chrome'].find(existsSync);
  browser = await chromium.launch({ executablePath });
  const page = await browser.newPage();
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));

  for (const mode of ['standalone', 'tailwind']) {
    put('style.css', mode === 'standalone' ? '@import "@dxd/kumo/styles/standalone";' :
      '@import "tailwindcss";\n@import "@dxd/kumo/styles";\n@source "./node_modules/@dxd/kumo/src/lib/custom/**/*.{js,svelte}";');
    const { output: files } = await build({
      root, configFile: false, logLevel: 'error',
      plugins: [svelte({ configFile: false }), ...(mode === 'tailwind' ? [tailwindcss()] : [])],
      build: { write: false, cssCodeSplit: false, rollupOptions: {
        input: join(root, 'main.js'), output: { inlineDynamicImports: true }
      } }
    });
    const js = files.find(x => x.type === 'chunk').code;
    const css = files.find(x => x.fileName.endsWith('.css')).source;
    const html = `<!doctype html><html lang="id"><meta charset="utf-8">
      <meta name="viewport" content="width=device-width,initial-scale=1">
      <title>Kumo · Kebutuhan</title><style>${css}</style>
      <body><div id="app"></div><script type="module">${js.replaceAll('</script', '<\\/script')}</script></body></html>`;
    put('demo.html', html);
    if (output) {
      mkdirSync(output, { recursive: true });
      writeFileSync(join(output, mode + '.html'), html);
    }
    await page.goto(pathToFileURL(join(root, 'demo.html')).href);
    const button = name => page.getByRole('button', { name });
    await page.locator('h2').waitFor();
    for (const theme of ['dark', 'light']) {
      if (theme === 'light') await button('Tema terang').click();
      assert.equal(await page.locator('html').getAttribute('data-mode'), theme);
      for (const width of [320, 390, 768, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        if (output) await page.screenshot({ path: join(output, mode + '-' + theme + '-' + width + '.png'), fullPage: true });
        const problems = await page.evaluate(() => {
          const rect = selector => document.querySelector(selector).getBoundingClientRect();
          const failures = [];
          const gap = innerWidth < 640 ? 20 : 24;
          const gutter = Math.min(24, Math.max(16, innerWidth * 0.05));
          const approx = (actual, expected) => Math.abs(actual - expected) < 1;
          if (!approx(rect('h1').left, rect('.bar nav').left) ||
              !approx(rect('h1').left - rect('.frame').left, gutter)) failures.push('gutter');
          const label = document.querySelector('header button').innerText.replace(/\s+/g, ' ').trim();
          if (label !== (innerWidth <= 384 ? '+ Tambah' : '+ Tambah kebutuhan')) failures.push('action label');
          if (rect('.actions').top >= rect('h1').bottom) failures.push('unnecessary header wrap');
          if (!approx(rect('.proposal').top - rect('section').bottom, gap)) failures.push('section gap');
          if (!approx(rect('.task:first-of-type [data-kumo-component=Badge]').right, rect('.task:last-child [data-kumo-component=Badge]').right))
            failures.push('task alignment');
          const heading = document.querySelector('h2');
          const title = heading.textContent;
          for (const name of [title, 'R'.repeat(110)]) {
            heading.textContent = name;
            if (document.documentElement.scrollWidth > innerWidth) failures.push('overflow');
            if (rect('h2').right > rect('.menu').left || Math.abs(rect('.menu').top - rect('h2').top) > 1)
              failures.push('menu alignment');
            if (rect('.status').top < rect('h2').bottom) failures.push('badge overlap');
            if ((rect('aside').top >= rect('article').bottom) !== (innerWidth < 896))
              failures.push('aside position');
          }
          heading.textContent = title;
          if (rect('header button').height < 32) failures.push('button styles');
          return failures;
        });
        assert.deepEqual(problems, [], mode + ' ' + theme + ' ' + width + ': ' + problems);
      }
    }
    const nav = page.getByRole('navigation', { name: 'Menu proyek' });
    assert.equal(await nav.getByRole('button').count(), 0);
    assert.equal(await nav.getByRole('link').count(), 3);
    await nav.getByRole('link', { name: 'Tugas' }).click();
    const tab = name => page.getByRole('tab', { name });
    await tab('Semua').waitFor();
    await nav.getByRole('link', { name: 'Tugas' }).and(page.locator('[aria-current="page"]')).waitFor();
    if (output) await page.screenshot({ path: join(output, mode + '-tasks.png'), animations: 'disabled' });
    await tab('Semua').press('ArrowRight');
    await page.keyboard.press('Enter');
    await page.getByRole('tabpanel').getByText('Verifikasi perubahan status').waitFor();
    assert.equal(await page.getByRole('tabpanel').getByText('Uji koneksi ulang').count(), 0);
    await tab('Selesai').click();
    await page.getByRole('tabpanel').getByText('Uji koneksi ulang').waitFor();
    await page.goBack();
    await page.locator('article').waitFor();
    await page.locator('main').evaluate(el => el.style.width = '360px');
    assert.ok(await page.evaluate(() => document.querySelector('aside').offsetTop > document.querySelector('article').offsetTop));
    await page.setViewportSize({ width: 320, height: 860 });
    await page.locator('main').evaluate(el => el.style.width = '');
    assert.equal(await nav.getByRole('button').count(), 1);
    assert.equal(await nav.getByRole('link').count(), 0);
    await nav.getByRole('button').press('Enter');
    if (output) await page.screenshot({ path: join(output, mode + '-menu.png') });
    await page.getByRole('menuitem', { name: 'Aktivitas' }).press('Enter');
    await page.getByRole('heading', { level: 1, name: 'Aktivitas' }).waitFor();
    await nav.getByRole('button').click();
    await page.getByRole('menuitem', { name: 'Kebutuhan' }).click();
    const select = page.getByRole('combobox', { name: 'Pilih kebutuhan' });
    await select.click();
    await page.getByRole('option', { name: 'Riwayat persetujuan' }).click();
    await page.getByRole('heading', { name: 'Riwayat persetujuan' }).waitFor();
    await select.click();
    await page.getByRole('option', { name: 'Sinkronisasi status tugas' }).click();
    await button('Aksi kebutuhan').press('Enter');
    const edit = page.getByRole('menuitem', { name: 'Edit kebutuhan' });
    await edit.waitFor();
    await page.keyboard.press('Escape');
    await edit.waitFor({ state: 'hidden' });
    await button('Aksi kebutuhan').click();
    await edit.click();
    await page.getByRole('dialog').waitFor();
    await button('Batal').click();
    await button('Aksi kebutuhan').click();
    await page.getByRole('menuitem', { name: 'Duplikat kebutuhan' }).click();
    await page.getByRole('dialog').waitFor();
    await button('Simpan').click();
    await page.getByRole('heading', { name: 'Sinkronisasi status tugas (salinan)' }).waitFor();
    assert.equal(await select.innerText(), 'REQ-03');
    await select.click();
    await page.getByRole('option', { name: 'REQ-01 · Sinkronisasi status tugas', exact: true }).click();
    await button('Tinjau draf').click();
    await button('Setujui').click();
    await page.getByText('Aktif v2', { exact: true }).waitFor();
    await button('Tambah kebutuhan').click();
    await page.getByLabel('Judul').fill('Baru');
    await page.getByLabel('Isi', { exact: true }).fill('Contoh');
    await button('Simpan').click();
    await page.getByText('Belum ada tugas terkait.').waitFor();
    assert.equal(await select.innerText(), 'REQ-04');
    assert.equal(await nav.getByRole('button').count(), 1);
    assert.deepEqual(errors, []);
    console.log(mode + ': 4 widths × 2 themes, narrow container, menu, draft and add passed');
  }
} finally {
  await browser?.close();
  rmSync(root, { recursive: true, force: true });
}
