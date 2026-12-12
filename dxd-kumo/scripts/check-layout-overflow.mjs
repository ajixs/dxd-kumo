#!/usr/bin/env node
/**
 * Layout overflow regression check.
 *
 * The docs shell is a hash router, so every page shares one document. A page
 * whose content is wider than the viewport does not scroll internally — it
 * pushes the whole document sideways, which reads as "broken" on phones.
 *
 * This script boots the real dev server, loads every documented route in a real
 * browser at several viewport widths, and fails if `scrollWidth` exceeds
 * `clientWidth`. jsdom cannot do this: it runs no layout at all.
 *
 * Usage:
 *   node scripts/check-layout-overflow.mjs            # boot a server, then check
 *   BASE_URL=http://localhost:5144 node scripts/…     # reuse a running server
 *   WIDTHS=320,390 node scripts/…                     # custom widths
 *   ROUTES=button,tooltip node scripts/…              # subset (faster loop)
 *
 * Exit code 0 = no overflow anywhere, 1 = at least one route overflows.
 */
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { NAV_STATIC, NAV_COMPONENTS, NAV_CHARTS, NAV_BLOCKS } from '../src/lib/docs/nav-data.js';

const PORT = Number(process.env.PORT ?? 5199);
const WIDTHS = (process.env.WIDTHS ?? '320,390,1280').split(',').map(Number);
const HEIGHT = 844;
const BASE_URL = process.env.BASE_URL ?? `http://127.0.0.1:${PORT}`;
// A route may legitimately be a pixel off due to sub-pixel rounding.
const TOLERANCE = 1;

function allRoutes() {
  const slugs = [
    ...NAV_STATIC.map((x) => x.slug),
    ...NAV_COMPONENTS.map((x) => (typeof x === 'string' ? x : x.slug)),
    ...NAV_CHARTS.map((x) => x.slug),
    ...NAV_BLOCKS.map((x) => (typeof x === 'string' ? `blocks/${x}` : x.slug)),
  ];
  // `blocks/` itself is a nav group, not a page.
  return [...new Set(slugs)].filter((s) => s && !s.endsWith('/'));
}

async function waitForServer(url, timeoutMs = 60_000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      const res = await fetch(url, { method: 'GET' });
      if (res.ok) return;
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`dev server did not become ready at ${url}`);
}

// `npx` is a `.cmd` shim on Windows and Node refuses to spawn one without a
// shell, so run Vite's entry point with the current Node binary instead. Same
// binary on every platform, no shell quoting to worry about.
const VITE_BIN = join(
  dirname(fileURLToPath(import.meta.url)),
  '..',
  'node_modules',
  'vite',
  'bin',
  'vite.js'
);

function startServer() {
  const child = spawn(
    process.execPath,
    [VITE_BIN, '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'],
    { stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, BROWSER: 'none' } }
  );
  child.stdout.on('data', () => {});
  child.stderr.on('data', () => {});
  return child;
}

async function loadRoute(page, url) {
  // A hash change does not reload the document, so `goto` on the same document
  // would keep the PREVIOUS page mounted. Blank out first to force a fresh mount.
  await page.goto('about:blank');
  await page.goto(url, { waitUntil: 'load', timeout: 45_000 });
  // Wait until the routed page has actually painted its content.
  await page.waitForFunction(
    () => {
      const main = document.querySelector('main');
      return !!main && (main.innerText ?? '').trim().length > 40;
    },
    { timeout: 20_000 }
  );
  // Let late layout (fonts, async demos, charts) settle.
  await page.waitForTimeout(300);
}

/**
 * Measure at the CURRENT viewport. Resizing the same document is both correct
 * (the app is responsive via CSS media queries, not JS re-mounts) and far
 * cheaper than reloading the page for every width.
 */
async function measureViewport(page) {
  return page.evaluate(() => {
    const doc = document.documentElement;
    const overflow = doc.scrollWidth - doc.clientWidth;
    // Name the widest leaking element so a failure is actionable.
    let worst = null;
    if (overflow > 1) {
      const cw = doc.clientWidth;
      const clipped = (el) => {
        let n = el.parentElement;
        while (n && n !== doc) {
          const ox = getComputedStyle(n).overflowX;
          if (/(auto|scroll|hidden)/.test(ox)) return true;
          n = n.parentElement;
        }
        return false;
      };
      for (const el of document.querySelectorAll('main *')) {
        const r = el.getBoundingClientRect();
        if (r.width <= 0 || r.right <= cw + 1) continue;
        if (clipped(el)) continue;
        if (!worst || r.width > worst.w) {
          worst = {
            w: Math.round(r.width),
            tag: el.tagName,
            cls: String(el.className ?? '').slice(0, 70),
          };
        }
      }
    }
    return { overflow, worst };
  });
}

