import { render, cleanup } from '@testing-library/svelte';
import { describe, expect, it, afterEach } from 'vitest';
import Code from '../src/lib/custom/code-compound.js';
import CollapsibleFixture from './fixtures/CollapsibleFixture.svelte';

afterEach(cleanup);

describe('Code `values` interpolation', () => {
  it('replaces {{key}} placeholders with the provided values', () => {
    const { container } = render(Code, {
      code: 'export API_KEY={{apiKey}}',
      lang: 'bash',
      values: { apiKey: { value: 'sk_live_123' } },
    });

    const pre = container.querySelector('pre');
    expect(pre?.textContent).toBe('export API_KEY=sk_live_123');
    expect(pre?.querySelector('.code-value-highlight')).toBeNull();
  });

  it('wraps highlighted values in a highlight span', () => {
    const { container } = render(Code, {
      code: 'export API_KEY={{apiKey}}',
      lang: 'bash',
      values: { apiKey: { value: 'sk_live_123', highlight: true } },
    });

    const highlighted = container.querySelector('.code-value-highlight');
    expect(highlighted).toBeInTheDocument();
    expect(highlighted?.textContent).toBe('sk_live_123');
  });

  it('leaves unknown keys and plain code untouched', () => {
    const { container } = render(Code, {
      code: 'const x = 1; {{unknown}}',
      lang: 'ts',
      values: {},
    });

    expect(container.querySelector('pre')?.textContent).toBe(
      'const x = 1; {{unknown}}',
    );
    expect(container.querySelector('.code-value-highlight')).toBeNull();
  });
});

describe('Code styling metadata exports', () => {
  it('exports KUMO_CODE_STYLING and KUMO_CODEBLOCK_STYLING from the barrel paths', async () => {
    const variants = await import('../src/lib/custom/code-variants.js');
    expect(variants.KUMO_CODE_STYLING).toBeDefined();
    expect(variants.KUMO_CODE_STYLING.typography.lineHeight).toBe('leading-[20px]');
    expect(variants.KUMO_CODEBLOCK_STYLING).toBeDefined();
    expect(variants.KUMO_CODEBLOCK_STYLING.dimensions.borderRadius).toBe(6);

    const granular = await import('../src/lib/components/code.js');
    expect(granular.KUMO_CODE_STYLING).toBeDefined();
    expect(granular.KUMO_CODEBLOCK_STYLING).toBeDefined();

    const barrel = await import('@dxd/kumo');
    expect(barrel.KUMO_CODE_STYLING).toBeDefined();
    expect(barrel.KUMO_CODEBLOCK_STYLING).toBeDefined();
  });
});

describe('Collapsible caret animation timing', () => {
  it('uses the upstream duration-100 ease-out transition', () => {
    const { container } = render(CollapsibleFixture, {});
    const caret = container.querySelector(
      '[data-kumo-part="default-trigger"] svg',
    );
    expect(caret).toHaveClass('duration-100');
    expect(caret).toHaveClass('ease-out');
    expect(caret?.className).not.toContain('duration-200');
    expect(caret?.className).not.toContain('ease-[ease]');
  });
});

describe('Collapsible default panel classes', () => {
  it('animates height/opacity without extra inner classes', async () => {
    const { container } = render(CollapsibleFixture, { defaultOpen: true });
    await new Promise((resolve) => setTimeout(resolve, 60));

    const panel = container.querySelector('[data-kumo-part="default-panel"]');
    expect(panel?.className).toContain('transition-[height,opacity]');
    expect(panel?.className).toContain('duration-100');

    // The inner content div must match upstream exactly: no min-h-0/overflow-hidden.
    const inner = panel?.firstElementChild;
    expect(inner).toHaveClass('my-2');
    expect(inner).not.toHaveClass('min-h-0');
    expect(inner).not.toHaveClass('overflow-hidden');
  });
});

describe('Popover docs sections', () => {
  it('documents every demo section from the upstream popover page', async () => {
    const fs = await import('node:fs');
    const source = fs.readFileSync(
      `${process.cwd()}/src/lib/docs/PopoverDoc.svelte`,
      'utf8',
    );
    for (const heading of [
      'Scrollable content',
      'CSS variables',
      'With Close Button',
      'Custom Content',
      'Open on Hover',
      'Virtual Anchor',
    ]) {
      expect(source).toContain(`>${heading}<`);
    }
  });
});

describe('Badge linked-badge demo', () => {
  it('uses the Link component with the plain variant', async () => {
    const fs = await import('node:fs');
    const source = fs.readFileSync(
      `${process.cwd()}/src/lib/docs/demos/badge/LinkedBadge.svelte`,
      'utf8',
    );
    expect(source).toContain('variant="plain"');
    expect(source).not.toContain('badge-link');
    expect(source).toContain('<Link href="/changelog" variant="plain">');
  });
});
