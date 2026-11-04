import { render, screen } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import ComponentExample from '../src/lib/docs/ComponentExample.svelte';

describe('ComponentExample controlled preview', () => {
  it('renders paired components with plain text', () => {
    render(ComponentExample, {
      code: '<Button variant="primary">Primary</Button>',
      controlled: true,
      editable: false,
    });

    expect(screen.getByRole('button', { name: 'Primary' })).toBeInTheDocument();
  });

  it('uses numeric expression values instead of boolean fallbacks', () => {
    const { container } = render(ComponentExample, {
      code: '<Loader size={20} />',
      controlled: true,
      editable: false,
    });

    expect(container.querySelector('svg')).toHaveAttribute('width', '20');
    expect(container.querySelector('svg')).toHaveAttribute('height', '20');
  });
});
