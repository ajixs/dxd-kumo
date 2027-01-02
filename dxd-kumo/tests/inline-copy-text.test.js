import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { tick } from 'svelte';
import InlineCopyText from '../src/lib/custom/InlineCopyText.svelte';
import InlineCopyTextLiteral from './fixtures/InlineCopyTextLiteral.svelte';
import InlineCopyTextRich from './fixtures/InlineCopyTextRich.svelte';

describe('InlineCopyText', () => {
  let writeText;

  beforeEach(() => {
    writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText,
      },
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    cleanup();
  });

  const clickCopyButton = async (
    button,
    container = document.body,
  ) => {
    if (!button) {
      button = container.querySelector('button[aria-label="Copy to clipboard"]');
    }
    fireEvent.click(button);
    // Flush microtasks so the awaited navigator.clipboard.writeText resolves
    // and `copied` flips to true.
    await tick();
    await Promise.resolve();
    await Promise.resolve();
  };

  it('renders string children as an accessible copy button', () => {
    render(InlineCopyText, { props: { children: 'namespace-id' } });

    expect(document.body.textContent).toContain('namespace-id');
    expect(
      document.querySelector('button[aria-label="Copy to clipboard"]'),
    ).toBeTruthy();
  });

  it('copies string children and announces success', async () => {
    render(InlineCopyText, { props: { children: 'namespace-id' } });

    await clickCopyButton(null);

    expect(writeText).toHaveBeenCalledWith('namespace-id');
    expect(document.querySelector('button[aria-label="Copied"]')).toBeTruthy();
    expect(document.querySelector('[aria-live="polite"]').textContent).toBe('Copied');
  });

  it('copies value instead of string children when provided', async () => {
    render(InlineCopyText, {
      props: { children: 'visible-id', value: 'complete-resource-id' },
    });

    await clickCopyButton(null);

    expect(writeText).toHaveBeenCalledWith('complete-resource-id');
  });

  it('renders rich children with Text props and copies value', async () => {
    const rich = createRawSnippet(() => ({
      render: () => '<span>Visible resource</span>',
    }));
    render(InlineCopyText, {
      props: {
        children: rich,
        value: 'complete-resource-id',
        variant: 'body',
        size: 'lg',
        bold: true,
        as: 'strong',
      },
    });

    const strong = document.querySelector('strong');
    expect(strong).toBeTruthy();
    expect(strong.textContent).toBe('Visible resource');
    expect(strong.className).toContain('text-lg/[inherit]');
    expect(strong.className).toContain('font-medium');

    await clickCopyButton(null);

    expect(writeText).toHaveBeenCalledWith('complete-resource-id');
  });

  it('supports localized accessible labels', async () => {
    render(InlineCopyText, {
      props: {
        children: 'namespace-id',
        labels: { copyAction: 'Copy namespace ID', copied: 'ID copied' },
      },
    });

    await clickCopyButton(
      document.querySelector('button[aria-label="Copy namespace ID"]'),
    );

    expect(document.querySelector('button[aria-label="ID copied"]')).toBeTruthy();
    expect(document.querySelector('[aria-live="polite"]').textContent).toBe('ID copied');
  });

  it('calls consumer click and copy handlers', async () => {
    const onClick = vi.fn();
    const onCopy = vi.fn();
    render(InlineCopyText, {
      props: { children: 'namespace-id', onClick, onCopy },
    });

    await clickCopyButton(null);

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onCopy).toHaveBeenCalledTimes(1);
  });

  it('does not copy when the consumer prevents the click', async () => {
    render(InlineCopyText, {
      props: { children: 'namespace-id', onClick: (e) => e.preventDefault() },
    });

    await clickCopyButton(null);

    expect(writeText).not.toHaveBeenCalled();
  });

  it('keeps the copy label when writing to the clipboard fails', async () => {
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => {});
    writeText.mockRejectedValue(new Error('Copy failed'));
    render(InlineCopyText, { props: { children: 'namespace-id' } });

    await clickCopyButton(null);

    expect(
      document.querySelector('button[aria-label="Copy to clipboard"]'),
    ).toBeTruthy();
    expect(warning).toHaveBeenCalledWith(
      'Clipboard copy failed',
      expect.any(Error),
    );
  });

  it('resets copied feedback after the last click', async () => {
    vi.useFakeTimers();
    render(InlineCopyText, {
      props: { children: 'namespace-id' },
    });
    const button = document.querySelector('button[aria-label="Copy to clipboard"]');

    await clickCopyButton(button);
    vi.advanceTimersByTime(1000);
    await tick();
    fireEvent.click(button);
    await tick();
    await Promise.resolve();
    await Promise.resolve();
    vi.advanceTimersByTime(1000);
    await tick();

    expect(document.querySelector('button[aria-label="Copied"]')).toBeTruthy();

    vi.advanceTimersByTime(500);
    await tick();

    expect(
      document.querySelector('button[aria-label="Copy to clipboard"]'),
    ).toBeTruthy();
  });

  it('merges custom classes and sets the kumo component data attribute', () => {
    render(InlineCopyText, {
      props: { children: 'namespace-id', className: 'custom-class' },
    });

    const button = document.querySelector('button[data-kumo-component="InlineCopyText"]');
    expect(button).toBeTruthy();
    expect(button.className).toContain('custom-class');
    expect(button.className).toContain('group/inline-copy');
    expect(button.dataset.kumoComponent).toBe('InlineCopyText');
  });

  it.each([true, false])('handles HTTP clipboard fallback success=%s', async (success) => {
    // Non-secure origin: `navigator.clipboard` is gone, so `copyText` goes
    // through `document.execCommand('copy')`. The shared util writes the payload
    // through the `copy` event (a modal focus trap makes textarea.select()
    // unreliable), so the mock has to fire that event like a browser would.
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined });
    const original = Object.getOwnPropertyDescriptor(document, 'execCommand');
    let deliveredValue;
    Object.defineProperty(document, 'execCommand', { configurable: true, value: vi.fn(() => {
      if (success) {
        document.dispatchEvent(
          Object.assign(new Event('copy', { bubbles: true }), {
            clipboardData: {
              setData: (_type, value) => { deliveredValue = value; },
            },
          }),
        );
      }
      return success;
    }) });
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => {});
    try {
      render(InlineCopyTextLiteral);
      const button = document.querySelector('[data-kumo-component="InlineCopyText"]');
      button.focus();
      await fireEvent.click(button);
      await tick();
      await Promise.resolve();
      await Promise.resolve();
      if (success) expect(deliveredValue).toBe('database-123');
      expect(button.getAttribute('aria-label')).toBe(success ? 'Copied' : 'Copy to clipboard');
      // The fallback writes through the copy event, so it never steals focus
      // and never injects a helper textarea.
      expect(document.activeElement).toBe(button);
      expect(document.querySelector('textarea')).toBeNull();
    } finally {
      warning.mockRestore();
      if (original) Object.defineProperty(document, 'execCommand', original);
      else delete document.execCommand;
    }
  });

  it('copies literal child markup and swaps in the check icon', async () => {
    render(InlineCopyTextLiteral);
    const button = document.querySelector('button[data-kumo-component="InlineCopyText"]');

    await fireEvent.click(button);
    await tick();
    await Promise.resolve();
    await Promise.resolve();

    expect(writeText).toHaveBeenCalledWith('database-123');
    expect(button.querySelector('svg path').getAttribute('d')).toContain('M229.66,77.66');
    expect(button.getAttribute('aria-label')).toBe('Copied');
  });

  it('uses an explicit value for rich children instead of their text', async () => {
    render(InlineCopyTextRich);
    const button = document.querySelector('button[data-kumo-component="InlineCopyText"]');

    await fireEvent.click(button);
    await tick();
    await Promise.resolve();
    await Promise.resolve();

    expect(writeText).toHaveBeenCalledWith('f86b3f10-value');
    expect(button.querySelector('svg path').getAttribute('d')).toContain('M229.66,77.66');
  });

  it('renders the CopySimple glyph while idle and the check glyph after copying', async () => {    render(InlineCopyText, { children: 'abc' });
    const button = document.querySelector('button[data-kumo-component="InlineCopyText"]');

    // Upstream uses CopySimpleIcon: a hollow outer square plus the small
    // offset square, not the "copy" glyph with an inner document stroke.
    const idlePath = button.querySelectorAll('svg path')[0].getAttribute('d');
    expect(idlePath).toContain('M184,64H40a8');
    expect(idlePath).toContain('M224,40V184');
    expect(idlePath).not.toContain('H96a8');

    await fireEvent.click(button);
    await tick();
    await Promise.resolve();

    const copiedPath = button.querySelectorAll('svg path')[0].getAttribute('d');
    expect(copiedPath).toContain('M229.66,77.66');
  });

  it('documents only Svelte examples with no React leftovers', async () => {
    const { readFileSync } = await import('node:fs');
    const doc = readFileSync('src/lib/docs/InlineCopyTextDoc.svelte', 'utf8');

    expect(doc).not.toContain('export default function Example');
    expect(doc).not.toMatch(/lang="tsx"/);
    // `children={snippet}` is the documented Svelte prop form; React's version
    // was a JSX child expression inside a class-string example.
    expect(doc).not.toContain('return (');
    expect(doc).not.toContain('import { InlineCopyText } from "@dxd/kumo"');
    // const declarations above the </script> use React's attribute name; the
    // live template must keep the documented `className` deviation.
    const scriptBlock = doc.slice(0, doc.indexOf('</script>'));
    expect(scriptBlock).not.toContain('className=');
  });

  it('every example file is a self-contained Svelte snippet', async () => {
    const { readFileSync, readdirSync } = await import('node:fs');
    const { join } = await import('node:path');
    const dir = 'src/lib/docs/demos/inline-copy-text';
    const files = readdirSync(dir).filter((f) => f.endsWith('.svelte'));

    expect(files.length).toBeGreaterThanOrEqual(3);
    for (const name of files) {
      const code = readFileSync(join(dir, name), 'utf8');
      expect(code, `${name} must import from @dxd/kumo`).toContain("from '@dxd/kumo'");
      expect(code, `${name} must open a script block`).toContain('<script>');
    }
  });
});
