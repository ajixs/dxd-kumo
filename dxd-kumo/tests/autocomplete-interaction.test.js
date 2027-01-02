import { describe, it, expect } from 'vitest';
import { render, fireEvent } from '@testing-library/svelte';
import Autocomplete from '../src/lib/custom/Autocomplete.svelte';
import EmptyHost from './AutocompleteEmptyHost.svelte';
import Host from './AutocompleteSizeHost.svelte';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const fruits = ['Apple', 'Apricot', 'Avocado', 'Banana', 'Blackberry'];

// Autocomplete sits on top of the bits-ui Combobox Root — parts (InputGroup/
// Content/Item) require the bits-ui context, so they are always rendered
// INSIDE the Autocomplete root.
//
// Interaction notes (bits-ui):
// - An item is selected via pointerdown → pointerup (not click).
// - The popup is portaled to <body> → query options from document.

function setInputValue(input, v) {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  setter.call(input, v);
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

async function openPopup(container, input) {
  await fireEvent.click(input);
  let opts = document.querySelectorAll('[role="option"]');
  if (opts.length === 0) await fireEvent.focus(input);
  opts = document.querySelectorAll('[role="option"]');
  return opts;
}

function clickItem(el) {
  el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, clientX: 5, clientY: 5 }));
  el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, cancelable: true, clientX: 5, clientY: 5 }));
}

describe('Autocomplete render', () => {
  it('renders input with role=combobox', () => {
    const { container, unmount } = render(Autocomplete, {
      props: { items: fruits, placeholder: 'fruit...' },
    });
    const input = container.querySelector('input');
    expect(input).toBeTruthy();
    expect(input.getAttribute('role')).toBe('combobox');
    unmount();
  });

  it('renders with label via Field wrapper', () => {
    const { container, unmount } = render(Autocomplete, {
      props: { items: fruits, label: 'Fruit', placeholder: 'p' },
    });
    expect(container.textContent).toContain('Fruit');
    const input = container.querySelector('input');
    expect(input).toBeTruthy();
    unmount();
  });

  it('applies size class from the root size prop', async () => {
    const sizes = { xs: 'h-5', sm: 'h-6.5', base: 'h-9', lg: 'h-10' };
    for (const [size, cls] of Object.entries(sizes)) {
      const { container, unmount } = render(Autocomplete, {
        props: { items: fruits, size, placeholder: 'p' },
      });
      const input = container.querySelector('input');
      expect(input.classList.contains(cls), `${size} should have ${cls}`).toBe(true);
      unmount();
    }
  });

  it('renders disabled input when disabled', () => {
    const { container, unmount } = render(Autocomplete, {
      props: { items: fruits, disabled: true, placeholder: 'p' },
    });
    const input = container.querySelector('input');
    expect(input.disabled).toBe(true);
    unmount();
  });
});

