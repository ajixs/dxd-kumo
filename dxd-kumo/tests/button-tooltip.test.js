import { render, fireEvent } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import Button from '../src/lib/custom/Button.svelte';
import Tooltip from '../src/lib/custom/Tooltip.svelte';
import TooltipProvider from '../src/lib/custom/TooltipProvider.svelte';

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

describe('Button title (tooltip) sizing and disabled trigger', () => {
  it('keeps the button at its own size instead of inheriting trigger resets', () => {
    // Regression: Tooltip forced `h-auto min-h-0 p-0 bg-transparent` onto ANY
    // trigger. With a Button as the custom child that flattened it from 36px
    // to 21px (icon-only: 16px). Upstream only applies those resets to its own
    // default <button> trigger.
    const { container } = render(Button, {
      variant: 'secondary',
      title: 'Create a new Worker',
      children: text('Create Worker'),
    });

    const button = container.querySelector('[data-kumo-component="Button"]');
    expect(button).toBeInTheDocument();
    expect(button.tagName).toBe('BUTTON');
    // The Button's own variant classes must survive.
    expect(button.className).toContain('h-9');
    expect(button.className).not.toContain('min-h-0');
  });

  it('wraps a disabled titled button in an inline-flex span trigger', () => {
    // Upstream: `title && (disabled || loading)` renders the tooltip trigger as
    // a span. A disabled <button> does not fire pointer events reliably, so
    // hovering it could never open the tooltip without the wrapper.
    const { container } = render(Button, {
      variant: 'secondary',
      title: 'You need edit access',
      disabled: true,
      children: text('Create Worker'),
    });

    const button = container.querySelector('[data-kumo-component="Button"]');
    expect(button).toBeDisabled();
    expect(button.parentElement.tagName).toBe('SPAN');
    expect(button.parentElement.className).toContain('inline-flex');
  });
});

describe('TooltipProvider grouping hook', () => {
  it('renders its children and marks the subtree for Tooltip', () => {
    // Tooltip checks getContext('kumo-tooltip-provider') and skips injecting its
    // own provider when one is present. Before this, every Tooltip wrapped
    // itself in Tooltip.Provider, so skip-delay grouping never applied.
    // NOTE: the delay/closeDelay timing itself is verified in a real browser
    // (jsdom + bits-ui hover do not cooperate — see docs/AGENTS note).
    const { container } = render(TooltipProvider, {
      children: createRawSnippet(() => ({
        render: () => '<span data-testid="inner">child</span>',
      })),
    });
    expect(container.querySelector('[data-testid="inner"]')).toBeInTheDocument();
  });
});
