import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { readUpstream } from './upstream.js';

/**
 * Accessibility page audit.
 *
 * Reference: original/.../pages/accessibility.mdx
 *
 * This page is prose only: 0 ComponentExamples, 0 tables, 0 snippets. So the
 * audit is not about rendering. It is about whether the page's CLAIMS are true
 * of this package. Two were not.
 *
 * 1. "some components provide props like `initialFocus` and `finalFocus`".
 *    Neither prop exists here, and neither exists upstream either — a grep over
 *    original/packages/kumo/src returns zero occurrences. The sentence was copied
 *    faithfully from the reference, which makes it an upstream doc bug that this
 *    port inherited. A reader would search the API for two props that were never
 *    implemented.
 *
 *    The upstream sentence is kept so the page still matches the reference, and a
 *    note underneath names the focus props that DO exist: Tabs
 *    `activateOnFocus`, Sidebar `shouldRestoreFocus`, Toolbar
 *    `focusableWhenDisabled`.
 *
 * 2. "are tested on a broad spectrum of browsers, devices, platforms, screen
 *    readers, and environments". That describes Cloudflare's testing of the React
 *    library. This package has not been tested on that spectrum, and repeating
 *    the claim would be false. A note lists what is actually verified and states
 *    plainly what is not: no JAWS/NVDA/VoiceOver/TalkBack, no iOS or Android, no
 *    Firefox or Safari.
 *
 * The claims that ARE true were verified, in the browser where possible:
 * - "adhere to the WAI-ARIA Authoring Practices ... keyboard accessibility":
 *   Tabs responds to ArrowRight, End and Home; Select opens and closes on Escape.
 * - "Field, Input, and Checkbox automatically associate form controls": the text
 *   input gets `id` + `<label for>` + `aria-describedby` pointing at its
 *   description; each checkbox has a real accessible name ("Accept terms and
 *   conditions", "Enable notifications", ...).
 */
afterEach(cleanup);

const ROOT = process.cwd();
const DOC = readFileSync(join(ROOT, 'src/lib/docs/AccessibilityDoc.svelte'), 'utf8');
// This page has NO <script> block, so the usual "slice from </script>" helper
// would start at index 8 and eat the first characters of the markup.
const scriptEnd = DOC.lastIndexOf('</script>');
const MARKUP = scriptEnd === -1 ? DOC : DOC.slice(scriptEnd + '</script>'.length);
const UPSTREAM = readUpstream('packages/kumo-docs-astro/src/pages/accessibility.mdx');

/**
 * Reduce markup to the text a reader actually sees: drop tags (keeping their
 * inner text), collapse whitespace. Matching against raw markup is wrong here
 * because a link or a <strong> splits a sentence, and matching against raw
 * source is wrong because line-wrapping splits it differently.
 */
const flat = (s) =>
  s
    .replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();

describe('Accessibility — page structure matches the reference', () => {
  it('keeps the reference heading sequence', () => {
    const expected = [
      'Keyboard Navigation', 'Focus Management', 'Color Contrast',
      'Accessible Labels', 'Testing',
    ];
    const actual = [...MARKUP.matchAll(/<h([234])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) =>
      m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    );
    expect(actual).toEqual(expected);
  });

  it('is a prose page: no demos, no PropsTables, no snippets', () => {
    expect((MARKUP.match(/<ComponentExample/g) ?? []).length).toBe(0);
    expect((MARKUP.match(/<PropsTable/g) ?? []).length).toBe(0);
    expect((MARKUP.match(/<Snippet/g) ?? []).length).toBe(0);
  });

  it('keeps the reference prose verbatim', () => {
    const claims = [
      'adhere to the WAI-ARIA Authoring Practices',
      'provide basic keyboard accessibility out of the box',
      'arrow keys, alphanumeric keys',
      'manage focus automatically following a user interaction',
      "it's the developer's responsibility to visually indicate focus",
      'minimum requirements for color contrast',
      'automatically associate form controls',
      'require accessible names provided by markup features',
    ];
    const body = flat(MARKUP);
    for (const claim of claims) {
      expect(body, `missing prose: ${claim}`).toContain(claim);
    }
  });

  it('the keyboard section names the keys it promises', () => {
    for (const key of ['Home', 'End', 'Enter', 'Esc']) {
      expect(MARKUP).toContain(`<kbd`);
      expect(MARKUP).toContain(key);
    }
  });
});

