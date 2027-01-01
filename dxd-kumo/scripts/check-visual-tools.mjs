// Exercise the CLI as installed by an app. Never touch the gallery's references.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync, rmSync, cpSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
const dir = mkdtempSync(resolve('.visual-fixture-'));
const path = (...parts) => join(dir,...parts);
let browser;
try {
  const tar = execFileSync(process.execPath,[process.env.npm_execpath,'pack','--silent','--pack-destination',dir],{encoding:'utf8'}).trim();
  const pkg = path('node_modules/@dxd/kumo');
  mkdirSync(pkg,{recursive:true});
  execFileSync('tar',['-xzf',path(tar),'--strip-components=1','-C',pkg]);
  writeFileSync(path('package.json'),'{}');
  writeFileSync(path('kumo.visual.mjs'),`
    import {pathToFileURL} from 'node:url';
    export default {
      pages:[{id:'fixture',label:'Contoh',url:pathToFileURL('demo.html').href,ready:'main'}],
      prepare: async (page,{theme}) => page.locator('html').evaluate((el,t)=>el.dataset.mode=t, theme)
    };`);
  const render = css => writeFileSync(path('demo.html'),`<!doctype html><style>
    body{margin:0}main{padding:clamp(16px,5vw,24px)}
    [data-kumo-row]{display:flex;gap:8px}button{height:40px}
    [data-mode=dark] body{color:white;background:#121212}
    ${css}</style><main><section data-kumo-gutter style="padding:clamp(16px,5vw,24px)">
    <h1 style="font-size:18px">Judul tanpa potongan</h1><div data-kumo-row><button>Simpan</button><button>Batal</button></div></section></main>`);
  const run = (expected,...args) => {
    const r = spawnSync(process.execPath,[join(pkg,'visual/check.mjs'),...args],{cwd:dir,encoding:'utf8'});
    assert.equal(r.status,expected,r.stderr);
    const html = r.stdout.match(/Laporan (.+index.html)/)[1];
    const data = JSON.parse(readFileSync(join(html,'../results.json'),'utf8'));
    assert.equal(data.results.length,8);
    return {data,html};
  };
  render('');
  const absent = run(1);
  assert.ok(absent.data.results.every(r=>r.issues.includes('Acuan PNG atau JSON belum ada')));
  const {data} = run(0,'--candidate');
  assert.ok(data.results.every(r=>r.status==='candidate'));
  cpSync(join(data.run,'current'),path('visual-baseline'),{recursive:true});
  const review = (status,...args)=>{
    const r = spawnSync(process.execPath,[join(pkg,'cli/kumo.mjs'),'review','screen.svelte','--json',...args],{cwd:dir,encoding:'utf8'});
    assert.equal(r.status,status,r.stderr+' '+r.stdout.slice(0,180));
    const parsed = JSON.parse(r.stdout);
    assert.equal(JSON.parse(readFileSync(join(parsed.run,'review.json'),'utf8')).status,parsed.status);
    return parsed;
  };
  writeFileSync(path('screen.svelte'),'<h1 class="text-6xl">Judul</h1>');
  const advice = review(0);
  assert.equal(advice.status,'review');
  assert.equal(advice.source.advice[0].code,'STYLE05');
  writeFileSync(path('screen.svelte'),'<button><svg></svg></button>');
  const blocked = review(1,'--candidate');
  assert.equal(blocked.status,'fail');
  assert.ok(blocked.candidate && blocked.failed===0);
  const before = readdirSync(path('visual-baseline')).map(f=>readFileSync(path('visual-baseline',f)));
  render('body{background:#1144cc!important}');
  const repaint = run(1);
  assert.ok(repaint.data.results.every(r=>r.issues.length===1 && r.issues[0].includes('piksel berubah')));
  render(`[data-kumo-gutter]{padding-left:4px!important}
    h1{width:30px;overflow:hidden;white-space:nowrap}
    button+button{transform:translate(-20px,6px)}
    main{width:120vw}`);
  const broken = run(1);
  for (const row of broken.data.results) {
    assert.ok(row.pixels > 0 && row.status==='fail');
    for (const pattern of ['terpotong','Bertumpuk','Overflow','Gutter','tidak sejajar','jarak'])
      assert.ok(row.issues.some(s=>s.includes(pattern)),pattern+' '+JSON.stringify(row));
  }
  assert.deepEqual(readdirSync(path('visual-baseline')).map(f=>readFileSync(path('visual-baseline',f))),before);
  browser = await chromium.launch({executablePath:process.env.CHROME_PATH || undefined});
  const page = await browser.newPage();
  const {inspectLayout} = await import(pathToFileURL(join(pkg,'visual/layout.mjs')).href);
  const inspect = async body => {
    await page.setContent('<h1>Shell</h1><main>'+body+'</main>');
    return (await page.evaluate(inspectLayout,{scope:'main'})).issues;
  };
  assert.deepEqual(await inspect('<h1>Page</h1><h1 hidden>X</h1><h2>Object</h2><h3>Section</h3><h2>Next</h2>'),[]);
  const invalid = await inspect('<h1>A</h1><h1>B</h1><h2 style="font-size:40px">C</h2><h4></h4>');
  for (const code of ['VH01','VH02','VH03','VH04']) assert.ok(invalid.some(x=>x.startsWith(code)),code);
  assert.ok((await inspect('<h2>Only</h2>')).some(x=>x.startsWith('VH01')));
  const {inspectExperience} = await import(pathToFileURL(join(pkg,'visual/review.mjs')).href);
  await page.setContent('<main><button><svg></svg></button><button aria-label="Cari"><svg></svg></button><h1 style="font-size:52px">Judul</h1><div>'+('<span data-kumo-component="Badge">X</span>'.repeat(4))+'</div></main>');
  const ux = await page.evaluate(inspectExperience,'main');
  assert.equal(ux.issues.length,1);
  assert.ok(ux.issues[0].startsWith('UX01') && ux.advice.includes('STYLE01') && ux.advice.includes('STYLE05'));
  await page.goto(pathToFileURL(join(blocked.run,'index.html')).href);
  await page.getByText(/KUMO15/).waitFor();
  await page.goto(pathToFileURL(broken.html).href);
  await page.locator('#checks button').first().click();
  assert.ok((await page.locator('#checks').innerText()).includes('Perbaiki'));
  await page.locator('#mode').selectOption('diff');
  await page.locator('img').evaluate(img=>img.decode());
  assert.ok((await page.locator('#detail').innerText()).includes('merah'));
  for (const width of [320,390,768,1440]) {
    await page.setViewportSize({width,height:850});
    await page.locator('#fixture-'+width+'-light').click();
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
  console.log('Packaged CLI: eight deliberate regressions caught, references unchanged, diff viewer OK.');
} finally {
  await browser?.close();
  rmSync(dir,{recursive:true,force:true});
}
