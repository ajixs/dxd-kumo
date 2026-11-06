import { cleanup, render } from '@testing-library/svelte';
import { afterEach, describe, expect, it } from 'vitest';
import DocsShellFixture from './fixtures/DocsShellFixture.svelte';

afterEach(cleanup);

describe('docs shell regressions', () => {
  it('ComponentExample preview={false} hides the preview box (installation snippets)', () => {
    const { container } = render(DocsShellFixture);
    const preview = container.querySelector('.component-preview');
    expect(preview).toBeTruthy();
    // Hidden via the no-preview class — an empty 120px box must not be shown.
    // (Svelte scoped styles are not injected in jsdom, so assert the hook class;
    // the computed `display: none` was verified against the dev server.)
    expect(preview.className).toContain('no-preview');
  });

  it('label tooltip trigger is a single named button (no nested interactive element)', () => {
    const { container } = render(DocsShellFixture);
    const trigger = container.querySelector('button[data-tooltip-trigger]');
    expect(trigger).toBeTruthy();
    expect(trigger.getAttribute('aria-label')).toBe('More information');
    // A <button> inside a <button> is invalid HTML and leaves the outer one unnamed.
    expect(trigger.querySelectorAll('button').length).toBe(0);
  });

  it('InputGroupButton does not wrap a button inside a button', () => {
    const { container } = render(DocsShellFixture);
    expect(container.querySelectorAll('button button').length).toBe(0);
    const slot = container.querySelector('[data-slot="input-group-button"]');
    expect(slot).toBeTruthy();
    expect(slot.tagName).not.toBe('BUTTON');
  });
});
