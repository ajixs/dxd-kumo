// Run after build. All projects are temporary, with dependencies from the repo.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';
import { build, preview } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwind from '@tailwindcss/vite';

const base = mkdtempSync(resolve('.init-check-'));
const read = path => readFileSync(path,'utf8');
const write = (file,s) => writeFileSync(file,s);
let browser;
try {
  const archive = join(base,execFileSync(process.execPath,[process.env.npm_execpath,'pack','--silent','--pack-destination',base],{encoding:'utf8'}).trim());
  function extract(root,tar) {
    const dir = join(root,'node_modules/@dxd/kumo');
    mkdirSync(dir,{recursive:true});
    execFileSync('tar',['-xzf',tar,'--strip-components=1','-C',dir]);
    return dir;
  }
  const pkg = extract(base,archive);
  const cli = join(pkg,'cli/kumo.mjs');
  const init = (root,...args) => execFileSync(process.execPath,[cli,'init',root,'--no-install',...args],{cwd:base,encoding:'utf8',stdio:'pipe'});
  const dry = join(base,'empty');
  init(dry,'--dry-run');
  assert.throws(()=>init(dry,'--template','wrong'));
  assert.throws(()=>init(dry,'--density','huge'));
  assert.ok(!existsSync(dry));
  const project = join(base,'team project');
  mkdirSync(project);
  const old = {scripts:{dev:'vite dev'},devDependencies:{svelte:'^5.0.0','@sveltejs/kit':'^2.0.0'}};
  write(join(project,'package.json'),JSON.stringify(old));
  write(join(project,'AGENTS.md'),'# Tim\r\n');
  write(join(project,'pnpm-lock.yaml'),'');
  assert.throws(()=>init(project,'--pm','npm'));
  mkdirSync(join(project,'src/routes/kumo'),{recursive:true});
  const route = join(project,'src/routes/kumo/+page.svelte');
  write(route,'existing route');
  assert.throws(()=>init(project));
  assert.equal(read(route),'existing route');
  assert.equal(read(join(project,'AGENTS.md')),'# Tim\r\n');
  assert.equal(read(join(project,'package.json')),JSON.stringify(old));
  rmSync(route);
  init(project,'--template','requirements');
  assert.ok(read(route).includes('Preview.svelte'));
  assert.deepEqual(JSON.parse(read(join(project,'package.json'))).scripts,old.scripts);
  const agent = read(join(project,'AGENTS.md'));
  assert.ok(agent.startsWith('# Tim\r\n'));
  for (const marker of ['guide','menus','gallery','visual','design','hierarchy','page-design','ux-review']) assert.ok(agent.includes('dxd-kumo:'+marker));
  const userFile = join(project,'src/kumo/Starter.svelte');
  write(userFile,'edited');
  init(project);
  assert.equal(read(userFile),'edited');
  assert.equal(read(join(project,'AGENTS.md')),agent);
  const vite = join(base,'existing-vite');
  mkdirSync(vite);
  write(join(vite,'index.html'),'app');
  write(join(vite,'package.json'),JSON.stringify({devDependencies:{svelte:'5.57.3','@sveltejs/vite-plugin-svelte':'5.1.1'}}));
  init(vite);
  assert.equal(read(join(vite,'index.html')),'app');
  assert.ok(existsSync(join(vite,'kumo.html')));
  browser = await chromium.launch({executablePath:process.env.CHROME_PATH || undefined});
  const errors = [];
  const page = await browser.newPage();
  page.setDefaultTimeout(4500);
  page.on('pageerror',e=>errors.push(e.message));
  const entries = JSON.parse(read(join(pkg,'gallery/catalog.json')));
  for (const {slug} of entries) {
    const root = join(base,slug);
    const tw = slug==='resource-table';
    const density=tw?'compact':slug==='task-form'?'comfortable':'default';
    init(root,'--density',density,'--template',slug,'--pm',tw?'pnpm':'npm','--css',tw?'tailwind':'standalone');
    assert.equal(JSON.parse(read(join(root,'kumo.init.json'))).density,density);
    assert.throws(()=>init(root,'--density',density==='default'?'compact':'default'));
    const manifest = JSON.parse(read(join(root,'package.json')));
    const vendor = join(root,manifest.dependencies['@dxd/kumo'].slice(5));
    extract(root,vendor);
    assert.equal(manifest.scripts['review:ui'],'kumo review src');
    assert.ok(manifest.scripts['check:design'].includes('--strict'));
    execFileSync(process.execPath,[join(root,'node_modules/@dxd/kumo/cli/kumo.mjs'),'check','--strict','src'],{cwd:root});
    if (tw) assert.ok(read(join(root,'pnpm-workspace.yaml')).includes('esbuild: false'));
    assert.ok(read(join(root,'src/kumo/Starter.svelte')).includes('@dxd/kumo/templates/'+slug));
    const config = {root,configFile:false,logLevel:'error'};
    await build({...config,plugins:[svelte({configFile:false}),...(tw?[tailwind()]:[])]});
    const server = await preview({...config,preview:{port:0,host:'127.0.0.1'}});
    try {
      await page.goto('http://127.0.0.1:'+server.httpServer.address().port+'/');
      await page.locator('[data-kumo-page] [data-kumo-frame="'+density+'"] h1').waitFor();
      for (const width of [320,1440]) {
        await page.setViewportSize({width,height:900});
        for (const mode of ['dark','light']) {
          await page.getByRole('button',{name: mode==='dark'?'Tema gelap':'Tema terang'}).click();
          await page.locator('html[data-mode="'+mode+'"]').waitFor();
          if (tw || slug==='task-form') assert.equal(await page.locator('[data-kumo-control="input"]').evaluate(el=>el.offsetHeight),
            tw?(width===320?36:32):40);
          assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth &&
            getComputedStyle(document.body).getPropertyValue('--color-kumo-base').trim().length>0));
        }
      }
      assert.deepEqual(errors,[]);
      console.log(slug,'OK');
    } finally { await new Promise(done=>server.httpServer.close(done)); }
  }
} finally { await browser?.close(); rmSync(base,{recursive:true,force:true}); }
