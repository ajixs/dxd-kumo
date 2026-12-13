import { render, cleanup } from '@testing-library/svelte';
import { describe, expect, it, afterEach } from 'vitest';
import BannerFixture from './fixtures/BannerFixture.svelte';
import { bannerVariants } from '@dxd/kumo/components/banner';

const tick = () => new Promise((r) => setTimeout(r, 60));

afterEach(cleanup);

describe('Banner web parity', () => {
  it('supports the secondary variant classes', () => {
    const className = bannerVariants({ variant: 'secondary' });
    expect(className).toContain('bg-kumo-contrast/5');
    expect(className).toContain('text-kumo-default/70');

    const base = bannerVariants({ size: 'base' });
    expect(base).toContain('items-start');
    expect(base).toContain('px-4');
  });

  it('applies compact spacing for the sm banner size', () => {
    const className = bannerVariants({ size: 'sm' });
    expect(className).toContain('px-3');
    expect(className).toContain('py-2');
    expect(className).toContain('text-sm');
    // Compact banners align everything on one centered row.
    expect(className).toContain('items-center');
    // Base-size spacing/alignment must not leak in.
    expect(className).not.toContain('px-4');
    expect(className).not.toContain('items-start');
  });

  it('stacks title and description in a base banner', async () => {
    const { container } = render(BannerFixture);
    await tick();

    const banner = container.querySelector('[data-testid="base-banner"]');
    const title = banner.querySelector('p.leading-snug');
    const description = banner.querySelector('div.text-sm');
    expect(title).toBeInTheDocument();
    expect(title.textContent).toBe('System status');
    expect(description).toBeInTheDocument();
    expect(description.querySelector('p').textContent).toContain(
      'All systems operational.'
    );
    // The banner icon gets the variant's icon classes.
    expect(banner.querySelector('[data-testid="base-icon"]').parentElement).toHaveClass(
      'fill-kumo-info'
    );
    // The icon wrapper is centred vertically and sized 20px, with the inner svg
    // stretched to fill it (`self-center` matters: the banner box is items-start).
    const iconWrapper = banner.querySelector('[data-testid="base-icon"]').parentElement;
    expect(iconWrapper).toHaveClass('self-center');
    expect(iconWrapper).toHaveClass('h-5');
    expect(iconWrapper).toHaveClass('[&>svg]:h-full');
  });

  it('styles a solid Banner.Action from the banner variant accent', async () => {
    const { container } = render(BannerFixture);
    await tick();

    const cta = container.querySelector('[data-testid="cta"]');
    expect(cta.tagName).toBe('BUTTON');
    expect(cta.getAttribute('data-kumo-component')).toBe('Button');
    expect(cta.className).toContain('text-white');
    expect(cta.className).toContain('bg-(--kumo-button-emphasis-bg)');
    expect(cta.parentElement.className).toContain('gap-2');
    const style = cta.getAttribute('style') ?? '';
    expect(style).toContain('--kumo-button-emphasis-gradient-end: var(--color-kumo-danger)');
    expect(style).toContain(
      'color-mix(in oklch, var(--color-kumo-danger), white 30%)'
    );
  });

  it('styles a ghost Banner.Action with accent text and a tinted hover', async () => {
    const { container } = render(BannerFixture);
    await tick();

    const dismiss = container.querySelector('[data-testid="dismiss"]');
    expect(dismiss.className).toContain('fill-kumo-danger');
    expect(dismiss.className).toContain('hover:bg-kumo-danger/10');
    expect(dismiss.getAttribute('aria-label')).toBe('Dismiss');
    expect(container.querySelector('[data-testid="dismiss-icon"]')).toBeInTheDocument();
  });

  it('renders title and description inline in an sm banner with a Link action', async () => {
    const { container } = render(BannerFixture);
    await tick();

    const banner = container.querySelector('[data-testid="sm-banner"]');
    const description = banner.querySelector('span.leading-snug');
    expect(description.className).toContain('text-sm');
    const action = container.querySelector('[data-testid="sm-action"]');
    // The Link action is pulled inline with the description text.
    expect(action.parentElement.className).toContain('ml-1.5');
    expect(action.closest('span.leading-snug')).toBe(description);
  });

  it('keeps a Banner.Action trailing in an sm banner', async () => {
    const { container } = render(BannerFixture);
    await tick();

    const actionGroup = container.querySelector('[data-testid="sm-cta"]').parentElement;
    expect(actionGroup.className).toContain('shrink-0');
    // Inherits the compact banner size => xs (h-5), not the standalone sm default.
    expect(container.querySelector('[data-testid="sm-cta"]').className).toContain('h-5');
  });

  it('renders legacy text content wrapped in a paragraph', async () => {
    const { container } = render(BannerFixture);
    await tick();

    const legacy = container.querySelector('[data-testid="legacy-banner"]');
    expect(legacy.querySelector('p').textContent).toBe('Legacy text banner');
  });

  it('ports every section from the web documentation', async () => {
    const { readFileSync } = await import('node:fs');
    const source = readFileSync(`${process.cwd()}/src/lib/docs/BannerDoc.svelte`, 'utf8');
    for (const heading of [
      'Installation',
      'Usage',
      'With icon',
      'With action',
      'With multiple actions',
      'Compact size',
      'Custom content',
      'API Reference',
    ]) {
      expect(source).toContain(`>${heading}<`);
    }
  });
});
