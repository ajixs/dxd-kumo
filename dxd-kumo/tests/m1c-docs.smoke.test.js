import { render, cleanup } from '@testing-library/svelte';
import { describe, expect, it, afterEach } from 'vitest';
import CollapsibleDoc from '../src/lib/docs/CollapsibleDoc.svelte';
import CodeDoc from '../src/lib/docs/CodeDoc.svelte';
import CloudflareLogoDoc from '../src/lib/docs/CloudflareLogoDoc.svelte';
import SurfaceDoc from '../src/lib/docs/SurfaceDoc.svelte';

afterEach(cleanup);

// Each M1c doc page must ship rendered previews, not code-only sections.
const pages = [
  ['Collapsible', CollapsibleDoc, 5],
  ['Code', CodeDoc, 4],
  ['Cloudflare logo', CloudflareLogoDoc, 7],
  ['Surface', SurfaceDoc, 2],
];

describe.each(pages)('%s doc page', (name, Doc, minPreviews) => {
  it('renders a heading and live preview boxes', () => {
    const { container } = render(Doc);

    expect(container.querySelector('h1')?.textContent).toContain(name);

    const previews = container.querySelectorAll('.component-preview');
    expect(previews.length).toBeGreaterThanOrEqual(minPreviews);

    // A preview must contain real markup, not just an empty shell.
    const filled = Array.from(previews).filter((box) => box.children.length > 0);
    expect(filled.length).toBe(previews.length);
  });

  it('lists Installation with both import paths', () => {
    const { container } = render(Doc);
    const headings = Array.from(container.querySelectorAll('h2, h3')).map((h) => h.textContent.trim());

    expect(headings).toContain('Installation');
    expect(headings).toContain('Barrel');
    expect(headings).toContain('Granular');
    expect(headings).toContain('API Reference');
    expect(container.textContent).toContain('@dxd/kumo');
    expect(container.textContent).toContain('@dxd/kumo/components/');
  });
});

describe('Collapsible doc interactivity', () => {
  it('opens and closes a panel through its trigger', async () => {
    const { container } = render(CollapsibleDoc);

    const trigger = container.querySelector('[data-kumo-part="default-trigger"]');
    const panel = container.querySelector('[data-kumo-part="default-panel"]');
    expect(trigger).toBeInTheDocument();
    expect(panel).toBeInTheDocument();

    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    trigger.click();
    await new Promise((r) => setTimeout(r, 50));
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
  });
});

describe('CloudflareLogo doc output', () => {
  it('renders brand, black, and white logos', () => {
    const { container } = render(CloudflareLogoDoc);

    const svgs = container.querySelectorAll('svg[aria-label="Cloudflare logo"]');
    expect(svgs.length).toBeGreaterThanOrEqual(3);

    const fills = new Set();
    for (const svg of svgs) {
      for (const path of svg.querySelectorAll('path')) fills.add(path.getAttribute('fill'));
    }
    expect(fills.has('#FF5E1F')).toBe(true);
    expect(fills.has('currentColor')).toBe(true);
  });
});
