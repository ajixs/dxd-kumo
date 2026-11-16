import { readFileSync } from 'node:fs';
import { render, screen } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import Meter from '../src/lib/custom/Meter.svelte';
import { COMPONENT_REGISTRY } from '../src/lib/docs/component-registry.js';

describe('Meter parity', () => {
  it('uses the web gradient indicator with the default brand color', () => {
    const { container } = render(Meter, { label: 'Storage used', value: 65 });
    const indicator = container.querySelector('[style*="width"]');

    expect(indicator).toHaveClass('bg-linear-to-r');
    expect(indicator).toHaveClass('from-kumo-brand', 'via-kumo-brand', 'to-kumo-brand');
  });

  it('allows indicatorClassName to override the gradient stops', () => {
    const { container } = render(Meter, {
      label: 'Upload progress',
      value: 80,
      indicatorClassName: 'from-kumo-success via-kumo-success to-kumo-success',
    });
    const indicator = container.querySelector('[style*="width"]');

    expect(indicator).toHaveClass('from-kumo-success', 'via-kumo-success', 'to-kumo-success');
    expect(indicator).not.toHaveClass('from-kumo-brand');
  });

  it('renders customValue instead of the percentage', () => {
    const { container } = render(Meter, {
      label: 'API requests',
      value: 75,
      customValue: '750 / 1,000',
    });

    expect(container).toHaveTextContent('750 / 1,000');
    expect(container).not.toHaveTextContent('75%');
  });

  it('documents the class-related props (class/trackClassName/indicatorClassName)', () => {
    const names = COMPONENT_REGISTRY.Meter.props.map((prop) => prop.name);

    // Svelte attribute name: `class`. `className` is accepted for compatibility
    // but must not be what the registry teaches.
    expect(names).toContain('class');
    expect(names).not.toContain('className');
    expect(names).toContain('trackClassName');
    expect(names).toContain('indicatorClassName');
    expect(names).not.toContain('variant');
    expect(names).not.toContain('icon');
    expect(names).not.toContain('trackClass');
    expect(names).not.toContain('indicatorClass');
  });

  it('ports every upstream section from the documentation', () => {
    const source = readFileSync(`${process.cwd()}/src/lib/docs/MeterDoc.svelte`, 'utf8');
    for (const heading of [
      'Installation',
      'Usage',
      'Basic Meter',
      'Custom Value Display',
      'Hidden Value',
      'Full Meter',
      'Low Value',
      'API Reference',
    ]) {
      expect(source).toContain(`>${heading}<`);
    }
    // No port-only sections
    expect(source).not.toContain('>Variants<');
    expect(source).not.toContain('>Iconed Meter<');
  });
});
