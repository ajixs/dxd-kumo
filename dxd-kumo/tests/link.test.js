import { render, cleanup } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it, afterEach, vi } from 'vitest';
import Link from '../src/lib/custom/Link.svelte';
import LinkExternalIcon from '../src/lib/custom/LinkExternalIcon.svelte';
import LinkProviderFixture from './fixtures/LinkProviderFixture.svelte';
import CustomLinkFixture from './fixtures/CustomLinkFixture.svelte';
import LinkCompound, { Link as LinkFromCompound } from '../src/lib/custom/link-compound.js';
import {
  linkVariants,
  KUMO_LINK_VARIANTS,
  KUMO_LINK_DEFAULT_VARIANTS,
} from '../src/lib/custom/link-variants.js';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const text = (value) => createRawSnippet(() => ({ render: () => `<span>${value}</span>` }));

describe('Link variant contract (upstream parity)', () => {
  it('exposes the three upstream variants and inline default', () => {
    expect(Object.keys(KUMO_LINK_VARIANTS.variant)).toEqual(['inline', 'current', 'plain']);
    expect(KUMO_LINK_DEFAULT_VARIANTS.variant).toBe('inline');
  });

  it('inline variant carries link color, underline and link-current', () => {
    const classes = KUMO_LINK_VARIANTS.variant.inline.classes;
    expect(classes).toContain('text-kumo-link');
    expect(classes).toContain('underline');
    expect(classes).toContain('link-current');
  });

  it('current variant inherits color', () => {
    const classes = KUMO_LINK_VARIANTS.variant.current.classes;
    expect(classes).toContain('text-current');
    expect(classes).toContain('underline');
    expect(classes).toContain('link-current');
  });

  it('plain variant keeps link color but drops the underline', () => {
    const classes = KUMO_LINK_VARIANTS.variant.plain.classes;
    expect(classes).toContain('text-kumo-link');
    expect(classes).not.toContain('underline');
  });

  it('linkVariants() defaults to inline and resolves every variant', () => {
    expect(linkVariants()).toContain('text-kumo-link');
    expect(linkVariants()).toContain('underline');
    expect(linkVariants({ variant: 'current' })).toContain('text-current');
    expect(linkVariants({ variant: 'plain' })).toContain('text-kumo-link');
  });

  it('unknown variant falls back to the default without throwing', () => {
    expect(() => linkVariants({ variant: 'nope' })).not.toThrow();
  });
});

describe('Link rendering', () => {
  it('renders an anchor with href and the shared layout classes', () => {
    const { container } = render(Link, { href: '/docs', children: text('Docs') });
    const a = container.querySelector('a');

    expect(a).toBeInTheDocument();
    expect(a).toHaveAttribute('href', '/docs');
    expect(a).toHaveAttribute('data-kumo-component', 'Link');
    expect(a).toHaveClass('group/link');
    expect(a).toHaveClass('inline-flex');
    expect(a).toHaveClass('has-[>[data-kumo-component=Badge]]:rounded-full');
    expect(a.textContent).toContain('Docs');
  });

  it('applies the inline variant by default and current/plain on request', () => {
    const { container: inline } = render(Link, { href: '#', children: text('a') });
    expect(inline.querySelector('a')).toHaveClass('text-kumo-link');
    expect(inline.querySelector('a')).toHaveClass('underline');
    cleanup();

    const { container: current } = render(Link, {
      href: '#',
      variant: 'current',
      children: text('b'),
    });
    expect(current.querySelector('a')).toHaveClass('text-current');
    cleanup();

    const { container: plain } = render(Link, { href: '#', variant: 'plain', children: text('c') });
    const plainAnchor = plain.querySelector('a');
    expect(plainAnchor).toHaveClass('text-kumo-link');
    expect(plainAnchor).not.toHaveClass('underline');
  });

  it('merges caller classes after the variant classes', () => {
    const { container } = render(Link, {
      href: '#',
      class: 'text-base font-semibold',
      children: text('x'),
    });
    const a = container.querySelector('a');
    expect(a).toHaveClass('text-base');
    expect(a).toHaveClass('font-semibold');
    expect(a).toHaveClass('text-kumo-link');
  });

  it('forwards native anchor attributes (target, rel, aria-label)', () => {
    const { container } = render(Link, {
      props: {
        href: 'https://example.com',
        target: '_blank',
        rel: 'noopener noreferrer',
        'aria-label': 'Example site',
        children: text('External'),
      },
    });
    const a = container.querySelector('a');
    expect(a).toHaveAttribute('target', '_blank');
    expect(a).toHaveAttribute('rel', 'noopener noreferrer');
    expect(a).toHaveAttribute('aria-label', 'Example site');
  });
});

