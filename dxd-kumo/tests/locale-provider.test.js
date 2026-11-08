import { render, screen, cleanup } from '@testing-library/svelte';
import { afterEach, describe, expect, it } from 'vitest';
import LocaleLabelFixture from './fixtures/LocaleLabelFixture.svelte';

afterEach(cleanup);

describe('KumoLocaleProvider', () => {
  it('falls back to the built-in English copy without translations', () => {
    render(LocaleLabelFixture);

    expect(screen.getByText('(optional)')).toBeInTheDocument();
    const tooltipButton = screen.getByRole('button');
    expect(tooltipButton).toHaveAttribute('aria-label', 'More information');
  });

  it('applies custom label translations from the provider', () => {
    render(LocaleLabelFixture, {
      props: {
        translations: {
          label: { optional: '(opcional)', tooltip: 'Mais informações' },
        },
      },
    });

    expect(screen.getByText('(opcional)')).toBeInTheDocument();
    const tooltipButton = screen.getByRole('button');
    expect(tooltipButton).toHaveAttribute('aria-label', 'Mais informações');
  });

  it('merges partial translations with the English defaults', () => {
    render(LocaleLabelFixture, {
      props: {
        translations: { label: { optional: '(facoltativo)' } },
      },
    });

    expect(screen.getByText('(facoltativo)')).toBeInTheDocument();
    const tooltipButton = screen.getByRole('button');
    expect(tooltipButton).toHaveAttribute('aria-label', 'More information');
  });
});
