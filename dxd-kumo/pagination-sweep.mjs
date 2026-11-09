// Responsive audit for the Pagination docs page (temp entry audit-pagination.html).
import { chromium } from 'playwright-core';

const browser = await chromium.connectOverCDP('http://localhost:9222');
const page = await browser.newPage();
const widths = [320, 360, 375, 390, 412, 430];
let failures = 0;

for (const width of widths) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto('http://localhost:5199/audit-pagination.html', { waitUntil: 'networkidle0', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 2500));

  const result = await page.evaluate(() => {
    const doc = document.documentElement;
    const issues = [];
    // Horizontal overflow beyond 1px tolerance on the document
    if (doc.scrollWidth > doc.clientWidth + 1) {
      issues.push(`document scrollWidth ${doc.scrollWidth} > clientWidth ${doc.clientWidth}`);
    }
    // Any pagination element escaping the viewport (popups/portals excluded
    // and code blocks that scroll inside their own container do not count).
    const offenders = [];
    for (const el of document.querySelectorAll('[data-slot^="pagination"]')) {
      const r = el.getBoundingClientRect();
      if (r.width === 0) continue;
      if (r.right > doc.clientWidth + 1 && r.left < doc.clientWidth) {
        offenders.push(`${el.getAttribute('data-slot')} right=${Math.round(r.right)}`);
      }
    }
    if (offenders.length) issues.push('pagination overflow: ' + offenders.join(' | '));
    const paginations = document.querySelectorAll('[data-slot="pagination"]').length;
    const navs = document.querySelectorAll('[data-slot="pagination-controls"]').length;
    return { issues, paginations, navs, scrollWidth: doc.scrollWidth };
  });

  console.log(`viewport ${width}px: paginations=${result.paginations} controls=${result.navs} scrollW=${result.scrollWidth} ${result.issues.length ? 'FAIL ' + result.issues.join(' ; ') : 'OK'}`);
  if (result.issues.length) failures++;
}

await page.close();
await browser.close();
console.log(failures === 0 ? 'ALL VIEWPORTS OK' : `${failures} viewport(s) with issues`);
process.exit(failures === 0 ? 0 : 1);
