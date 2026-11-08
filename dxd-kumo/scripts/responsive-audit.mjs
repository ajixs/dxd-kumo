// Responsive audit: for each page and viewport, assert no horizontal overflow
// (documentElement.scrollWidth <= innerWidth) and report offending elements.
// Usage: node scripts/responsive-audit.mjs [--base=http://...] [pages...]
import { chromium } from 'playwright-core';
const args = process.argv.slice(2);
const baseIdx = args.findIndex(a => a.startsWith('--base='));
const BASE = baseIdx !== -1 ? args[baseIdx].slice(7) : 'http://192.168.229.4:5144';
const pageArgs = args.filter(a => !a.startsWith('--base='));
const BASE_URL = BASE.replace(/\/$/, '');

const viewports = [
  { name: '320', width: 320, height: 640 },
  { name: '375', width: 375, height: 667 },
  { name: '390', width: 390, height: 844 },
  { name: '430', width: 430, height: 860 },
  { name: '768', width: 768, height: 1024 },
  { name: 'desktop', width: 1440, height: 900 },
];

const pages = pageArgs.length
  ? pageArgs
  : ['button','label','field','input','input-group','text','layer-card','icon','badge','grid','meter','collapsible','code','cloudflare-logo','surface','link','button-group','dropdown','popover','radio','switch','checkbox','slider','select','sensitive-input','tag-input','date-picker','combobox','tabs','table-of-contents','autocomplete','command-palette','loader','tooltip'];

const browser = await chromium.connectOverCDP('http://localhost:9222');
const results = [];

for (const vp of viewports) {
  const ctx = browser.contexts()[0];
  const page = await ctx.newPage();
  await page.setViewportSize({ width: vp.width, height: vp.height });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  for (const p of pages) {
    const url = `${BASE_URL}/#${p}`;
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    const r = await page.evaluate(() => {
      const innerW = window.innerWidth;
      const scrollW = document.documentElement.scrollWidth;
      const main = document.querySelector('main');
      const offenders = [];
      if (scrollW > innerW + 1) {
        document.querySelectorAll('body *').forEach(el => {
          const rect = el.getBoundingClientRect();
          if (rect.right > innerW + 1 && rect.width > 4) {
            // find nearest scrollable ancestor
            let anc = el.parentElement, scrollAnc = null;
            while (anc && anc !== document.body) {
              const o = getComputedStyle(anc).overflowX;
              if (o === 'auto' || o === 'scroll') { scrollAnc = anc; break; }
              anc = anc.parentElement;
            }
            if (!scrollAnc) {
              offenders.push({
                tag: el.tagName,
                cls: String(el.className || '').slice(0, 60),
                right: Math.round(rect.right),
                w: Math.round(rect.width),
              });
            }
          }
        });
      }
      return {
        innerW,
        scrollW,
        overflow: scrollW - innerW,
        offenders: offenders.slice(0, 5),
      };
    });
    if (r.overflow > 1) {
      results.push({ viewport: vp.name, page: p, ...r });
      console.log(`❌ [${vp.name}] #${p} overflow=${r.overflow}px (scrollW=${r.scrollW}, innerW=${r.innerW})`);
      for (const o of r.offenders) console.log(`   → <${o.tag}> .${o.cls} w=${o.w}`);
    } else {
      console.log(`✅ [${vp.name}] #${p}`);
    }
  }
  await page.close();
}
browser.close();

console.log('\n==== SUMMARY ====');
console.log(`Failing page/viewport combos: ${results.length}`);
for (const r of results) console.log(`  - ${r.viewport} #${r.page}: ${r.overflow}px`);
process.exit(0);
