// Build a standalone gallery against the packaged library, not Vite's docs aliases.
import { execFileSync } from 'node:child_process';
import { cpSync, copyFileSync, readFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { build } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

const root = mkdtempSync(resolve('.gallery-'));
const pkg = join(root, 'node_modules/@dxd/kumo');
try {
  mkdirSync(pkg, { recursive: true });
  const tar = execFileSync(process.execPath, [process.env.npm_execpath, 'pack', '--silent',
    '--pack-destination', root], { encoding: 'utf8' }).trim();
  execFileSync('tar', ['-xzf', join(root, tar), '--strip-components=1', '-C', pkg]);
  const manifest = JSON.parse(readFileSync(join(pkg, 'package.json'), 'utf8'));
  const entries = JSON.parse(readFileSync(join(pkg, 'gallery/catalog.json'), 'utf8'));
  for (const {name, slug} of entries) {
    const snippet = readFileSync(join(pkg, 'gallery/samples', name + '.svelte'), 'utf8');
    if (!manifest.exports['./templates/' + slug] || !snippet.includes('@dxd/kumo/templates/' + slug))
      throw Error('Catalog and public import disagree: ' + slug);
  }
  cpSync(join(pkg, 'gallery'), join(root, 'app'), { recursive: true });
  mkdirSync(join(root,'examples'));
  copyFileSync(join(pkg,'examples/RequirementsDemo.svelte'), join(root, 'examples/RequirementsDemo.svelte'));
  writeFileSync(join(root, 'package.json'), '{"type":"module"}');
  writeFileSync(join(root, 'entry.js'), `import '@dxd/kumo/styles/standalone';
    import { mount } from 'svelte';
    import Gallery from './app/Gallery.svelte';
    mount(Gallery, {target:document.querySelector('#app')});`);
  const { output } = await build({
    root, configFile: false, plugins: [svelte({ configFile: false })],
    build: { write: false, cssCodeSplit: false, rollupOptions: {
      input: join(root, 'entry.js'), output: { inlineDynamicImports: true }
    } }
  });
  const js = output.find(x => x.type === 'chunk').code;
  const css = output.find(x => x.fileName.endsWith('.css')).source;
  const html = `<!doctype html><html lang="id"><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>DXD Kumo · Galeri template</title><style>${css}</style>
    <body><div id="app"></div><script type="module">${js.replace(/<\/script/gi, '<\\/script')}</script></body></html>`;
  mkdirSync('dist/gallery', {recursive:true});
  writeFileSync('dist/gallery/index.html', html);
  console.log('Built dist/gallery/index.html');
} finally {
  rmSync(root, {recursive: true, force: true});
}
