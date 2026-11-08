import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, fireEvent, cleanup } from '@testing-library/svelte';
import CommandPaletteHost from './fixtures/CommandPaletteHost.svelte';
import CommandPaletteHighlightedText from '../src/lib/custom/CommandPaletteHighlightedText.svelte';

// jsdom lacks scrollIntoView; bits-ui calls it when an item is highlighted.
if (!Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = function () {};
}

afterEach(cleanup);

// CommandPalette portal ke document.body → query via document.

const input = () => document.querySelector('input[role="combobox"]');

describe('CommandPalette — opening and closing', () => {
  it('renders input when open is true', () => {
    render(CommandPaletteHost, {});
    expect(input()).toBeTruthy();
    expect(input().getAttribute('placeholder')).toBe('Search commands...');
  });

  it('does not render when open is false', () => {
    render(CommandPaletteHost, { open: false });
    expect(input()).toBeNull();
  });

  it('has role=dialog on popup', () => {
    render(CommandPaletteHost, {});
    expect(document.querySelector('[role="dialog"]')).toBeTruthy();
  });

  it('calls onOpenChange(false) when backdrop is clicked', async () => {
    const onOpenChange = vi.fn();
    render(CommandPaletteHost, { onOpenChange });
    const backdrop = document.querySelector('[class*="opacity-80"]');
    expect(backdrop).toBeTruthy();
    await fireEvent.click(backdrop);
    await new Promise((r) => setTimeout(r, 20));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});

describe('CommandPalette — input', () => {
  it('calls onValueChange when typing', async () => {
    const onValueChange = vi.fn();
    render(CommandPaletteHost, { onValueChange });
    const el = input();
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    setter.call(el, 'test');
    await fireEvent(el, new Event('input', { bubbles: true }));
    await new Promise((r) => setTimeout(r, 10));
    expect(onValueChange).toHaveBeenCalled();
  });

  it('renders controlled value', () => {
    render(CommandPaletteHost, { value: 'existing search' });
    expect(input().value).toBe('existing search');
  });

  it('auto-focuses the input when open', async () => {
    render(CommandPaletteHost, {});
    await new Promise((r) => setTimeout(r, 20));
    expect(document.activeElement).toBe(input());
  });
});

describe('CommandPalette — items', () => {
  it('renders items and group labels from all groups', () => {
    render(CommandPaletteHost, {});
    expect(document.body.textContent).toContain('Create New Project');
    expect(document.body.textContent).toContain('Open Settings');
    expect(document.body.textContent).toContain('Dashboard');
    expect(document.body.textContent).toContain('Analytics');
    expect(document.body.textContent).toContain('Commands');
    expect(document.body.textContent).toContain('Pages');
  });

  it('items have cursor-pointer styling', () => {
    render(CommandPaletteHost, {});
    const el = [...document.querySelectorAll('[role="option"]')].find(
      (n) => n.textContent.trim() === 'Create New Project',
    );
    expect(el).toBeTruthy();
    expect(el.className).toContain('cursor-pointer');
  });

  it('renders items from a flat (ungrouped) list', () => {
    render(CommandPaletteHost, {
      flatItems: [
        { id: '1', title: 'Copy' },
        { id: '2', title: 'Paste' },
      ],
    });
    expect(document.body.textContent).toContain('Copy');
    expect(document.body.textContent).toContain('Paste');
  });

  it('selects an item via pointerdown/pointerup (bits-ui contract)', async () => {
    const onSelect = vi.fn();
    render(CommandPaletteHost, { onSelect });
    const dash = [...document.querySelectorAll('[role="option"]')].find(
      (n) => n.textContent.trim() === 'Dashboard',
    );
    expect(dash).toBeTruthy();
    dash.dispatchEvent(
      new PointerEvent('pointerdown', { bubbles: true, cancelable: true, clientX: 5, clientY: 5 }),
    );
    dash.dispatchEvent(
      new PointerEvent('pointerup', { bubbles: true, cancelable: true, clientX: 5, clientY: 5 }),
    );
    // jsdom doesn't synthesize a click event from pointerup (in a real browser
    // the click follows automatically) — dispatch manually for the Item onClick path.
    dash.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    await new Promise((r) => setTimeout(r, 20));
    expect(onSelect).toHaveBeenCalledWith(
      expect.objectContaining({ title: 'Dashboard' }),
      { newTab: false },
    );
  });

  it('supports ResultItem rendering', () => {
    render(CommandPaletteHost, { useResultItem: true });
    const items = document.querySelectorAll('[data-kumo-part="result-item"]');
    expect(items.length).toBe(4);
    expect(document.body.textContent).toContain('Create New Project');
  });
});

describe('CommandPalette — empty state', () => {
  it('renders empty message when no items', () => {
    render(CommandPaletteHost, { showEmpty: true });
    expect(document.body.textContent).toContain('No results found');
  });
});

describe('CommandPalette — loading state', () => {
  it('renders the loading container when shown', () => {
    render(CommandPaletteHost, { showLoading: true });
    const loading = document.querySelector('.p-8.flex.items-center');
    expect(loading).toBeTruthy();
  });
});

describe('CommandPalette — footer', () => {
  it('renders footer content', () => {
    render(CommandPaletteHost, {});
    expect(document.body.textContent).toContain('Use arrow keys to navigate');
  });
});

describe('CommandPalette.HighlightedText', () => {
  it('uses a themed background for matching text', () => {
    const { container, unmount } = render(CommandPaletteHighlightedText, {
      text: 'Autocomplete',
      highlights: [[0, 3]],
    });
    const mark = container.querySelector('mark');
    expect(mark).toBeTruthy();
    expect(mark.textContent).toBe('Auto');
    expect(mark.className).toContain('bg-kumo-warning/50');
    unmount();
  });

  it('merges overlapping and adjacent ranges', () => {
    const { container, unmount } = render(CommandPaletteHighlightedText, {
      text: 'Autocomplete',
      highlights: [
        [0, 3],
        [4, 6],
      ],
    });
    const marks = container.querySelectorAll('mark');
    // [0,3]="Auto" and [4,6]="com" adjacent (4 <= 3+1) → merged [0,6]="Autocom".
    expect(marks.length).toBe(1);
    expect(marks[0].textContent).toBe('Autocom');
    unmount();
  });

  it('keeps disjoint ranges separate', () => {
    const { container, unmount } = render(CommandPaletteHighlightedText, {
      text: 'Autocomplete',
      highlights: [
        [0, 3],
        [5, 8],
      ],
    });
    const marks = container.querySelectorAll('mark');
    expect(marks.length).toBe(2);
    expect(marks[0].textContent).toBe('Auto');
    expect(marks[1].textContent).toBe('ompl');
    unmount();
  });

  it('renders plain span without highlights', () => {
    const { container, unmount } = render(CommandPaletteHighlightedText, {
      text: 'plain',
      className: 'my-class',
    });
    expect(container.querySelector('mark')).toBeNull();
    const span = container.querySelector('span');
    expect(span.textContent).toBe('plain');
    expect(span.className).toContain('my-class');
    unmount();
  });
});

describe('CommandPalette — keyboard navigation', () => {
  it('highlights an item with ArrowDown', async () => {
    render(CommandPaletteHost, {});
    const el = input();
    await fireEvent.focus(el);
    await fireEvent.keyDown(el, { key: 'ArrowDown' });
    await new Promise((r) => setTimeout(r, 20));
    expect(document.querySelector('[data-highlighted]')).toBeTruthy();
  });

  it('auto-highlights the first item on open (autoHighlight="always" parity)', async () => {
    // Gap #4 regression: the FIRST item must already be highlighted as soon
    // as results appear, so Enter selects immediately without a manual ArrowDown.
    render(CommandPaletteHost, {});
    await new Promise((r) => setTimeout(r, 40));
    const highlighted = document.querySelector('[data-highlighted]');
    expect(highlighted).toBeTruthy();
    expect(highlighted.getAttribute('data-value')).toBeTruthy();
    const all = [...document.querySelectorAll('[role="option"]')];
    expect(all[0]).toBe(highlighted);
  });

  it('handles Cmd/Ctrl+Enter for new tab selection', async () => {
    const onSelect = vi.fn();
    render(CommandPaletteHost, { onSelect });
    const el = input();
    await fireEvent.focus(el);
    await fireEvent.keyDown(el, { key: 'ArrowDown' });
    await new Promise((r) => setTimeout(r, 20));
    await fireEvent.keyDown(el, { key: 'Enter', metaKey: true });
    await new Promise((r) => setTimeout(r, 20));
    expect(onSelect).toHaveBeenCalledWith(expect.anything(), { newTab: true });
  });

  it('bridge: Enter without modifier calls the highlighted item onClick', async () => {
    const onSelect = vi.fn();
    render(CommandPaletteHost, { onSelect });
    const el = input();
    await fireEvent.focus(el);
    await fireEvent.keyDown(el, { key: 'ArrowDown' });
    await new Promise((r) => setTimeout(r, 20));
    await fireEvent.keyDown(el, { key: 'Enter' });
    await new Promise((r) => setTimeout(r, 20));
    expect(onSelect).toHaveBeenCalledWith(expect.anything(), { newTab: false });
  });

  it('bridge: Enter works immediately on open (first item auto-highlighted)', async () => {
    const onSelect = vi.fn();
    render(CommandPaletteHost, { onSelect });
    const el = input();
    await new Promise((r) => setTimeout(r, 40));
    // Without ArrowDown — the first item is already highlighted by the gap-#4 fix.
    await fireEvent.keyDown(el, { key: 'Enter' });
    await new Promise((r) => setTimeout(r, 20));
    expect(onSelect).toHaveBeenCalled();
  });

  it('calls onItemHighlighted when navigating', async () => {
    const onItemHighlighted = vi.fn();
    render(CommandPaletteHost, { onItemHighlighted });
    const el = input();
    await fireEvent.focus(el);
    await fireEvent.keyDown(el, { key: 'ArrowDown' });
    await new Promise((r) => setTimeout(r, 20));
    expect(onItemHighlighted).toHaveBeenCalled();
    const [item, details] = onItemHighlighted.mock.calls[0];
    expect(item).toBeTruthy();
    expect(typeof details.index).toBe('number');
  });
});

describe('CommandPalette — escape', () => {
  it('calls onOpenChange(false) on Escape', async () => {
    const onOpenChange = vi.fn();
    render(CommandPaletteHost, { onOpenChange });
    const el = input();
    await fireEvent.focus(el);
    await fireEvent.keyDown(el, { key: 'Escape' });
    await new Promise((r) => setTimeout(r, 20));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});
