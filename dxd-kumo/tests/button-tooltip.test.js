import { render } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it } from 'vitest';
import Button from '../src/lib/custom/Button.svelte';
import Tooltip from '../src/lib/custom/Tooltip.svelte';

const text = (value) => createRawSnippet(() => ({ render: () => `<span>${value}</span>` }));

describe('Button + Tooltip audit fixes', () => {
  it('renders the button itself as the tooltip trigger (no nested button)', () => {
    const { container } = render(Button, {
      title: 'Save changes',
      icon: 'plus',
    });

    const buttons = container.querySelectorAll('button');
    expect(buttons.length).toBe(1);

    const button = container.querySelector('[data-kumo-component="Button"]');
    expect(button).toBeInTheDocument();
    expect(button.tagName).toBe('BUTTON');
    expect(button.getAttribute('aria-label')).toBe('Save changes');
  });

  it('falls back the aria-label to title without leaking into aria-labelledby usage', () => {
    const { container } = render(Button, {
      title: 'Remove',
      icon: 'plus',
      'aria-labelledby': 'archive-label',
    });

    const button = container.querySelector('[data-kumo-component="Button"]');
    expect(button.getAttribute('aria-label')).toBeNull();
    expect(button.getAttribute('aria-labelledby')).toBe('archive-label');
  });

  it('supports controlled tooltips: open={true} renders the popup without hover', () => {
    render(Tooltip, {
      open: true,
      content: 'Controlled content',
      children: text('Trigger'),
    });

    const popup = document.body.querySelector('.kumo-tooltip-popup');
    expect(popup).toBeInTheDocument();
    expect(popup.textContent).toContain('Controlled content');
  });
});
