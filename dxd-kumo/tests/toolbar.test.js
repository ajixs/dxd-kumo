import { render, cleanup } from '@testing-library/svelte';
import { describe, expect, it, afterEach, vi } from 'vitest';
import ToolbarFixture from './fixtures/ToolbarFixture.svelte';
import {
  Toolbar,
  KUMO_TOOLBAR_VARIANTS,
  KUMO_TOOLBAR_DEFAULT_VARIANTS,
  TOOLBAR_CONTROL_STYLES,
} from '@dxd/kumo/components/toolbar';

const tick = () => new Promise((r) => setTimeout(r, 60));

afterEach(cleanup);

function keydown(target, key) {
  target.dispatchEvent(
    new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }),
  );
}

describe('Toolbar web parity', () => {
  it('exposes the compound namespace and variant tokens', () => {
    expect(Toolbar).toBeDefined();
    expect(Toolbar.Button).toBeDefined();
    expect(Toolbar.Link).toBeDefined();
    expect(Toolbar.Input).toBeDefined();
    expect(Toolbar.InputGroup).toBeDefined();
    expect(KUMO_TOOLBAR_DEFAULT_VARIANTS.size).toBe('base');
    expect(Object.keys(KUMO_TOOLBAR_VARIANTS.size)).toEqual([
      'xs',
      'sm',
      'base',
      'lg',
    ]);
  });

  it('renders the toolbar root as a grouped card with roving focus', async () => {
    const { container } = render(ToolbarFixture);
    await tick();

    const toolbar = container.querySelector('[data-testid="toolbar"]');
    expect(toolbar.getAttribute('role')).toBe('toolbar');
    expect(toolbar.getAttribute('data-kumo-component')).toBe('Toolbar');
    expect(toolbar.className).toContain('inline-flex');
    expect(toolbar.className).toContain('rounded-lg');
    expect(toolbar.className).toContain('ring-kumo-line');

    // Roving tabindex: only the first item is tabbable.
    const items = [
      toolbar.querySelector('input'),
      toolbar.querySelector('[data-testid="filter"]'),
      toolbar.querySelector('[data-testid="plain"]'),
    ];
    expect(items.map((el) => el.tabIndex)).toEqual([0, -1, -1]);
  });

  it('styles every control with the shared toolbar control styles', async () => {
    const { container } = render(ToolbarFixture);
    await tick();

    const button = container.querySelector('[data-testid="plain"]');
    expect(button.tagName).toBe('BUTTON');
    expect(button.getAttribute('data-kumo-component')).toBe('Toolbar.Button');
    expect(button.className).toContain('rounded-none');
    expect(button.className).toContain('border-0');
    expect(button.className).toContain('bg-transparent');
    expect(TOOLBAR_CONTROL_STYLES).toContain('focus:z-2');
  });

  it('renders an icon-only button with the square shape', async () => {
    const { container } = render(ToolbarFixture);
    await tick();

    const filter = container.querySelector('[data-testid="filter"]');
    expect(filter.className).toContain('size-9');
    expect(filter.className).toContain('p-0');
    expect(filter.getAttribute('aria-label')).toBe('Filter');
  });

  it('keeps disabled buttons focusable with aria-disabled and inert clicks', async () => {
    const { container } = render(ToolbarFixture);
    await tick();

    const disabled = container.querySelector('[data-testid="disabled"]');
    const loading = container.querySelector('[data-testid="loading"]');
    expect(disabled.getAttribute('aria-disabled')).toBe('true');
    expect(disabled.disabled).toBe(false);
    expect(loading.getAttribute('aria-disabled')).toBe('true');
  });

  it('removes a control from the roving order with focusableWhenDisabled=false', async () => {
    const { container } = render(ToolbarFixture);
    await tick();

    const unfocusable = container.querySelector('[data-testid="unfocusable"]');
    expect(unfocusable.disabled).toBe(true);
    expect(unfocusable.getAttribute('aria-disabled')).toBe(null);
  });

  it('moves focus with arrow keys and skips unregistered disabled controls', async () => {
    const { container } = render(ToolbarFixture);
    await tick();

    const toolbar = container.querySelector('[data-testid="toolbar-disabled"]');
    const enabled = toolbar.querySelector('[data-testid="enabled"]');
    const disabled = toolbar.querySelector('[data-testid="disabled"]');

    enabled.focus();
    expect(document.activeElement).toBe(enabled);

    keydown(enabled, 'ArrowRight');
    expect(document.activeElement).toBe(disabled);
    // The focusableWhenDisabled=false control is skipped entirely.
    const last = toolbar.querySelector('[data-testid="last"]');
    keydown(document.activeElement, 'ArrowRight');
    keydown(document.activeElement, 'ArrowRight');
    expect(document.activeElement).toBe(last);
  });

  it('does not fire clicks on disabled toolbar buttons', async () => {
    const { container } = render(ToolbarFixture);
    await tick();

    const disabled = container.querySelector('[data-testid="disabled"]');
    const enabled = container.querySelector('[data-testid="enabled"]');
    const count = () =>
      container.querySelector('[data-testid="click-count"]').textContent;
    const before = Number(count());

    disabled.click();
    await tick();
    expect(Number(count())).toBe(before);

    enabled.click();
    await tick();
    expect(Number(count())).toBe(before + 1);
  });

  it('renders Toolbar.Input with the toolbar input marker', async () => {
    const { container } = render(ToolbarFixture);
    await tick();

    const input = container.querySelector('[data-testid="input"]');
    expect(input.tagName).toBe('INPUT');
    expect(input.hasAttribute('data-kumo-toolbar-input')).toBe(true);
    expect(input.className).toContain('rounded-none');
    expect(input.getAttribute('placeholder')).toBe('Search');
  });

  it('renders Toolbar.Link as an anchor participating in the toolbar', async () => {
    const { container } = render(ToolbarFixture);
    await tick();

    const link = container.querySelector('[data-testid="docs-link"]');
    expect(link.tagName).toBe('A');
    expect(link.getAttribute('href')).toBe('#docs');
    expect(link.getAttribute('data-kumo-component')).toBe('Toolbar.Link');
    expect(link.className).toContain('rounded-none');
  });

  it('locks the deprecated size prop onto every control', async () => {
    const { container } = render(ToolbarFixture);
    await tick();

    const toolbar = container.querySelector('[data-testid="toolbar-xs"]');
    expect(toolbar.className).toContain('text-xs');
    const button = toolbar.querySelector('[data-testid="xs-button"]');
    expect(button.className).toContain('text-xs');
  });
});