const KNOWN_CHROME = [
  // Windows (this repo's second dev host).
  join(process.env.PROGRAMFILES ?? 'C:/Program Files', 'Google/Chrome/Application/chrome.exe'),
  join(
    process.env['PROGRAMFILES(X86)'] ?? 'C:/Program Files (x86)',
    'Google/Chrome/Application/chrome.exe'
  ),
  join(process.env.LOCALAPPDATA ?? '', 'Google/Chrome/Application/chrome.exe'),
  join(process.env.PROGRAMFILES ?? 'C:/Program Files', 'Microsoft/Edge/Application/msedge.exe'),
  // Linux (the original dev host).
  '/home/dian/browsers/chrome-linux64/chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

function existingChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  for (const p of KNOWN_CHROME) {
    try {
      if (existsSync(p)) return p;
    } catch {
      /* ignore */
    }
  }
  return null;
}

/**
 * Returns { browser, owns } — `owns` is false when we attached to somebody
 * else's Chrome over CDP, in which case we must NOT close the browser.
 */
async function launchBrowser() {
  const exe = existingChrome();
  if (exe) {
    try {
      return { browser: await chromium.launch({ headless: true, executablePath: exe }), owns: true };
    } catch (err) {
      console.log(`  (could not launch ${exe}: ${String(err.message).split('\n')[0]})`);
    }
  }
  try {
    return { browser: await chromium.launch({ headless: true }), owns: true };
  } catch {
    const cdp = process.env.CDP_URL ?? 'http://127.0.0.1:9222';
    console.log(`  (bundled Chromium unavailable, attaching over CDP at ${cdp})`);
    return { browser: await chromium.connectOverCDP(cdp), owns: false };
  }
}

async function main() {
  const routes = process.env.ROUTES
    ? process.env.ROUTES.split(',').map((s) => s.trim()).filter(Boolean)
    : allRoutes();

  let server = null;
  if (!process.env.BASE_URL) {
    server = startServer();
    await waitForServer(BASE_URL);
  }

  const { browser, owns } = await launchBrowser();
  const failures = [];
  let checked = 0;

  try {
    const context = owns
      ? await browser.newContext()
      : (browser.contexts()[0] ?? (await browser.newContext()));
    const page = await context.newPage();
    const pageErrors = [];
    page.on('pageerror', (e) => pageErrors.push(e.message.split('\n')[0]));

    for (const route of routes) {
      const url = `${BASE_URL}/#${route}`;
      pageErrors.length = 0;
      try {
        await loadRoute(page, url);
        for (const width of WIDTHS) {
          await page.setViewportSize({ width, height: HEIGHT });
          // Let media queries and any resize observer settle.
          await page.waitForTimeout(120);
          const { overflow, worst } = await measureViewport(page);
          checked += 1;
          if (overflow > TOLERANCE) failures.push({ width, route, overflow, worst });
        }
      } catch (err) {
        failures.push({ width: '-', route, error: String(err.message).slice(0, 120) });
      }
      if (process.env.VERBOSE) console.log(`  · ${route}`);
      if (pageErrors.length) {
        const unique = [...new Set(pageErrors)];
        console.log(`  ✗ ${route}: ${unique[0]}`);
        failures.push({ width: '-', route, error: unique[0] });
      }
    }

  } finally {
    // Only close a browser we started; a CDP-attached one belongs to the user.
    if (owns) await browser.close();
    if (server) server.kill('SIGTERM');
  }

  if (!failures.length) {
    console.log(
      `✓ layout: ${checked} page/width combinations, no horizontal overflow ` +
        `(${routes.length} routes × ${WIDTHS.join('/')}px)`
    );
    return;
  }

  console.log(`\n✗ ${failures.length} horizontal overflow failure(s):\n`);
  for (const f of failures) {
    if (f.error) {
      console.log(`  ${f.width}px  ${f.route}  → ${f.error}`);
      continue;
    }
    const w = f.worst ? `  widest leak: <${f.worst.tag}> ${f.worst.w}px "${f.worst.cls}"` : '';
    console.log(`  ${f.width}px  ${f.route}  → +${f.overflow}px${w}`);
  }
  console.log('\nFix: keep the demo inside its preview (flex-wrap, max-w-full, or an');
  console.log('inner overflow-x-auto) instead of letting it widen the document.\n');
  process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
