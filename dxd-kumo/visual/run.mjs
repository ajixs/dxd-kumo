import { existsSync, readFileSync, mkdirSync, writeFileSync, mkdtempSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { designRules, inspectDesign, compareDesign } from './design.mjs';
import { inspectLayout } from './layout.mjs';
import { comparePng } from './diff.mjs';
import { report } from './report.mjs';

import { inspectExperience, summarize } from './review.mjs';

export async function runVisual({candidate=false,source=null,json=false}={}) {
  const requireApp = createRequire(resolve('package.json'));
  const { chromium } = requireApp('playwright');
  const config = (await import(pathToFileURL(resolve('kumo.visual.mjs')).href)).default;
  const { pages, prepare, themeAttribute = 'data-mode', scope='main', rows='[data-kumo-row]', gutters='[data-kumo-gutter]' } = config;
  const matrix = pages.flatMap(p => [1440,768,390,320].flatMap(width =>
    ['dark','light'].map(theme => ({...p, width, theme, key:p.id+'-'+width+'-'+theme}))));
  if (!matrix.length || pages.some(p => !/^[a-z0-9][a-z0-9-]*$/.test(p.id) || !p.url || !p.ready)
      || new Set(matrix.map(x=>x.key)).size !== matrix.length) throw Error('Konfigurasi halaman kosong, duplikat atau tidak lengkap');
  const baseline = resolve('visual-baseline');
  const out = resolve('visual-results');
  mkdirSync(out,{recursive:true});
  const run = mkdtempSync(join(out,'run-'));
  const current = join(run, 'current');
  mkdirSync(current);
  const results = [];
  const browser = await chromium.launch({executablePath:process.env.CHROME_PATH || undefined});
  const meta = {browser: browser.version(), platform:process.platform, generated:new Date().toISOString(),
    candidate, tolerance:12, maxRatio:0.0002, height:900};
  const diffPage = await browser.newPage();
  const encode = file => readFileSync(file).toString('base64');
  try {
    for (const spec of matrix) {
      const {key,width,theme,url,ready,id,label} = spec;
      const row = {key,id,label:label||id,width,theme,issues:[],advice:[]};
      const {issues} = row;
      const context = await browser.newContext({viewport:{width,height:meta.height}, deviceScaleFactor:1,
        colorScheme:theme,reducedMotion:'reduce',locale:'id-ID', timezoneId:'Asia/Makassar'});
      const page = await context.newPage();
      page.setDefaultTimeout(6000);
      page.on('pageerror', err => issues.push('JavaScript: ' + err.message.slice(0,150)));
      try {
        const response = await page.goto(url,{waitUntil:'domcontentloaded',timeout:15000});
        if (response && !response.ok()) throw Error('HTTP ' + response.status());
        if (prepare) await prepare(page,spec);
        await page.locator(ready).first().waitFor({state:'visible'});
        if (themeAttribute && await page.locator('html').getAttribute(themeAttribute) !== theme)
          issues.push('Tema tidak sesuai dengan ' + theme);
        await page.addStyleTag({content:'*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}'});
        await page.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all([...document.images].filter(i=>i.loading!=='lazy').map(i=>i.decode()));
          await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(true))));
        });
        const layout = await page.evaluate(inspectLayout,{scope,rows,gutters});
        issues.push(...layout.issues);
        const experience = await page.evaluate(inspectExperience,scope);
        issues.push(...experience.issues);
        row.advice = experience.advice;
        const design = await page.evaluate(inspectDesign,designRules(scope,spec));
        issues.push(...design.issues);
        row.roles = design.roles;
        row.frames = design.frames;
        const png = key+'.png', json = key+'.json';
        const shot = await page.screenshot({fullPage:true,animations:'disabled',caret:'hide',path:join(current,png)});
        writeFileSync(join(current,json),JSON.stringify({key,browser:meta.browser,platform:meta.platform,metrics:layout.metrics},null,2)+'\n');
        row.actual = shot.toString('base64');
        if (!candidate) {
          if (!existsSync(join(baseline,png)) || !existsSync(join(baseline,json))) {
            issues.push('Acuan PNG atau JSON belum ada');
          } else {
            const ref = JSON.parse(readFileSync(join(baseline,json),'utf8'));
            if (ref.key !== key) issues.push('Identitas acuan salah');
            if (ref.browser !== meta.browser || ref.platform !== meta.platform)
              row.environment = 'Acuan dibuat di ' + ref.platform + ' Chromium ' + ref.browser;
            const old = encode(join(baseline,png));
            if (old !== row.actual) {
              const result = await diffPage.evaluate(comparePng,[old,row.actual,meta.tolerance]);
              row.pixels = result.count;
              row.ratio = result.ratio;
              if (result.resized) issues.push('Ukuran gambar berubah');
              if (result.ratio > meta.maxRatio) issues.push(result.count + ' piksel berubah');
              if (result.diff) {
                row.before = old;
                row.diff = result.diff;
                writeFileSync(join(run,key+'-diff.png'), Buffer.from(row.diff,'base64'));
              }
            } else { row.pixels = row.ratio = 0; }
            for (const name of new Set([...Object.keys(ref.metrics), ...Object.keys(layout.metrics)])) {
              const a = ref.metrics[name], b = layout.metrics[name];
              if (a == null || b == null || Math.abs(a-b)>1)
                issues.push(name+' · '+(a??'–')+' → '+(b??'–')+' px');
            }
          }
        }
      } catch (err) {
        issues.push(err.message.slice(0,300));
      } finally { await context.close(); }
      results.push(row);
    }
  } finally { await browser.close(); }
  compareDesign(results);
  for (const row of results) {
    row.status = row.issues.length ? 'fail' : candidate ? 'candidate' : 'pass';
    if (!json && row.issues.length) console.error(row.key,row.issues.slice(0,4));
  }
  const failed = results.filter(r=>r.status==='fail').length;
  const review = summarize(results,source,candidate);
  writeFileSync(join(run,'review.json'),JSON.stringify(review,null,2)+'\n');
  const summary = {...meta,failed,run,results:results.map(({actual,before,diff,...rest})=>rest)};
  writeFileSync(join(run,'results.json'),JSON.stringify(summary,null,2)+'\n');
  writeFileSync(join(run,'index.html'),report(meta,results,review));
  if (!json) {
    console.log(matrix.length+' tampilan · '+failed+' gagal · '+(candidate?'kandidat, belum dibandingkan':'dibandingkan'));
    console.log('Laporan',join(run,'index.html'));
  }
  return {run,...review};
}
