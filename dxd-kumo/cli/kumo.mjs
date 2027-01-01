#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { guideSuffix } from './guide.mjs';
import { densityName } from '../templates/design.mjs';
import { starterFiles } from './starter.mjs';

const pkg = fileURLToPath(new URL('../', import.meta.url));
const read = file => readFileSync(file, 'utf8');
const catalog = JSON.parse(read(join(pkg,'gallery/catalog.json')));
const help = `kumo suggest "aksi per baris" [--json]
kumo plan <template> [--density compact|default|comfortable] [--json]
kumo review [--candidate] [--json] [src ...]
kumo check [--strict] [--json] [src ...]
kumo init [folder] [--template nama] [--css standalone|tailwind]
          [--density compact|default|comfortable] [--pm npm|pnpm] [--dry-run] [--no-install]
Template: ${catalog.map(x=>x.slug).join(', ')}
Default: folder saat ini, dashboard, CSS standalone untuk proyek baru.
Aplikasi Svelte 5 yang ada mendapat contoh terpisah di /kumo atau /kumo.html.`;
function run(pm,args,cwd,quiet=false) {
  // No project names or other user input are interpolated into shell commands.
  const windows = process.platform === 'win32';
  const cmd = windows ? (process.env.ComSpec || 'cmd.exe') : pm;
  const argv = windows ? ['/d','/s','/c',pm,...args] : args;
  return execFileSync(cmd,argv,{cwd,encoding:'utf8',stdio:quiet?'pipe':'inherit'});
}
function pack() {
  const dir = mkdtempSync(join(tmpdir(),'kumo-pack-'));
  try {
    const output = run('npm',['pack','--silent','--ignore-scripts','--pack-destination',
      process.platform === 'win32' ? '"'+dir+'"' : dir],pkg,true);
    return readFileSync(join(dir,basename(output.trim().split(/\r?\n/).at(-1))));
  } finally { rmSync(dir,{recursive:true,force:true}); }
}
function main() {
  const {values:v,positionals:[cmd,folder='.',...extra]} = parseArgs({allowPositionals:true,options:{
    help:{type:'boolean',short:'h'},template:{type:'string'},density:{type:'string'},css:{type:'string'},pm:{type:'string'},
    'dry-run':{type:'boolean'},'no-install':{type:'boolean'},archive:{type:'string'}
  }});
  if (v.help || !cmd) return console.log(help);
  if (cmd !== 'init' || extra.length) throw Error(help);
  const root = resolve(folder);
  if (root === resolve(pkg)) throw Error('Pilih folder aplikasi di luar paket Kumo.');
  const path = name => join(root,name);
  const stat = name => lstatSync(name,{throwIfNoEntry:false});
  function safe(name) {
    let cursor = root;
    for (const part of ['',...name.split('/')]) {
      cursor = join(cursor,part);
      if (cursor !== path(name) && stat(cursor) && !stat(cursor).isDirectory())
        throw Error('Folder tidak valid: '+cursor);
      if (stat(cursor)?.isSymbolicLink()) throw Error('Path berupa symlink: '+cursor);
    }
  }
  for (const name of ['package.json','kumo.init.json','AGENTS.md','node_modules']) safe(name);
  const fresh = !existsSync(path('package.json'));
  if (fresh && existsSync(root) && readdirSync(root).some(n=>!['.git','AGENTS.md'].includes(n)))
    throw Error('Folder berisi file tanpa package.json. Pilih folder kosong.');
  const app = fresh ? {name:basename(root).toLowerCase().replace(/[^a-z0-9-]+/g,'-').replace(/^-+|-+$/g,'')||'kumo-app',
    private:true,version:'0.0.0',type:'module',
    scripts:{dev:'vite',build:'kumo check --strict src && vite build',preview:'vite preview',
      'check:design':'kumo check --strict src',
      'review:ui':'kumo review src',
      'check:menu':'node node_modules/@dxd/kumo/check-navigation.mjs --strict src',
      'visual:candidate':'node node_modules/@dxd/kumo/visual/check.mjs --candidate',
      'test:visual':'node node_modules/@dxd/kumo/visual/check.mjs'},
    devDependencies:{'@sveltejs/vite-plugin-svelte':'5.1.1',svelte:'5.57.3',vite:'6.4.5',playwright:'1.64.1'}
  } : JSON.parse(read(path('package.json')));
  const deps = {...app.devDependencies,...app.dependencies};
  const previous = existsSync(path('kumo.init.json')) ? JSON.parse(read(path('kumo.init.json'))) : null;
  const density = densityName(v.density ?? previous?.density ?? 'default');
  const slug = v.template ?? previous?.template ?? 'dashboard';
  const entry = catalog.find(x=>x.slug===slug);
  if (!entry) throw Error('Template tidak tersedia.\n'+help);
  const css = v.css ?? previous?.css ?? (deps.tailwindcss ? 'tailwind' : 'standalone');
  const locks = ['package-lock.json','pnpm-lock.yaml','yarn.lock','bun.lock','bun.lockb'].filter(n=>existsSync(path(n)));
  const declared = app.packageManager?.split('@')[0];
  const locked = locks[0] && ({'package-lock.json':'npm','pnpm-lock.yaml':'pnpm'}[locks[0]]||'unsupported');
  const pm = v.pm ?? declared ?? locked ?? previous?.pm ?? 'npm';
  if (!['npm','pnpm'].includes(pm) || locks.length>1 || (locked && pm!==locked) || (declared && pm!==declared))
    throw Error('Gunakan npm atau pnpm sesuai packageManager dan satu lockfile.');
  if (!['standalone','tailwind'].includes(css)) throw Error('Pilih --css standalone atau tailwind.');
  if (previous && ((previous.density??'default')!==density || previous.template!==slug || previous.pm!==pm || previous.css!==css))
    throw Error('Konfigurasi berbeda dari kumo.init.json. Starter lama dipertahankan.');
  const kit = !!deps['@sveltejs/kit'];
  if (app.name==='@dxd/kumo' || !/^[~^]?5(?:\.|$)/.test(deps.svelte || '') || (!kit && !deps['@sveltejs/vite-plugin-svelte']))
    throw Error('Gunakan proyek Svelte 5 dengan Vite atau SvelteKit.');
  if (css==='tailwind') {
    if (fresh) Object.assign(app.devDependencies,{'@tailwindcss/vite':'4.3.3',tailwindcss:'4.3.3'});
    else if (!/^[~^]?4(?:\.|$)/.test(deps.tailwindcss||'') || !(deps['@tailwindcss/vite']||deps['@tailwindcss/postcss']))
      throw Error('Siapkan integrasi Tailwind 4 atau pilih --css standalone.');
  }
  const address = previous?.address ?? (fresh ? '/' : kit ? '/kumo' : '/kumo.html');
  if (previous && existsSync(path('node_modules/@dxd/kumo/package.json')) && !existsSync(path('node_modules/@dxd/kumo/UX-REVIEW.md')))
    throw Error('Perbarui dependensi aplikasi ke tarball M14 sebelum init.');
  const sample = read(join(pkg,'gallery/samples',entry.name+'.svelte'));
  const files = previous ? {} : starterFiles({kit,fresh,sample,slug,density,tailwind:css==='tailwind',pm});
  const vendor = 'vendor/dxd-kumo-m14.tgz';
  if (!previous) {
    files['kumo.init.json'] = JSON.stringify({template:slug,density,css,pm,address},null,2)+'\n';
    if (!deps['@dxd/kumo']) {
      app.dependencies ??= {};
      app.dependencies['@dxd/kumo'] = 'file:./'+vendor;
      files[vendor] = null;
    } else if (!existsSync(path('node_modules/@dxd/kumo/UX-REVIEW.md'))) {
      throw Error('Pasang paket Kumo M14 di aplikasi sebelum melanjutkan. Versi lama tidak ditimpa.');
    }
    if (!deps.playwright) {
      app.devDependencies ??= {};
      app.devDependencies.playwright = '1.64.1';
    }
  }
  for (const name of Object.keys(files)) {
    safe(name);
    if (existsSync(path(name))) throw Error('File sudah ada, dibatalkan: '+name);
  }
  if (previous && (!deps['@dxd/kumo'] || !existsSync(path('src/kumo/Starter.svelte'))))
    throw Error('Instalasi lama tidak lengkap. Periksa kumo.init.json dan sumber aplikasi.');
  const agents = path('AGENTS.md');
  const suffix = guideSuffix(existsSync(agents) ? read(agents) : '');
  const install = !v['no-install'] && (!previous || !existsSync(path('node_modules/@dxd/kumo/cli/kumo.mjs')));
  console.log([root,slug,density,css,pm,address].join(' · '));
  if (v['dry-run']) {
    console.log([...Object.keys(files),...(!previous?['package.json']:[]),...(suffix?['AGENTS.md']:[]),
      ...(install?[pm+' install']:[])].join('\n') || 'Tidak ada perubahan.');
    return;
  }
  if (vendor in files) files[vendor] = v.archive ? readFileSync(resolve(v.archive)) : pack();
  mkdirSync(root,{recursive:true});
  for (const [name,data] of Object.entries(files)) {
    mkdirSync(dirname(path(name)),{recursive:true});
    writeFileSync(path(name),data,{flag:'wx'});
  }
  if (!previous) writeFileSync(path('package.json'),JSON.stringify(app,null,2)+'\n');
  if (suffix) writeFileSync(agents,suffix,{flag:'a'});
  if (install) {
    try { run(pm,pm==='npm'?['install','--no-fund','--no-audit']:['install'],root); }
    catch { throw Error('File sudah dibuat. Periksa log lalu jalankan '+pm+' install di '+root); }
  }
  console.log('Starter tersedia di '+root+sep+'src/kumo/Starter.svelte');
  if (v['no-install']) console.log('Pasang dependensi dengan '+pm+' install');
  console.log('Jalankan '+pm+' run dev di folder aplikasi dan buka '+address);
}
try {
  const [command,...args] = process.argv.slice(2);
  if (['check','suggest','plan','review'].includes(command) && args.includes('--help')) console.log(help);
  else if (command==='review') await (await import('./review.mjs')).review(args);
  else if (command==='plan') (await import('./plan.mjs')).plan(args,catalog);
  else if (command==='check') (await import('./audit.mjs')).audit(args);
  else if (command==='suggest') (await import('./selection.mjs')).suggest(args);
  else main();
} catch (err) { console.error('Kumo · '+err.message); process.exitCode=1; }
