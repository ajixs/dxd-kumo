import { readFileSync } from 'node:fs';
import { render } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it } from 'vitest';
import Badge from '../src/lib/custom/Badge.svelte';

const text = (value) => createRawSnippet(() => ({ render: () => `<span>${value}</span>` }));
const icon = createRawSnippet(() => ({ render: () => '<svg data-testid="badge-icon"></svg>' }));

describe('Badge web parity', () => {
  it('matches the web badge metadata and dot geometry', () => {
    const { container } = render(Badge, {
      variant: 'success',
      appearance: 'dot',
      children: text('Healthy'),
    });

    const badge = container.querySelector('[data-kumo-component="Badge"]');
    expect(badge).toBeInTheDocument();
    expect(badge?.querySelector('[aria-hidden="true"]')).toHaveClass('size-1.75');
  });

  it('adds icon padding for filled badges', () => {
    const { container } = render(Badge, {
      variant: 'success',
      icon,
      children: text('Verified'),
    });

    expect(container.querySelector('[data-kumo-component="Badge"]')).toHaveClass('pl-1.5');
    expect(container.querySelector('[data-testid="badge-icon"]')).toBeInTheDocument();
  });

  it('does not render icons in dot appearance', () => {
    const { container } = render(Badge, {
      variant: 'success',
      appearance: 'dot',
      icon,
      children: text('Healthy'),
    });

    expect(container.querySelector('[data-testid="badge-icon"]')).not.toBeInTheDocument();
  });

  it('ports every section from the web documentation', () => {
    const source = readFileSync(`${process.cwd()}/src/lib/docs/BadgeDoc.svelte`, 'utf8');
    for (const heading of [
      'Installation',
      'Usage',
      'Primary Badges',
      'Other color variants',
      'Dot badges',
      'In a sentence',
      'With an icon',
      'Linked badge',
      'API Reference',
    ]) {
      expect(source).toContain(`>${heading}<`);
    }
    expect(source).toContain('variant="teal-subtle"');
    expect(source).toContain('variant="destructive"');
  });
});
