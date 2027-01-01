import { chromium } from 'playwright';
import { strict as assert } from 'node:assert';
import { existsSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const chrome = process.env.CHROME_PATH || ['/usr/bin/chromium','/usr/bin/google-chrome'].find(existsSync);
const browser = await chromium.launch({ executablePath: chrome });
const url = pathToFileURL(resolve('dist/gallery/index.html')).href;
const shots = process.env.KUMO_PREVIEW_DIR;
if (shots) mkdirSync(shots, {recursive:true});
const errors = [];
const page = await browser.newPage();
page.setDefaultTimeout(4000);
page.on('pageerror', e => { errors.push(e.message); console.error(e.message); });
const button = name => page.getByRole('button', {name, exact:true});
const tab = name => page.getByRole('tab', {name, exact:true});
const select = async (name, option) => {
  await page.getByRole('combobox', {name}).click();
  await page.getByRole('option', {name:option, exact:true}).click();
};
const render = async (width, route, theme) => {
  await page.setViewportSize({width, height:900});
  await page.goto(url + '#/' + route);
  await page.locator('.preview h1').waitFor();
  if ((await page.locator('html').getAttribute('data-mode')) !== theme)
    await button(theme === 'light' ? 'Tema terang' : 'Tema gelap').click();
  await page.locator('html[data-mode="'+theme+'"]').waitFor();
  if (shots) await page.screenshot({ path:join(shots, route+'-'+width+'-'+theme+'.png'),fullPage:true, animations:'disabled' });
  const overflow = await page.evaluate(() => [document.documentElement, ...document.querySelectorAll('.preview, .preview table, .preview form')].filter(el => el.scrollWidth > el.clientWidth + 1).map(el => [el.nodeName, el.clientWidth,el.scrollWidth]));
  assert.deepEqual(overflow, [], route+' '+width+': '+JSON.stringify(overflow));
};
try {
  for (const width of [1440, 768, 390, 320]) {
    for (const route of ['dashboard','resource-table','requirements','task-form','settings']) {
      for (const theme of ['dark','light']) await render(width, route, theme);
      await tab('Kode Svelte').click();
      assert.ok((await page.locator('pre code').innerText()).includes('@dxd/kumo/templates/'+route));
      if (width === 390) {
        await button('Salin kode').click();
        await page.getByRole('status').waitFor();
      }
      await tab('Pratinjau').click();
    }
    console.log(width + ': five templates, both themes, examples OK');
  }
  await button('Expand sidebar').click();
  assert.equal(await page.locator('[data-mobile=true] a').count(), 5);
  await page.screenshot({path:join(shots || '.','menu-check.png'),animations:'disabled'});
  await page.getByRole('link', {name:'Dashboard',exact:true}).click();
  await page.locator('[data-mobile=true][aria-hidden=true]').waitFor({state:'attached'});
  await select('Periode','Minggu lalu');
  await page.getByText('30',{exact:true}).waitFor();
  await page.getByRole('link',{name:'Layar penuh'}).click();
  await page.getByRole('link',{name:'Galeri template'}).click();
  await render(390,'resource-table','dark');
  await button('Berikutnya').click();
  await page.getByText('Impor data',{exact:false}).first().waitFor();
  const search = page.getByLabel('Cari tugas');
  await search.fill('validasi');
  await button('Aksi Validasi sesi').click();
  await page.getByRole('menuitem',{name:'Tandai selesai'}).click();
  await page.locator('tbody').getByText('Selesai',{exact:true}).waitFor();
  await select('Filter status','Terbuka');
  await page.getByText('Tidak ada tugas yang cocok.').waitFor();
  await render(390,'task-form','light');
  await page.getByLabel('Judul tugas').fill('   ');
  await button('Simpan tugas').click();
  await page.getByRole('alert').waitFor();
  await page.getByLabel('Judul tugas').fill('Tugas uji');
  await button('Simpan tugas').click();
  await page.getByText('Tugas tersimpan.').waitFor();
  await button('Atur ulang').click();
  assert.equal(await page.getByLabel('Judul tugas').inputValue(),'');
  await render(390,'settings','dark');
  const toggle = page.getByRole('switch',{name:'Ringkasan harian'});
  await toggle.click();
  await button('Batal').click();
  assert.equal(await toggle.getAttribute('aria-checked'),'false');
  await toggle.click();
  await button('Simpan').click();
  await page.getByText('Pengaturan tersimpan.').waitFor();
  await render(1440,'dashboard','light');
  const links = page.locator('aside[data-sidebar=sidebar] a');
  assert.equal(await links.count(), 5);
  await button('Collapse sidebar').click();
  await button('Expand sidebar').waitFor();
  assert.equal(await links.count(), 5);
  await button('Expand sidebar').click();
  await select('Lebar pratinjau','HP · 390 px');
  assert.equal(Math.round((await page.locator('.preview').boundingBox()).width),390);
  await page.getByRole('link',{name:'Detail kebutuhan',exact:true}).click();
  await page.getByRole('link',{name:/Buka demo M3/}).click();
  await button('Tinjau draf').waitFor();
  await page.getByRole('link',{name:'Galeri template'}).click();
  await page.locator('.preview article').waitFor();
  assert.deepEqual(errors,[]);
  console.log('Navigation, period, filtering, paging, row actions, form, settings and M3 passed');
} finally { await browser.close(); }