describe('Link `to` deprecation', () => {
  it('still resolves `to` as the href (backwards compatibility)', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { container } = render(Link, { to: '/legacy', children: text('Legacy') });
    expect(container.querySelector('a')).toHaveAttribute('href', '/legacy');
  });

  it('emits a deprecation warning when `to` is used', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(Link, { to: '/old', children: text('Old') });
    const messages = warn.mock.calls.flat().join('\n');
    expect(messages).toContain('The `to` prop is deprecated');
  });

  it('does not warn when only `href` is used', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(Link, { href: '/new', children: text('New') });
    expect(warn).not.toHaveBeenCalled();
  });

  it('prefers href over to when both are provided', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { container } = render(Link, { href: '/href', to: '/to', children: text('Both') });
    expect(container.querySelector('a')).toHaveAttribute('href', '/href');
  });
});

describe('Link render snippet bypasses the default anchor', () => {
  it('invokes the snippet with the merged props', () => {
    let received;
    const renderSnippet = createRawSnippet((props) => {
      received = props;
      return { render: () => `<button data-custom-router>Dashboard</button>` };
    });

    const { container } = render(Link, {
      href: '/dashboard',
      variant: 'inline',
      render: renderSnippet,
      children: text('ignored'),
    });

    expect(container.querySelector('button[data-custom-router]')).toBeInTheDocument();
    expect(container.querySelector('a')).toBeNull();
    // createRawSnippet hands snippet params over as getters.
    const merged = received();
    expect(merged.href).toBe('/dashboard');
    expect(merged['data-kumo-component']).toBe('Link');
    expect(String(merged.class)).toContain('text-kumo-link');
  });
});

describe('LinkProvider context', () => {
  it('routes every Link through the provided component', () => {
    const { container } = render(LinkProviderFixture, {
      component: CustomLinkFixture,
      href: '/dashboard',
      label: 'Dashboard',
    });

    const a = container.querySelector('a[data-custom-link]');
    expect(a).toBeInTheDocument();
    expect(a).toHaveAttribute('href', '/dashboard');
    // The Link styling still lands on whatever element the provider renders.
    expect(a).toHaveClass('text-kumo-link');
    expect(a.textContent).toContain('Dashboard');
  });

  it('falls back to a plain anchor when no component is configured', () => {
    const { container } = render(LinkProviderFixture, {
      component: null,
      href: '/plain',
      label: 'Plain',
    });

    const a = container.querySelector('a');
    expect(a).toBeInTheDocument();
    expect(a).toHaveAttribute('href', '/plain');
    expect(a).not.toHaveAttribute('data-custom-link');
    expect(a).toHaveAttribute('data-kumo-component', 'Link');
  });
});

describe('Link.ExternalIcon', () => {
  it('is exposed on the compound namespace', () => {
    expect(LinkCompound.ExternalIcon).toBeDefined();
    expect(LinkFromCompound.ExternalIcon).toBeDefined();
  });

  it('renders an aria-hidden 1em svg with the upstream path', () => {
    const { container } = render(LinkExternalIcon, {});
    const svg = container.querySelector('svg');

    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('width', '1em');
    expect(svg).toHaveAttribute('height', '1em');
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24');
    expect(svg).toHaveClass('link-external-icon');
    expect(svg.querySelectorAll('path')).toHaveLength(2);
  });

  it('renders inside a Link next to the label', () => {
    const { container } = render(Link, {
      props: {
        href: 'https://cloudflare.com',
        target: '_blank',
        rel: 'noopener noreferrer',
        children: createRawSnippet(() => ({
          render: () =>
            '<span>Visit Cloudflare<svg data-ext aria-hidden="true"></svg></span>',
        })),
      },
    });
    const a = container.querySelector('a');
    expect(a.querySelector('svg[data-ext]')).toBeInTheDocument();
    expect(a.textContent).toContain('Visit Cloudflare');
  });
});
