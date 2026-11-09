// Responsive sweep for the Toast docs page (temporary, deleted after use).
// Clicks every demo button on the page at each viewport width and verifies
// that the opened toast (and the page) never overflows the viewport.
import { chromium } from 'playwright-core';

const viewports = [320, 360, 375, 390, 412, 430];
const browser = await chromium.connectOverCDP('http://localhost:9222');
const ctx = browser.contexts()[0];
const page = await ctx.newPage();
let failures = 0;

for (const width of viewports) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto('http://192.168.229.4:5144/toast-sweep.html', {
    waitUntil: 'domcontentloaded',
  });
  await page.waitForSelector('button', { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(1500);

  const buttons = await page.$$('button');
  const labels = [];
  for (const b of buttons) {
    const t = (await b.textContent())?.trim();
    if (t && !labels.includes(t)) labels.push(t);
  }

  for (const text of labels) {
    const btns = await page.$$('button');
    let target = null;
    for (const b of btns) {
      const t = (await b.textContent())?.trim();
      const visible = await b.isVisible().catch(() => false);
      if (t === text && visible) {
        target = b;
        break;
      }
    }
    if (!target) continue;
    try {
      await target.scrollIntoViewIfNeeded();
    } catch {}
    try {
      await target.click({ timeout: 5000 });
    } catch {
      continue;
    }
    await page.waitForTimeout(500);

    const result = await page.evaluate(() => {
      const offenders = [];
      // Toasts render in a fixed viewport at the bottom-right corner.
      const viewport = document.querySelector('[data-kumo-component="ToastViewport"]');
      if (!viewport) return { error: 'no toast viewport' };
      const vw = window.innerWidth;
      if (viewport.getBoundingClientRect().left < 0 || viewport.getBoundingClientRect().right > vw) {
        offenders.push(`viewport itself outside window`);
      }
      viewport.querySelectorAll('*').forEach((node) => {
        const r = node.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) return;
        if (r.right > vw + 1 || r.left < -1) {
          offenders.push(
            `${node.tagName} "${(node.textContent || '').slice(0, 40)}" left=${r.left.toFixed(0)} right=${r.right.toFixed(0)} vw=${vw}`
          );
        }
      });
      // Page-level horizontal overflow check.
      if (document.documentElement.scrollWidth > vw + 1) {
        offenders.push(
          `page overflow scrollWidth=${document.documentElement.scrollWidth} vw=${vw}`
        );
      }
      return { offenders };
    });

    if (result.error) {
      console.log(`[${width}] "${text}": ${result.error}`);
      failures++;
    } else if (result.offenders.length) {
      console.log(`[${width}] "${text}" OVERFLOW:`);
      result.offenders.slice(0, 5).forEach((o) => console.log('   ', o));
      failures++;
    } else {
      console.log(`[${width}] "${text}" OK`);
    }

    // Dismiss the toast before the next demo.
    const close = await page.$('[data-kumo-part="close"]');
    if (close) {
      await close.click().catch(() => {});
      await page.waitForTimeout(350);
    }
  }
}
console.log(failures === 0 ? 'ALL OK' : `FAILURES: ${failures}`);
await page.close();
