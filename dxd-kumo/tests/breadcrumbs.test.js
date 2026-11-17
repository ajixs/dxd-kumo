import { render, cleanup, fireEvent } from '@testing-library/svelte';
import { describe, expect, it, afterEach, vi } from 'vitest';
import BreadcrumbsFixture from './fixtures/BreadcrumbsFixture.svelte';
import {
  breadcrumbsVariants,
  KUMO_BREADCRUMBS_VARIANTS,
  KUMO_BREADCRUMBS_DEFAULT_VARIANTS,
} from '@dxd/kumo/components/breadcrumbs';

const tick = () => new Promise((r) => setTimeout(r, 60));

afterEach(cleanup);

describe('Breadcrumbs web parity', () => {
  it('exposes the upstream variant tables', () => {
    expect(KUMO_BREADCRUMBS_DEFAULT_VARIANTS.size).toBe('base');
    expect(KUMO_BREADCRUMBS_VARIANTS.size.sm.classes).toBe('text-sm h-10 gap-0.5');
    expect(KUMO_BREADCRUMBS_VARIANTS.size.base.classes).toBe('text-base h-12 gap-1');
  });

  it('applies the base size classes to the nav root', () => {
    const className = breadcrumbsVariants({ size: 'base' });
    expect(className).toContain('group');
    expect(className).toContain('h-12');
    expect(className).toContain('whitespace-nowrap');
  });

  it('applies the sm size classes to the nav root', () => {
    const className = breadcrumbsVariants({ size: 'sm' });
    expect(className).toContain('text-sm');
    expect(className).toContain('h-10');
    expect(className).toContain('gap-0.5');
    // Base-size classes must not leak in.
    expect(className).not.toContain('h-12');
  });

  it('renders a nav with links, separators, and the current page', async () => {
    const { container } = render(BreadcrumbsFixture);
    await tick();

    const nav = container.querySelector('[data-testid="basic"] nav');
    expect(nav).toBeInTheDocument();
    expect(nav.getAttribute('aria-label')).toBe('breadcrumb');

    const links = nav.querySelectorAll('[data-kumo-part="link"]');
    expect(links).toHaveLength(4); // desktop + mobile containers
    expect([...links].every((l) => l.getAttribute('data-kumo-component') === 'Breadcrumbs')).toBe(
      true
    );
    expect(links[0].textContent.trim()).toBe('Home');
    expect(links[0].className).toContain('text-kumo-subtle');
    expect(links[0].className).toContain('no-underline');

    const current = nav.querySelector('[aria-current="page"]');
    expect(current.textContent.trim()).toBe('Breadcrumbs');
    expect(current.querySelector('span').className).toContain('truncate');
  });

  it('renders link and current icons', async () => {
    const { container } = render(BreadcrumbsFixture);
    await tick();

    const withIcons = container.querySelector('[data-testid="with-icons"]');
    expect(withIcons.querySelector('[data-kumo-part="link"] svg')).toBeInTheDocument();
    expect(withIcons.querySelector('[data-kumo-part="link"] svg path')).toBeInTheDocument();
  });

  it('replaces the current crumb with a skeleton while loading', async () => {
    const { container } = render(BreadcrumbsFixture);
    await tick();

    const loading = container.querySelector('[data-testid="loading"]');
    expect(loading.querySelector('[aria-current="page"]')).toBeNull();
    const currentEl = loading.querySelector('[data-kumo-part="current"]');
    expect(currentEl).toBeInTheDocument();
    expect(currentEl.className).toContain('w-[125px]');
  });

  it('renders a root-only breadcrumb with an icon', async () => {
    const { container } = render(BreadcrumbsFixture);
    await tick();

    const root = container.querySelector('[data-testid="root"]');
    const current = root.querySelector('[aria-current="page"]');
    expect(current.textContent.trim()).toBe('Worker Analytics');
    expect(current.querySelector('svg')).toBeInTheDocument();
  });

  it('renders the clipboard copy button', async () => {
    const { container } = render(BreadcrumbsFixture);
    await tick();

    const clip = container.querySelector('[data-testid="clipboard"] nav button');
    expect(clip).toBeInTheDocument();

    // Deliberate deviation from upstream. Upstream's name is the bare word
    // "Copy", which names no object: every copy control on the page announced
    // identically, so a screen reader user could not tell which one copies what.
    // The port defaults to "Copy page link" and exposes a `label` prop for i18n.
    // See the Breadcrumbs.Clipboard block in tests/breadcrumbs-audit.test.js.
    expect(clip.getAttribute('aria-label')).toBe('Copy page link');

    // Still starts hidden so it does not compete with the trail, and still
    // reveals on hover — but now also on keyboard focus, which upstream lacks.
    expect(clip.className).toContain('opacity-0');
    expect(clip.className).toContain('group-hover:opacity-100');
    expect(clip.className).toContain('focus-visible:opacity-100');
  });

  it('swaps to the check icon after copying the deeplink', async () => {
    // Regression: `copied` is a getter over $state; destructuring freezes it.
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    const { container } = render(BreadcrumbsFixture);
    await tick();

    const clip = (scope) => scope.querySelector('[data-testid="clipboard"] nav button');
    const copyIcon = 'M216,32H88a8,8,0,0,0-8,8V80H40';
    const checkIcon = 'M229.66,77.66l-128,128';
    const path = (scope) => clip(scope).querySelector('path')?.getAttribute('d') ?? '';

    expect(path(container).startsWith(copyIcon)).toBe(true);

    await fireEvent.click(clip(container));
    await tick();
    await Promise.resolve();
    await Promise.resolve();

    expect(writeText).toHaveBeenCalled();
    expect(path(container).startsWith(checkIcon)).toBe(true);
  });

  it('condenses the mobile trail to ellipsis + parent + current', async () => {
    const { container } = render(BreadcrumbsFixture);
    await tick();

    const nav = container.querySelector('[data-testid="sm"] nav');
    const mobile = nav.querySelector('.sm\\:hidden');
    const links = [...mobile.querySelectorAll('[data-kumo-part="link"]')];
    const collapsed = links.filter((l) => l.style.display === 'none');
    expect(collapsed).toHaveLength(2);
    expect(links[links.length - 1].style.display).toBe('');

    const ellipsis = mobile.querySelector('span.text-kumo-subtle[aria-hidden="true"]');
    expect(ellipsis.textContent).toBe('...');
    // Ellipsis + one separator before the parent, one separator before current.
    expect(
      mobile.querySelectorAll('[data-kumo-part="separator"]')
    ).toHaveLength(5);
  });

  it('leaves two-crumb trails untouched on mobile', async () => {
    const { container } = render(BreadcrumbsFixture);
    await tick();

    // The clipboard demo has exactly two crumbs (Home + current).
    const nav = container.querySelector('[data-testid="clipboard"] nav');
    const mobile = nav.querySelector('.sm\\:hidden');
    expect(mobile.querySelector('span.text-kumo-subtle[aria-hidden="true"]')).toBeNull();
  });

  it('ports every section from the web documentation', async () => {
    const { readFileSync } = await import('node:fs');
    const source = readFileSync(
      `${process.cwd()}/src/lib/docs/BreadcrumbsDoc.svelte`,
      'utf8'
    );
    for (const heading of [
      'Installation',
      'Usage',
      'Examples',
      'Basic',
      'Loading',
      'Root',
      'Clipboard',
      'API Reference',
    ]) {
      expect(source).toContain(`>${heading}<`);
    }
  });
});
