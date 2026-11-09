import { render, cleanup, fireEvent } from '@testing-library/svelte';
import { describe, expect, it, afterEach } from 'vitest';
import PaginationFixture from './fixtures/PaginationFixture.svelte';
import { paginationVariants } from '@dxd/kumo/components/pagination';

const tick = () => new Promise((r) => setTimeout(r, 60));

afterEach(cleanup);

function scope(container, testid) {
  const el = container.querySelector(`[data-testid="${testid}"]`);
  return {
    el,
    info: () => el.querySelector('[data-slot="pagination-info"]'),
    nav: () => el.querySelector('nav'),
    input: () => el.querySelector('input'),
    separator: () => el.querySelector('[data-slot="pagination-separator"]'),
    pageSelect: () => el.querySelector('[data-slot="pagination-page-size"]'),
    buttons: () => [...el.querySelectorAll('button')],
    byAria: (label) =>
      [...el.querySelectorAll('button')].find(
        (b) => b.getAttribute('aria-label') === label,
      ),
  };
}

describe('Pagination web parity', () => {
  it('renders the legacy layout with info text and full controls', async () => {
    const { container } = render(PaginationFixture);
    await tick();

    const s = scope(container, 'legacy');
    expect(s.el.querySelector('[data-slot="pagination"]')).toBeInTheDocument();
    // aria-live region
    expect(s.info()).toHaveAttribute('aria-live', 'polite');
    expect(s.info().textContent).toContain('Showing 1-10 of 100');
    expect(s.nav()).toHaveAttribute('aria-label', 'Pagination');
    // Full controls: first, previous, next, last buttons plus the page input.
    expect(s.buttons().length).toBe(4);
    expect(s.input()).toBeInTheDocument();
  });

  it('shows default English aria-labels on the controls', async () => {
    const { container } = render(PaginationFixture);
    await tick();

    const s = scope(container, 'legacy');
    expect(s.byAria('First page')).toBeTruthy();
    expect(s.byAria('Previous page')).toBeTruthy();
    expect(s.byAria('Next page')).toBeTruthy();
    expect(s.byAria('Last page')).toBeTruthy();
    expect(s.input()).toHaveAttribute('aria-label', 'Page number');
  });

  it('disables first and previous on page 1 and last on the final page', async () => {
    const { container } = render(PaginationFixture);
    await tick();

    const s = scope(container, 'legacy');
    expect(s.byAria('First page').disabled).toBe(true);
    expect(s.byAria('Previous page').disabled).toBe(true);
    expect(s.byAria('Next page').disabled).toBe(false);
    expect(s.byAria('Last page').disabled).toBe(false);

    const mid = scope(container, 'mid-page');
    expect(mid.byAria('First page').disabled).toBe(false);
    expect(mid.byAria('Previous page').disabled).toBe(false);
    expect(mid.byAria('Next page').disabled).toBe(false);
    expect(mid.byAria('Last page').disabled).toBe(false);
    expect(mid.info().textContent).toContain('Showing 41-50 of 100');
  });

  it('renders only sequential controls when the total is unknown', async () => {
    const { container } = render(PaginationFixture);
    await tick();

    const s = scope(container, 'unknown-total');
    expect(s.nav()).toBeInTheDocument();
    // No first / last buttons and no page selector for unknown totals.
    expect(s.byAria('First page')).toBeUndefined();
    expect(s.byAria('Last page')).toBeUndefined();
    expect(s.input()).toBeNull();
    expect(s.buttons().length).toBe(2);
    // hasNextPage = page < 3, so next is enabled on page 1.
    expect(s.byAria('Next page').disabled).toBe(false);
    expect(s.byAria('Previous page').disabled).toBe(true);
  });

  it('renders a single empty page for totalCount=0', async () => {
    const { container } = render(PaginationFixture);
    await tick();

    const s = scope(container, 'empty');
    // Every navigation button is disabled on the empty page.
    expect(s.byAria('First page').disabled).toBe(true);
    expect(s.byAria('Previous page').disabled).toBe(true);
    expect(s.byAria('Next page').disabled).toBe(true);
    expect(s.byAria('Last page').disabled).toBe(true);
    // No "Showing" text without a positive total.
    expect(s.info().textContent).not.toContain('Showing');
  });

  it('supports simple controls without first/last and page input', async () => {
    const { container } = render(PaginationFixture);
    await tick();

    const s = scope(container, 'legacy-simple');
    expect(s.byAria('First page')).toBeUndefined();
    expect(s.byAria('Last page')).toBeUndefined();
    expect(s.input()).toBeNull();
    expect(s.buttons().length).toBe(2);
  });

  it('renders the legacy text render prop', async () => {
    const { container } = render(PaginationFixture);
    await tick();

    const s = scope(container, 'legacy-text');
    expect(s.info().textContent).toContain('Page 1 - showing 10 per page');
  });

  it('renders the compound layout with info, separator, page size and controls', async () => {
    const { container } = render(PaginationFixture);
    await tick();

    const s = scope(container, 'compound');
    expect(s.info()).toBeInTheDocument();
    expect(s.info().textContent).toContain('Showing 1-25 of 500');
    expect(s.separator()).toBeInTheDocument();
    expect(s.pageSelect()).toBeInTheDocument();
    expect(s.nav()).toBeInTheDocument();
    // Default page size options 25/50/100/250 inside the page size select.
    const trigger =
      s.pageSelect().querySelector('[role="combobox"]') ??
      s.pageSelect().querySelector('button');
    await fireEvent.click(trigger);
    await tick();
    const options = document.body.querySelectorAll('[role="option"]');
    expect([...options].map((o) => o.textContent.trim())).toEqual([
      '25',
      '50',
      '100',
      '250',
    ]);
  });

  it('supports custom info text via the render prop', async () => {
    const { container } = render(PaginationFixture);
    await tick();

    const s = scope(container, 'compound-custom-info');
    expect(s.info().textContent).toContain('Page 1 of 4');
  });

  it('overrides labels for internationalization', async () => {
    const { container } = render(PaginationFixture);
    await tick();

    const s = scope(container, 'i18n');
    expect(s.nav()).toHaveAttribute('aria-label', 'Pagination');
    expect(s.byAria('Première page')).toBeTruthy();
    expect(s.byAria('Page précédente')).toBeTruthy();
    expect(s.byAria('Page suivante')).toBeTruthy();
    expect(s.byAria('Dernière page')).toBeTruthy();
    expect(s.input()).toHaveAttribute('aria-label', 'Numéro de page');
  });

  it('reverts invalid page input and clamps on commit', async () => {
    const { container } = render(PaginationFixture);
    await tick();

    const s = scope(container, 'legacy');
    const pageInput = s.input();
    await fireEvent.input(pageInput, { target: { value: '2.5' } });
    await fireEvent.blur(pageInput);
    expect(pageInput.value).toBe('1');

    await fireEvent.input(pageInput, { target: { value: '3' } });
    await fireEvent.blur(pageInput);
    expect(pageInput.value).toBe('3');
    // Previous is enabled again after moving to page 3.
    expect(s.byAria('Previous page').disabled).toBe(false);

    // Out-of-range input clamps to the last page.
    await fireEvent.input(pageInput, { target: { value: '999' } });
    await fireEvent.blur(pageInput);
    expect(pageInput.value).toBe('10');
  });

  it('exposes paginationVariants with default controls', () => {
    expect(paginationVariants()).toContain('flex items-center justify-between');
    expect(paginationVariants({ controls: 'simple' })).toContain(
      'flex items-center justify-between',
    );
  });
});
