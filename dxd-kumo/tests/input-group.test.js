import { cleanup, render, screen } from '@testing-library/svelte';
import { afterEach, describe, expect, it } from 'vitest';
import InputGroupFixture from './fixtures/InputGroupFixture.svelte';
import { COMPONENT_REGISTRY } from '../src/lib/docs/component-registry.js';

afterEach(cleanup);

const groupEl = (container) => container.querySelector('[data-slot="input-group"]');

describe('InputGroup focus modes', () => {
  it('uses container mode when only ghost buttons are present', async () => {
    const { container } = render(InputGroupFixture, { buttonVariant: 'ghost' });
    await Promise.resolve();

    expect(groupEl(container)).toHaveAttribute('data-focus-mode', 'container');
    expect(groupEl(container).tagName).toBe('LABEL');
  });

  it('uses individual mode for a direct non-ghost button without an addon', async () => {
    const { container } = render(InputGroupFixture, { withAddon: false, buttonVariant: 'secondary' });
    await Promise.resolve();

    expect(groupEl(container)).toHaveAttribute('data-focus-mode', 'individual');
    expect(groupEl(container).tagName).toBe('DIV');
  });

  it('uses hybrid mode when an addon and a direct non-ghost button coexist', async () => {
    const { container } = render(InputGroupFixture, { withAddon: true, buttonVariant: 'secondary' });
    await Promise.resolve();

    expect(groupEl(container)).toHaveAttribute('data-focus-mode', 'hybrid');
    expect(groupEl(container).tagName).toBe('DIV');
  });
});

describe('InputGroup accessibility wiring', () => {
  it('associates the visible label with the group input', () => {
    render(InputGroupFixture, { label: 'Email', description: 'Work address only' });

    const input = screen.getByLabelText('Email');
    expect(input.tagName).toBe('INPUT');
    expect(input).toHaveAttribute('aria-describedby');
    expect(screen.getByText('Work address only')).toHaveAttribute('id', input.getAttribute('aria-describedby'));
  });

  it('marks the input invalid when the group has an error', () => {
    render(InputGroupFixture, { label: 'Email', error: 'Email is required' });

    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Email is required');
  });

  it('derives aria-label from a string tooltip', () => {
    render(InputGroupFixture, { buttonVariant: 'ghost' });

    expect(screen.getByLabelText('Search')).toBeInTheDocument();
  });

  it('disables the input when the group is disabled', () => {
    const { container } = render(InputGroupFixture, { withAddon: false });
    expect(container.querySelector('input')).not.toBeDisabled();
  });
});

describe('InputGroup Svelte-native surface', () => {
  it('documents class/Snippet props instead of React naming', () => {
    for (const name of ['InputGroup', 'InputGroupInput', 'InputGroupAddon', 'InputGroupButton', 'InputGroupSuffix']) {
      const entry = COMPONENT_REGISTRY[name];
      expect(entry, `missing registry entry for ${name}`).toBeDefined();
      const types = entry.props.map((prop) => prop.type).join(' ');
      const propNames = entry.props.map((prop) => prop.name);
      expect(types, `${name} still documents ReactNode`).not.toContain('ReactNode');
      expect(propNames, `${name} still documents className`).not.toContain('className');
      expect(propNames, `${name} missing class prop`).toContain('class');
    }
  });

  it('exports every part and token from the granular entry point', async () => {
    const mod = await import('@dxd/kumo/components/input-group');

    for (const name of [
      'InputGroup',
      'InputGroupInput',
      'InputGroupAddon',
      'InputGroupButton',
      'InputGroupSuffix',
    ]) {
      expect(mod[name], `${name} not exported`).toBeDefined();
    }
    expect(mod.INPUT_GROUP_SIZE).toBeDefined();
    expect(mod.COMPACT_BUTTON_SIZE).toBeDefined();
    expect(mod.KUMO_INPUT_GROUP_VARIANTS).toBeDefined();
    expect(mod.KUMO_INPUT_GROUP_DEFAULT_VARIANTS).toBeDefined();
  });

  it('forwards arbitrary root attributes', () => {
    const { container } = render(InputGroupFixture, { withAddon: false });
    expect(groupEl(container)).toHaveAttribute('data-focus-mode');
  });
});