describe('Autocomplete interaction', () => {
  it('clicking an item selects that item (not the one below)', async () => {
    const { container, unmount } = render(Autocomplete, {
      props: { items: fruits, placeholder: 'fruit...' },
    });
    const input = container.querySelector('input');

    let options = await openPopup(container, input);
    expect(options.length).toBe(fruits.length);

    clickItem(options[0]);
    await new Promise((r) => setTimeout(r, 10));
    expect(input.value).toBe('Apple');

    // Clear, reopen, click the 3rd item → 'Avocado'.
    setInputValue(input, '');
    await new Promise((r) => setTimeout(r, 10));
    options = await openPopup(container, input);
    expect(options.length).toBe(fruits.length);
    clickItem(options[2]);
    await new Promise((r) => setTimeout(r, 10));
    expect(input.value).toBe('Avocado');

    unmount();
  });

  it('ArrowDown then Enter selects the first item', async () => {
    const { container, unmount } = render(Autocomplete, {
      props: { items: fruits, placeholder: 'fruit...' },
    });
    const input = container.querySelector('input');
    await fireEvent.focus(input);
    await fireEvent.keyDown(input, { key: 'ArrowDown' });
    await new Promise((r) => setTimeout(r, 20));
    await fireEvent.keyDown(input, { key: 'Enter' });
    await new Promise((r) => setTimeout(r, 20));
    expect(input.value).toBe('Apple');

    unmount();
  });

  it('two ArrowDowns then Enter selects the second item', async () => {
    const { container, unmount } = render(Autocomplete, {
      props: { items: fruits, placeholder: 'fruit...' },
    });
    const input = container.querySelector('input');
    await fireEvent.focus(input);
    await fireEvent.keyDown(input, { key: 'ArrowDown' });
    await fireEvent.keyDown(input, { key: 'ArrowDown' });
    await new Promise((r) => setTimeout(r, 20));
    await fireEvent.keyDown(input, { key: 'Enter' });
    await new Promise((r) => setTimeout(r, 20));
    expect(input.value).toBe('Apricot');

    unmount();
  });

  it('Escape closes the popup without changing the value', async () => {
    const { container, unmount } = render(Autocomplete, {
      props: { items: fruits, placeholder: 'fruit...' },
    });
    const input = container.querySelector('input');
    const options = await openPopup(container, input);
    expect(options.length).toBeGreaterThan(0);
    await fireEvent.keyDown(input, { key: 'Escape' });
    await new Promise((r) => setTimeout(r, 50));
    const closed = document.querySelectorAll('[role="option"]');
    expect(closed.length).toBe(0);
    expect(input.value).toBe('');

    unmount();
  });

  it('typing filters the suggestion list', async () => {
    const { container, unmount } = render(Autocomplete, {
      props: { items: fruits, placeholder: 'fruit...' },
    });
    const input = container.querySelector('input');
    await openPopup(container, input);

    setInputValue(input, 'ba');
    await new Promise((r) => setTimeout(r, 20));
    let options = document.querySelectorAll('[role="option"]');
    expect(options.length).toBe(1);
    expect(options[0].textContent.trim()).toBe('Banana');

    setInputValue(input, 'zzz');
    await new Promise((r) => setTimeout(r, 20));
    options = document.querySelectorAll('[role="option"]');
    expect(options.length).toBe(0);

    unmount();
  });

  it('handles object items ({value,label}) without crashing (With Field)', async () => {
    const languages = [
      { value: 'en', label: 'English' },
      { value: 'de', label: 'Deutsch' },
      { value: 'fr', label: 'Français' },
    ];
    const { container, unmount } = render(Autocomplete, {
      props: { items: languages, label: 'Language', placeholder: 'p' },
    });
    const input = container.querySelector('input');
    const options = await openPopup(container, input);
    expect(options.length).toBe(languages.length);
    // isSelected is used by Item — must not throw for object items.
    clickItem(options[1]);
    await new Promise((r) => setTimeout(r, 10));
    expect(input.value).toBe('Deutsch');

    unmount();
  });

  it('keeps typed text when popup closes (free-form)', async () => {
    const { container, unmount } = render(Autocomplete, {
      props: { items: fruits, placeholder: 'fruit...' },
    });
    const input = container.querySelector('input');
    await openPopup(container, input);

    setInputValue(input, 'blueberry smoothie');
    await new Promise((r) => setTimeout(r, 20));
    await fireEvent.keyDown(input, { key: 'Escape' });
    await new Promise((r) => setTimeout(r, 50));
    // Free-form: the typed text is NOT reset when the popup closes.
    expect(input.value).toBe('blueberry smoothie');

    unmount();
  });

  it('shows Empty message when no items match the filter', async () => {
    const { container, unmount } = render(EmptyHost, {
      props: { items: fruits, placeholder: 'fruit...' },
    });
    const input = container.querySelector('input');
    // Type a query with no match → Empty message appears, popup stays open.
    await openPopup(container, input);
    setInputValue(input, 'zzz-no-match');
    await new Promise((r) => setTimeout(r, 20));

    const popup = document.querySelector('[data-kumo-part="popup"]');
    expect(popup).not.toBeNull();
    expect(popup.classList.contains('hidden')).toBe(false);
    const empty = document.querySelector('[data-kumo-part="empty"]');
    expect(empty).not.toBeNull();
    expect(empty.textContent).toBe('No fruits found.');
    expect(document.querySelectorAll('[role="option"]').length).toBe(0);

    unmount();
  });

  it('hides Empty message when items match the filter', async () => {
    const { container, unmount } = render(EmptyHost, {
      props: { items: fruits, placeholder: 'fruit...' },
    });
    const input = container.querySelector('input');
    await openPopup(container, input);
    setInputValue(input, 'Apple');
    await new Promise((r) => setTimeout(r, 20));

    expect(document.querySelector('[data-kumo-part="empty"]')).toBeNull();
    expect(document.querySelectorAll('[role="option"]').length).toBe(1);

    unmount();
  });
});

