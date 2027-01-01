// Exercise the interactive, packaged gallery independently of the approved M5 images.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { designRules, inspectDesign, compareDesign } from '../visual/design.mjs';
import { inspectLayout } from '../visual/layout.mjs';

const pages = JSON.parse(readFileSync('gallery/catalog.json'));
const browser = await chromium.launch({executablePath:process.env.CHROME_PATH || undefined});
const base = pathToFileURL('dist/gallery/index.html').href+'#/full/';
const results = [];
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror',e=>errors.push(String(e)));
  const inspect = spec=>page.evaluate(inspectDesign,designRules('main',spec));
  const select = async density => {
    await page.getByRole('combobox',{name:'Kepadatan'}).click();
    await page.getByRole('option',{name:new RegExp('^'+density+'$','i')}).click();
    await page.locator('main [data-kumo-frame="'+density+'"]').waitFor();
  };
  await page.goto(base+'resource-table');
  await page.addStyleTag({content:'*,*::before,*::after{animation:none!important;transition:none!important}'});
  const heights = [], offsets = [];
  for (const density of ['compact','default','comfortable']) {
    await select(density);
    await page.mouse.move(0,0);
    for (const {slug:id} of pages) {
      await page.goto(base+id);
      await page.locator('main [data-kumo-frame="'+density+'"] h1').waitFor();
      for (const width of [1440,768,390,320]) {
        await page.setViewportSize({width,height:900});
        if (id==='resource-table' && width===320) offsets.push((await page.locator('main h1').boundingBox()).y);
        if (id==='resource-table' && width===1440) heights.push(await page.locator('main tbody tr').first().evaluate(el=>el.offsetHeight));
        for (const theme of ['dark','light']) {
          if (await page.locator('html').getAttribute('data-mode')!==theme)
            await page.getByRole('button',{name:theme==='dark'?'Tema gelap':'Tema terang'}).click();
          await page.locator('html[data-mode="'+theme+'"]').waitFor();
          await page.mouse.move(0,0);
          const design = await inspect({density,template:id});
          const layout = await page.evaluate(inspectLayout,{scope:'main',rows:'header,.actions,.filters,.status,.settings .row',gutters:'[data-kumo-frame]'});
          const row = {id,width,theme,density,roles:design.roles,issues:[...design.issues,...layout.issues]};
          assert.ok(design.roles.some(x=>x.role==='title'),id);
          results.push(row);
        }
      }
    }
  }
  compareDesign(results);
  const failed = results.filter(r=>r.issues.length || !r.compared.includes('title'));
  assert.deepEqual(failed.slice(0,3),[]);
  assert.equal(results.length,120);
  assert.equal(new Set(offsets).size,1,'Stable gallery header at 320px');
  assert.ok(heights[0]<heights[1] && heights[1]<heights[2]);
  console.log('120 renders OK. First desktop row in px:',heights);
  await page.setViewportSize({width:1440,height:900});
  await page.goto(base+'resource-table');
  await page.getByLabel('Cari tugas').fill('Validasi');
  await select('compact');
  assert.equal(await page.getByLabel('Cari tugas').inputValue(),'Validasi');
  await page.getByRole('button',{name:'Aksi Validasi sesi'}).click();
  await page.getByRole('menuitem',{name:'Tandai selesai'}).click();
  await page.locator('tbody').getByText('Selesai').waitFor();
  await page.addStyleTag({content:`
    main [data-kumo-control]{height:18px!important}
    main [data-kumo-control="menu"] svg{width:8px!important}
    main td{padding-block:22px!important}
    main header{margin-bottom:90px!important}
    main [data-kumo-frame]{max-width:none!important}`});
  await page.evaluate(()=>document.querySelector('main [data-kumo-frame]').append(document.querySelector('main .filters')));
  const broken = await inspect({density:'default',template:'resource-table'});
  for(const code of ['DN01','DN02','DN03','DN04','DN05','LC01','LC04'])
    assert.ok(broken.issues.some(s=>s.startsWith(code)),code+' '+broken.issues);
  await page.locator('main .filters').evaluate(el=>el.removeAttribute('data-kumo-zone'));
  assert.ok((await inspect({template:'resource-table'})).issues.some(s=>s.startsWith('LC05')));
  await page.goto(base+'requirements');
  await page.locator('main [data-kumo-layout="split"]').waitFor();
  const grid = page.locator('main [data-kumo-layout]');
  await grid.evaluate(el=>el.style.gridTemplateColumns='1fr');
  const split = await inspect({template:'requirements'});
  for(const code of ['LC02','LC03']) assert.ok(split.issues.some(s=>s.startsWith(code)),code);
  // Validate public composition presets at exact container boundaries.
  await grid.evaluate(el=>{el.removeAttribute('style');el.innerHTML='<div>A</div><div>B</div><div>C</div>';});
  for (const [layout,width,count] of [['stack',1100,1],['compare',639,1],['compare',640,2],
    ['trio',390,1],['trio',1023,2],['trio',1024,3],['split',895,1],['split',896,2],['analysis',735,1],['analysis',736,2]]) {
    const tracks = await grid.evaluate((el,[layout,width])=>{
      el.closest('[data-kumo-frame]').parentElement.style.width=width+'px';
      el.dataset.kumoLayout=layout;
      return getComputedStyle(el).gridTemplateColumns.split(' ').length;
    },[layout,width]);
    assert.equal(tracks,count,layout+' '+width);
  }
  const sample = async (id,theme='light')=>({id,theme,width:1440,issues:[],roles:(await inspect({})).roles});
  const a=await sample('a');
  await page.locator('main h1').evaluate(el=>el.style.cssText='border-radius:18px;color:red;box-shadow:0 1px 3px red');
  const b=await sample('b'), dark=await sample('c','dark');
  compareDesign([a,b,dark]);
  assert.ok(a.issues.some(s=>s.startsWith('VC03') && s.includes('borderRadius')));
  assert.ok(b.issues.some(s=>s.includes('boxShadow') && s.includes('color')));
  assert.deepEqual(dark.issues,[]);
  await grid.evaluate(el=>el.innerHTML='<div data-kumo-ui="bad name">A</div><div data-kumo-ui="card">B</div><div data-kumo-ui="card" style="border:1px solid">C</div>');
  const invalid=await inspect({});
  assert.ok(invalid.issues.some(s=>s.startsWith('VC01')));
  const one=await sample('one');
  compareDesign([one]);
  assert.ok(one.issues.some(s=>s.startsWith('VC02')));
  assert.deepEqual(errors,[]);
  console.log('Density switching, grids, broken layouts and inconsistent roles OK.');
} finally { await browser.close(); }
