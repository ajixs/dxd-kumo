import { render, cleanup } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it, afterEach } from 'vitest';
import Surface from '../src/lib/custom/Surface.svelte';
import { surfaceVariants, KUMO_SURFACE_VARIANTS } from '../src/lib/custom/surface-variants.js';

afterEach(cleanup);

const text = (value) => createRawSnippet(() => ({ render: () => `<span>${value}</span>` }));

describe('Surface web parity', () => {
  it('renders as a LayerCard with deprecated markers', () => {
    const { container } = render(Surface, { children: text('Card content') });

    const root = container.querySelector('[data-deprecated="surface"]');
    expect(root).toBeInTheDocument();
    expect(root).toHaveAttribute('data-surface-color', 'primary');
    expect(root).toHaveClass('overflow-visible');
    expect(root).toHaveClass('rounded-none');
    expect(root?.textContent).toContain('Card content');
  });

  it('forwards the color variant onto the root', () => {
    const { container } = render(Surface, { color: 'secondary', children: text('Secondary') });

    const root = container.querySelector('[data-deprecated="surface"]');
    expect(root).toHaveAttribute('data-surface-color', 'secondary');
  });

  it('merges caller classes so a radius override wins', () => {
    const { container } = render(Surface, { class: 'rounded-lg p-4', children: text('Card') });

    const root = container.querySelector('[data-deprecated="surface"]');
    expect(root).toHaveClass('rounded-lg');
    expect(root).not.toHaveClass('rounded-none');
    expect(root).toHaveClass('p-4');
  });

  it('keeps the variant map and default from upstream', () => {
    expect(Object.keys(KUMO_SURFACE_VARIANTS.color)).toEqual(['primary', 'secondary']);
    expect(surfaceVariants()).toBe('');
    expect(surfaceVariants({ color: 'secondary' })).toBe('');
    // Unknown color falls back to primary without throwing
    expect(surfaceVariants({ color: 'nope' })).toBe('');
  });

  it('ports every section from the web documentation', () => {
    const source = require('fs').readFileSync(
      `${process.cwd()}/src/lib/docs/SurfaceDoc.svelte`,
      'utf8'
    );
    for (const heading of ['Installation', 'Basic Usage', 'Examples', 'Color variants', 'Custom element', 'Migration', 'API Reference']) {
      expect(source).toContain(`>${heading}<`);
    }
    expect(source).toContain('Deprecated');
  });
});
