import { cleanup, render } from '@testing-library/svelte';
import { afterEach, describe, expect, it } from 'vitest';
import PageHeaderFixture from './fixtures/PageHeaderFixture.svelte';
import PageHeader, {
  pageHeaderVariants,
  KUMO_PAGE_HEADER_VARIANTS,
  KUMO_PAGE_HEADER_DEFAULT_VARIANTS,
} from '../src/lib/custom/PageHeader.svelte';

const tick = () => new Promise((r) => setTimeout(r, 60));

afterEach(cleanup);

describe('pageHeaderVariants (upstream parity)', () => {
  it('exposes the upstream variant table and defaults', () => {
    expect(KUMO_PAGE_HEADER_VARIANTS.spacing.compact.classes).toBe('gap-1');
    expect(KUMO_PAGE_HEADER_VARIANTS.spacing.base.classes).toBe('gap-2');
    expect(KUMO_PAGE_HEADER_VARIANTS.spacing.relaxed.classes).toBe('gap-4');
    expect(KUMO_PAGE_HEADER_DEFAULT_VARIANTS.spacing).toBe('base');
  });

  it('applies the default spacing classes', () => {
    expect(pageHeaderVariants()).toBe('flex flex-col gap-2');
  });

  it('applies compact and relaxed spacing classes', () => {
    expect(pageHeaderVariants({ spacing: 'compact' })).toBe('flex flex-col gap-1');
    expect(pageHeaderVariants({ spacing: 'relaxed' })).toBe('flex flex-col gap-4');
  });
});

describe('PageHeader web parity', () => {
  it('renders breadcrumbs inside a bottom-bordered row', async () => {
    const { container } = render(PageHeaderFixture);
    await tick();

    const basic = container.querySelector('[data-testid="basic"]');
    const root = basic.querySelector('[data-kumo-component="PageHeader"]');
    expect(root).toBeInTheDocument();
    // Root classes: 1:1 with upstream pageHeaderVariants({ spacing: "base" }).
    expect(root.className).toBe('flex flex-col gap-2');

    const [breadcrumbsRow] = root.children;
    expect(breadcrumbsRow.className).toBe('border-b border-kumo-line');
    expect(breadcrumbsRow.querySelector('nav[aria-label="breadcrumb"]')).toBeInTheDocument();
    expect(breadcrumbsRow.textContent).toContain('Home');
    expect(breadcrumbsRow.textContent).toContain('Dashboard');
  });

  it('renders a title and description when provided', async () => {
    const { container } = render(PageHeaderFixture);
    await tick();

    const host = container.querySelector('[data-testid="with-title"]');
    const root = host.querySelector('[data-kumo-component="PageHeader"]');
    const heading = root.querySelector('h1');
    expect(heading).toBeInTheDocument();
    expect(heading.className).toBe('font-heading text-3xl font-semibold text-kumo-default');
    expect(heading.textContent).toBe('Page title');

    const description = root.querySelector('p');
    expect(description).toBeInTheDocument();
    expect(description.className).toBe('max-w-prose text-base text-kumo-subtle');
    expect(description.textContent).toContain('Action-led, value-oriented');
  });

  it('does not render the title block without title and description', async () => {
    const { container } = render(PageHeaderFixture);
    await tick();

    const basic = container.querySelector('[data-testid="basic"]');
    expect(basic.querySelector('h1')).toBeNull();
    expect(basic.querySelector('[data-kumo-component="PageHeader"] > p')).toBeNull();
  });

  it('renders children as actions when there are no tabs', async () => {
    // Regression: `children` was only rendered inside the `{#if tabs}` block, so
    // a title-with-actions header silently dropped every action button. The
    // existing test passed because it always supplied `tabs`.
    const { container } = render(PageHeaderFixture);
    await tick();

    const host = container.querySelector('[data-testid="title-with-actions"]');
    const root = host.querySelector('[data-kumo-component="PageHeader"]');

    expect(root.textContent).toContain('Targets');
    const action = [...root.querySelectorAll('button')].find(
      (button) => button.textContent.trim() === 'Add target',
    );
    expect(action, 'the action button must be rendered').toBeTruthy();
  });

  it('renders children exactly once when tabs are present', async () => {
    // Guard against fixing the above by rendering children in both places.
    const { container } = render(PageHeaderFixture);
    await tick();

    const host = container.querySelector('[data-testid="with-actions"]');
    const buttons = [...host.querySelectorAll('button')].filter(
      (button) => button.textContent.trim() === 'Deploy',
    );
    expect(buttons).toHaveLength(1);
  });

  it('renders tabs and the children actions area when tabs are set', async () => {
    const { container } = render(PageHeaderFixture);
    await tick();

    const host = container.querySelector('[data-testid="with-actions"]');
    const root = host.querySelector('[data-kumo-component="PageHeader"]');
    const [row] = [...root.children].filter((el) =>
      el.className.includes('justify-between'),
    );
    expect(row).toBeTruthy();
    expect(row.className).toBe(
      'flex w-full items-center justify-between border-b border-kumo-line pt-1 pb-3 pl-3',
    );

    // Tabs render with the default tab selected.
    const tabs = row.querySelectorAll('[data-kumo-part="tab"]');
    expect(tabs).toHaveLength(3);
    expect(tabs[0].textContent.trim()).toBe('Overview');
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');

    // Children render inside the actions area.
    const actions = row.querySelector('.flex.items-center.gap-2');
    expect(actions).toBeInTheDocument();
    expect(actions.querySelector('button').textContent.trim()).toBe('Deploy');
  });

  it('omits the tabs row when no tabs are given', async () => {
    const { container } = render(PageHeaderFixture);
    await tick();

    const basic = container.querySelector('[data-testid="basic"]');
    expect(basic.querySelector('[data-kumo-part="tab"]')).toBeNull();
  });

  it('applies the compact and relaxed spacing variants', async () => {
    const { container } = render(PageHeaderFixture);
    await tick();

    expect(
      container.querySelector('[data-testid="spacing-compact"] [data-kumo-component="PageHeader"]')
        .className,
    ).toBe('flex flex-col gap-1');
    expect(
      container.querySelector('[data-testid="spacing-relaxed"] [data-kumo-component="PageHeader"]')
        .className,
    ).toBe('flex flex-col gap-4');
  });

  it('merges the className prop onto the root', async () => {
    const { container } = render(PageHeaderFixture);
    await tick();

    const root = container.querySelector(
      '[data-testid="extra-class"] [data-kumo-component="PageHeader"]',
    );
    expect(root.className).toContain('flex flex-col gap-2');
    expect(root.className).toContain('w-full');
  });

  it('fires onValueChange with a string when the selected tab changes', async () => {
    const { container, component } = render(PageHeaderFixture);
    await tick();

    const host = container.querySelector('[data-testid="on-change"]');
    const tabs = [...host.querySelectorAll('[data-kumo-part="tab"]')];
    tabs[1].click();
    await tick();

    expect(container.querySelector('[data-testid="hero-value"]').textContent).toBe('metrics');
    // Component module must be re-exportable as a default component.
    expect(component).toBeTruthy();
  });

  it('exposes the module surface expected from the upstream barrel', () => {
    expect(typeof pageHeaderVariants).toBe('function');
    expect(PageHeader).toBeTruthy();
  });
});
