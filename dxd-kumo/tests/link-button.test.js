import { render } from '@testing-library/svelte';
import { createRawSnippet, tick } from 'svelte';
import { describe, expect, it } from 'vitest';
import LinkButton from '../src/lib/custom/LinkButton.svelte';
import RefreshButton from '../src/lib/custom/RefreshButton.svelte';

const text = (value) => createRawSnippet(() => ({ render: () => `<span>${value}</span>` }));

const link = (container) => container.querySelector('[data-kumo-component="LinkButton"]');

describe('LinkButton trigger element', () => {
  it('renders the anchor itself as the tooltip trigger (no nested button)', async () => {
    // Regression: the tooltip used to wrap the anchor in its default <button>
    // trigger. An anchor inside a button is invalid HTML and swallows the
    // navigation, so the link stopped working whenever `title` was set.
    const { container } = render(LinkButton, {
      href: '/components/link',
      variant: 'secondary',
      title: 'Opens the Link component docs',
      children: text('Read Link docs'),
    });
    await tick();

    expect(container.querySelectorAll('button')).toHaveLength(0);

    const anchor = link(container);
    expect(anchor).toBeInTheDocument();
    expect(anchor.tagName).toBe('A');
    expect(anchor.getAttribute('href')).toBe('/components/link');
    expect(anchor.textContent).toContain('Read Link docs');
  });

  it('renders a plain anchor with no wrapper when there is no title', async () => {
    const { container } = render(LinkButton, {
      href: '/components/link',
      variant: 'secondary',
      children: text('Docs'),
    });

    const anchor = link(container);
    expect(anchor.tagName).toBe('A');
    expect(anchor.getAttribute('href')).toBe('/components/link');
    expect(container.querySelectorAll('button')).toHaveLength(0);
  });

  it('adds target and rel for external links', () => {
    const { container } = render(LinkButton, {
      href: 'https://developers.cloudflare.com',
      external: true,
      children: text('Cloudflare Docs'),
    });

    const anchor = link(container);
    expect(anchor.getAttribute('target')).toBe('_blank');
    expect(anchor.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('renders a disabled button (not a link) when disabled', () => {
    const { container } = render(LinkButton, {
      href: '/components/link',
      disabled: true,
      title: 'You need edit access to continue',
      children: text('Disabled with tooltip'),
    });

    // Upstream swaps to Button for the disabled state so it cannot navigate.
    const disabled = link(container);
    expect(disabled.tagName).toBe('BUTTON');
    expect(disabled).toBeDisabled();
    expect(container.querySelector('a')).toBeNull();
  });
});

describe('RefreshButton loading state', () => {
  it('only animates the icon while loading (button stays enabled)', () => {
    // Upstream passes `loading` to the icon class only; forwarding it to Button
    // disabled the control and added a second spinner.
    const { container } = render(RefreshButton, { loading: true });
    const button = container.querySelector('[data-kumo-component="Button"]');

    expect(button).toBeInTheDocument();
    expect(button).not.toBeDisabled();
    expect(button.getAttribute('aria-label')).toBe('Refresh');
    // Exactly one svg: the refresh icon itself, not an extra loader.
    expect(button.querySelectorAll('svg')).toHaveLength(1);
    expect(button.innerHTML).toContain('animate-refresh');
  });

  it('keeps the button enabled when not loading and honours a custom label', () => {
    const { container } = render(RefreshButton, { 'aria-label': 'Reload data' });
    const button = container.querySelector('[data-kumo-component="Button"]');

    expect(button).not.toBeDisabled();
    expect(button.getAttribute('aria-label')).toBe('Reload data');
    expect(button.innerHTML).not.toContain('animate-refresh');
  });
});
