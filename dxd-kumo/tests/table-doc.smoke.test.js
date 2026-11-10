import { render, screen, cleanup } from '@testing-library/svelte';
import { afterEach, describe, expect, it } from 'vitest';
import TableDoc from '../src/lib/docs/TableDoc.svelte';

afterEach(cleanup);

describe('Table docs page', () => {
  it('renders every documented section', () => {
    render(TableDoc);

    expect(screen.getByRole('heading', { level: 1, name: 'Table' })).toBeInTheDocument();

    for (const heading of [
      'Installation',
      'Usage',
      'Examples',
      'With Checkboxes',
      'Compact Header',
      'Selected Row',
      'Fixed Layout with Column Sizes',
      'Sticky Column',
      'Compact Header with Sticky Column',
      'Full Example',
      'API Reference',
      'TanStack Table Integration',
      'Accessibility',
      'Semantic HTML',
      'Checkbox Labels',
      'Keyboard Navigation',
    ]) {
      expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument();
    }
  });

  it('renders a live table for every example section', () => {
    const { container } = render(TableDoc);
    // Intro + 6 example tables
    expect(container.querySelectorAll('table').length).toBeGreaterThanOrEqual(7);
    // Checkbox demos expose selectable rows
    expect(container.querySelectorAll('[role="checkbox"]').length).toBeGreaterThan(0);
  });
});