describe('Autocomplete — upstream API parity', () => {
  it('exposes useFilter on the compound (docs teach it)', () => {
    // Upstream: `useFilter: AutocompleteBase.useFilter`. The Filtering section
    // tells users to write `const { contains } = Autocomplete.useFilter()`, so
    // this must exist or that documented snippet throws.
    expect(typeof Autocomplete.useFilter).toBe('function');
  });

  it('useFilter matches accents, unlike a naive toLowerCase', () => {
    const { contains } = Autocomplete.useFilter();
    expect(contains('Čeština', 'cestina')).toBe(true);
    expect(contains('Español', 'espanol')).toBe(true);
    expect(contains('Türkçe', 'turkce')).toBe(true);
    // the naive form is what the docs must NOT regress to
    expect('Čeština'.toLowerCase().includes('cestina')).toBe(false);
  });

  it('InputGroup takes `size` directly, like upstream', async () => {
    // Upstream puts size on InputGroup (not the root). Before this was fixed,
    // <Autocomplete.InputGroup size="xs"> rendered base size AND leaked
    // size="xs" as an invalid attribute on <input>.
    const sizes = { xs: 'h-5', sm: 'h-6.5', base: 'h-9', lg: 'h-10' };
    for (const [size, cls] of Object.entries(sizes)) {
      const { container, unmount } = render(Host, { props: { size } });
      const input = container.querySelector('input');
      expect(input.classList.contains(cls), `InputGroup ${size} should have ${cls}`).toBe(true);
      expect(input.getAttribute('size')).toBeNull();
      unmount();
    }
  });
});

describe('Autocomplete doc — code examples are Svelte, not React', () => {
  const DOC = readFileSync(
    join(process.cwd(), 'src/lib/docs/AutocompleteDoc.svelte'),
    'utf8'
  );
  const DEMO_DIR = join(process.cwd(), 'src/lib/docs/demos/autocomplete');
  const DEMO_SOURCES = readdirSync(DEMO_DIR)
    .filter((f) => f.endsWith('.svelte'))
    .map((f) => readFileSync(join(DEMO_DIR, f), 'utf8'));
  const SNIPPETS = [DOC, ...DEMO_SOURCES].join('\n');

  it('shows no React-only syntax in the snippets', () => {
    // The port translates React to Svelte (AGENTS.md: render props -> snippets,
    // hooks -> runes). Showing `{(item) => <Item/>}` or `onValueChange` gives
    // users code that cannot run.
    for (const bad of ['useCallback', 'onValueChange={', '{(item) =>', '{(group) =>', 'servers.map(']) {
      expect(SNIPPETS, `snippet still uses ${bad}`).not.toContain(bad);
    }
  });

  it('shows the Svelte snippet + bind:value forms instead', () => {
    expect(SNIPPETS).toContain('{#snippet render(item)}');
    expect(SNIPPETS).toContain('bind:value');
  });

  it('shows size on InputGroup, matching the prose and the live demo', () => {
    expect(SNIPPETS).toContain('Autocomplete.InputGroup size="xs"');
    expect(SNIPPETS).toContain('Autocomplete.InputGroup size="lg"');
  });

  it('keeps the upstream error message verbatim', () => {
    expect(SNIPPETS).toContain('Please enter a valid country');
    expect(SNIPPETS).not.toContain('Please select a valid country');
  });
});