describe('Accessibility — initialFocus/finalFocus do not exist (the bug)', () => {
  it('neither prop exists anywhere in this package', () => {
    const files = readdirSync(join(ROOT, 'src/lib/custom')).filter((f) => f.endsWith('.svelte'));
    const offenders = files.filter((f) => {
      const src = readFileSync(join(ROOT, 'src/lib/custom', f), 'utf8');
      return /initialFocus|finalFocus/.test(src);
    });
    expect(offenders, `props that should not exist: ${offenders.join(', ')}`).toEqual([]);
  });

  it('nor in the registry, so a reader cannot find them there either', () => {
    const registryDir = join(ROOT, 'src/lib/docs/registry');
    const registry = readdirSync(registryDir)
      .map((file) => readFileSync(join(registryDir, file), 'utf8'))
      .join('\n');
    expect(registry).not.toMatch(/initialFocus|finalFocus/);
  });

  it.skipIf(!UPSTREAM)('upstream does not have them either, which is why the sentence survived', () => {
    // If upstream ever adds them, this test fails and the note must be revisited.
    const upstreamSrc = readUpstream('packages/kumo/src/components/dialog/dialog.tsx');
    expect(upstreamSrc).not.toMatch(/initialFocus|finalFocus/);
    expect(UPSTREAM).toContain('initialFocus');
  });

  it('the page says so, and names the props that do exist', () => {
    const body = flat(MARKUP);
    expect(body).toContain('not implemented in this package');
    expect(body).toContain('not implemented upstream either');
    for (const real of ['activateOnFocus', 'shouldRestoreFocus', 'focusableWhenDisabled']) {
      expect(body, `the note does not mention ${real}`).toContain(real);
    }
  });

  it('the props the note names really exist', () => {
    const check = (file, prop) => {
      const src = readFileSync(join(ROOT, 'src/lib/custom', file), 'utf8');
      expect(src, `${prop} missing from ${file}`).toContain(prop);
    };
    check('TabsRoot.svelte', 'activateOnFocus');
    check('SidebarRoot.svelte', 'shouldRestoreFocus');
    check('ToolbarButton.svelte', 'focusableWhenDisabled');
  });
});

describe('Accessibility — the testing claim is scoped honestly', () => {
  it('the page does not claim this port was tested across that spectrum', () => {
    const body = flat(MARKUP);
    // The upstream sentence is kept, but it must be followed by the correction.
    expect(body).toContain('describes the testing done on the upstream React library');
    expect(body).toContain('has not been tested across that spectrum');
  });

  it('it names what is NOT tested, not just what is', () => {
    const body = flat(MARKUP);
    expect(body).toContain('not been tested with JAWS, NVDA, VoiceOver or TalkBack');
    expect(body).toContain('Firefox and Safari');
  });

  it('it names what IS verified', () => {
    const body = flat(MARKUP);
    expect(body).toContain('jsdom suite');
    expect(body).toContain('test:layout');
    expect(body).toContain('320, 390, 1023, 1024 and 1280px');
  });

  it('the correction notes are visible, not HTML comments', () => {
    // Both notes must sit in markup, outside any <!-- --> block.
    const withoutComments = MARKUP.replace(/<!--[\s\S]*?-->/g, '');
    const noteCount = (flat(withoutComments).match(/Note for this port:/g) ?? []).length;
    expect(noteCount, 'a correction note is hidden in a comment').toBe(2);
  });
});

describe('Accessibility — the claims that are true stay true', () => {
  it('Field and Input really do associate the label and the description', async () => {
    const { default: Host } = await import('./fixtures/A11yHost.svelte');
    const { container } = render(Host);
    // The component omits the `type` attribute (the browser default is text), so
    // match on the property, not the attribute.
    const input = [...container.querySelectorAll('input')].find((i) => i.type === 'text');
    expect(input, 'no text input').toBeTruthy();
    expect(input.id, 'input has no id, so <label for> cannot reach it').toBeTruthy();

    const label = container.querySelector(`label[for="${input.id}"]`);
    expect(label, 'no label points at the input').toBeTruthy();
    expect(label.textContent).toContain('Worker name');

    const describedBy = input.getAttribute('aria-describedby');
    expect(describedBy, 'description is not wired up').toBeTruthy();
    expect(container.querySelector(`#${describedBy}`), 'aria-describedby points nowhere').toBeTruthy();
  });

  it('Checkbox exposes a real accessible name, not just visible text', async () => {
    const { default: Host } = await import('./fixtures/A11yHost.svelte');
    const { container } = render(Host);
    const box = container.querySelector('[role="checkbox"]');
    expect(box, 'no checkbox').toBeTruthy();
    // Either aria-label, or a wrapping <label>, or aria-labelledby.
    const named =
      box.getAttribute('aria-label') ||
      box.closest('label')?.textContent?.trim() ||
      (box.getAttribute('aria-labelledby')
        ? container.querySelector(`#${box.getAttribute('aria-labelledby')}`)?.textContent
        : null);
    expect(named, 'checkbox has no accessible name').toBeTruthy();
    expect(named).toContain('Enable logging');
  });

  it('the page points at the APG and WCAG, like the reference', () => {
    expect(MARKUP).toContain('https://www.w3.org/WAI/ARIA/apg/');
    expect(MARKUP).toContain('https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/');
    expect(MARKUP).toContain('https://www.w3.org/WAI/WCAG21/Understanding/focus-visible.html');
    expect(MARKUP).toContain('https://www.myndex.com/APCA/');
  });
});
