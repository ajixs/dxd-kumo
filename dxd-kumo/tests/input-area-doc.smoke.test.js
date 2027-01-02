import { render, screen, cleanup } from '@testing-library/svelte';
import { waitFor } from '@testing-library/dom';
import { afterEach, describe, expect, it } from 'vitest';
import InputAreaDoc from '../src/lib/docs/InputAreaDoc.svelte';

afterEach(cleanup);

describe('InputArea docs page', () => {
  it('renders every documented section', () => {
    render(InputAreaDoc);

    // Spaced, like every other multi-word page title here. Upstream titles the
    // page "InputArea" (the identifier); the divergence is recorded with the
    // other five in tests/page-title-casing.test.js.
    expect(screen.getByRole('heading', { level: 1, name: 'Input Area' })).toBeInTheDocument();

    for (const heading of [
      'Installation',
      'Usage',
      'With Built-in Field (Recommended)',
      'Bare InputArea (Custom Layouts)',
      'Examples',
      'With Label',
      'Custom Row Count',
      'Error State (String)',
      'Error State (Object)',
      'Sizes',
      'Disabled',
      'Auto Resize',
      'Bare InputArea',
      'Optional Field',
      'Label with Tooltip',
      'React Node Label',
      'API Reference',
      'Accessibility',
      'Label Requirement',
      'Error Association',
    ]) {
      expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument();
    }
  });

  it('renders a live textarea for every example section', () => {
    const { container } = render(InputAreaDoc);
    const areas = container.querySelectorAll('textarea');

    // Hero + With Label + Rows + Error String + Error Object + 4 Sizes
    // + Disabled + Auto Resize + Bare + Optional + Tooltip + Rich label
    expect(areas.length).toBe(15);
  });

  it('renders example states instead of code-only snippets', () => {
    render(InputAreaDoc);

    expect(screen.getAllByText('A summary is required').length).toBeGreaterThan(0);
    expect(screen.getAllByRole('alert').length).toBeGreaterThan(0);
    for (const name of ['Project description', 'Extra small', 'Token', 'Details']) {
      expect(screen.getAllByLabelText(new RegExp(name)).length).toBeGreaterThan(0);
    }
  });

  it('renders the API reference table with Svelte-native props', async () => {
    const { container } = render(InputAreaDoc);
    await waitFor(() => expect(container.querySelector('table')).not.toBeNull());
    const table = container.querySelector('table');

    expect(table).not.toBeNull();
    const text = table.textContent;
    expect(text).toContain('autoResize');
    expect(text).toContain('minRows');
    expect(text).toContain('class');
    expect(text).not.toContain('ReactNode');
    expect(text).not.toContain('className');
  });
});