describe('Autocomplete — every documented part exists and is exported', () => {
  const DOC = readFileSync(
    join(process.cwd(), 'src/lib/docs/AutocompleteDoc.svelte'),
    'utf8'
  );
  const DEMO_DIR = join(process.cwd(), 'src/lib/docs/demos/autocomplete');
  const SNIPPETS = [
    DOC,
    ...readdirSync(DEMO_DIR)
      .filter((f) => f.endsWith('.svelte'))
      .map((f) => readFileSync(join(DEMO_DIR, f), 'utf8')),
  ].join('\n');

  it('every Autocomplete.X named in the docs resolves on the compound', () => {
    // The "Additional Sub-components" list names Collection, Separator, etc. If a
    // part is documented but missing, users copy an import that is undefined.
    const refs = new Set(
      [...SNIPPETS.matchAll(/Autocomplete\.([A-Z]\w+|useFilter)/g)].map((m) => m[1])
    );
    expect(refs.size).toBeGreaterThan(5);
    const missing = [...refs].filter((r) => Autocomplete[r] === undefined).sort();
    expect(missing, `documented but missing: ${missing.join(', ')}`).toEqual([]);
  });

  it('Collection is exported from all three surfaces', async () => {
    // AGENTS.md: compound file, index.js barrel, and components/<name>.js must
    // all agree, or one import path silently yields undefined.
    expect(Autocomplete.Collection).toBeTruthy();

    const barrel = await import('../src/lib/custom/index.js');
    expect(barrel.AutocompleteCollection).toBeTruthy();

    const granular = await import('../src/lib/components/autocomplete.js');
    expect(granular.AutocompleteCollection).toBeTruthy();
  });

  it('every code snippet compiles as Svelte', async () => {
    const { compile } = await import('svelte/compiler');
    const DEMO_DIR = join(process.cwd(), 'src/lib/docs/demos/autocomplete');
    const constSnippets = [...DOC.matchAll(/const (\w+Code) = `([\s\S]*?)`;/g)];
    const demoFiles = readdirSync(DEMO_DIR).filter((f) => f.endsWith('.svelte'));
    const demoSnippets = demoFiles.map((file) => [
      file,
      readFileSync(join(DEMO_DIR, file), 'utf8'),
    ]);
    expect(constSnippets.length + demoSnippets.length).toBeGreaterThan(5);

    const broken = [];
    for (const [name, raw] of [
      ...constSnippets.map(([, name, raw]) => [name, raw.replace(/\\\//g, '/')]),
      ...demoSnippets,
    ]) {
      // A bare import line is not a component.
      if (/^\s*import\s/.test(raw.trim()) && raw.trim().split('\n').length === 1) continue;
      try {
        compile(raw, { generate: 'client' });
      } catch (e) {
        broken.push(`${name}: ${e.message.split('\n')[0]}`);
      }
    }
    expect(broken, broken.join('\n')).toEqual([]);
  });
});

describe('Autocomplete — popup hides when nothing matches (upstream state.empty)', () => {
  /**
   * Upstream: `state.empty && "hidden"` on the Popup — the whole popup is hidden
   * when no item passes the filter.
   *
   * The port used a Tailwind `hidden` class, which never worked: bits-ui writes
   * `display: flex` as an INLINE style on the popup, and inline styles outrank
   * classes. Measured before the fix: display stayed `flex`, the popup rendered
   * 12px tall and 878px wide — a visible empty box.
   *
   * jsdom does not cascade `!important` against inline styles the way a browser
   * does, so this asserts the contract: the attribute is set, and a rule keyed on
   * that attribute uses `display: none !important`.
   */
  const CONTENT = readFileSync(
    join(process.cwd(), 'src/lib/custom/AutocompleteContent.svelte'),
    'utf8'
  );
  const BINDING = readFileSync(
    join(process.cwd(), 'src/lib/styles/binding.css'),
    'utf8'
  );

  it('Content sets data-kumo-empty when the filtered list is empty', () => {
    expect(CONTENT).toContain("data-kumo-empty={hidePopup ? 'true' : undefined}");
    // the class-based approach must not come back
    expect(CONTENT).not.toContain("hidePopup && 'hidden'");
  });

  it('a rule hides the popup by attribute, with !important to beat inline style', () => {
    const rule = BINDING.match(
      /\[data-kumo-component='Autocomplete'\]\[data-kumo-part='popup'\]\[data-kumo-empty='true'\]\s*\{([^}]*)\}/
    )?.[1];
    expect(rule, 'hide rule missing from binding.css').toBeTruthy();
    expect(rule).toMatch(/display:\s*none\s*!important/);
  });

  it('Empty still keeps the popup visible (consumer opted in)', () => {
    // hidePopup is `isEmpty && !ctxRoot.hasEmpty`, so registering an Empty part
    // must suppress the attribute. This is why Empty is not used in the docs, but
    // the component behaviour stays intact.
    expect(CONTENT).toContain('isEmpty && !ctxRoot.hasEmpty');
  });
});
