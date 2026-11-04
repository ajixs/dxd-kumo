import { readFileSync } from 'node:fs';
import { render, screen } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import Meter from '../src/lib/custom/Meter.svelte';
import { COMPONENT_REGISTRY } from '../src/lib/docs/component-registry.js';

describe('Meter parity and local variants', () => {
  it('keeps an accessible name when label is omitted', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(Meter, { value: 25 });

    expect(screen.getByRole('meter', { name: 'Meter' })).toBeInTheDocument();
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('label'));
  });

  it('uses the web gradient indicator for the default primary variant', () => {
    const { container } = render(Meter, { label: 'Storage used', value: 65 });
    const indicator = container.querySelector('[style*="width"]');

    expect(indicator).toHaveClass('bg-linear-to-r');
    expect(indicator).toHaveClass('from-kumo-brand', 'via-kumo-brand', 'to-kumo-brand');
  });

  it.each([
    ['success', 'from-kumo-success'],
    ['warning', 'from-kumo-warning'],
    ['error', 'from-kumo-danger'],
    ['info', 'from-kumo-info'],
    ['neutral', 'from-kumo-badge-neutral'],
  ])('supports the local %s variant', (variant, expectedClass) => {
    const { container } = render(Meter, { label: variant, value: 50, variant });
    expect(container.querySelector('[style*="width"]')).toHaveClass(expectedClass);
  });

  it('renders an optional icon beside the label', () => {
    const icon = createRawSnippet(() => ({
      render: () => '<svg data-testid="meter-icon"></svg>',
    }));
    const { container } = render(Meter, {
      label: 'CPU usage',
      value: 72,
      icon,
    });

    expect(container.querySelector('[data-testid="meter-icon"]')).toBeInTheDocument();
    expect(container.querySelector('.meter-label-icon')).toBeInTheDocument();
  });

  it('allows indicatorClass to override variant gradient stops', () => {
    const { container } = render(Meter, {
      label: 'Upload progress',
      value: 80,
      indicatorClass: 'from-kumo-success via-kumo-success to-kumo-success',
    });
    const indicator = container.querySelector('[style*="width"]');

    expect(indicator).toHaveClass('from-kumo-success', 'via-kumo-success', 'to-kumo-success');
    expect(indicator).not.toHaveClass('from-kumo-brand');
  });

  it('documents Svelte-native class props instead of React className props', () => {
    const names = COMPONENT_REGISTRY.Meter.props.map((prop) => prop.name);

    expect(names).toContain('class');
    expect(names).toContain('trackClass');
    expect(names).toContain('indicatorClass');
    expect(names).not.toContain('className');
    expect(names).not.toContain('trackClassName');
    expect(names).not.toContain('indicatorClassName');
  });

  it('ports every section from the web documentation plus local variants', () => {
    const source = readFileSync(`${process.cwd()}/src/lib/docs/MeterDoc.svelte`, 'utf8');
    for (const heading of [
      'Installation',
      'Usage',
      'Basic Meter',
      'Variants',
      'Iconed Meter',
      'Custom Value Display',
      'Hidden Value',
      'Full Meter',
      'Low Value',
      'API Reference',
    ]) {
      expect(source).toContain(`>${heading}<`);
    }
    expect(source).toContain('icon={meterIcon}');
    expect(source).toContain('variant="success"');
    expect(source).toContain('variant="warning"');
    expect(source).toContain('variant="error"');
    expect(source).toContain('variant="info"');
    expect(source).toContain('variant="neutral"');
  });
});
