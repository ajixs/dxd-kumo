import { readFileSync } from 'node:fs';
import { fireEvent, render, screen } from '@testing-library/svelte';
import { cleanup } from '@testing-library/svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Field from '../src/lib/custom/Field.svelte';
import { fieldVariants } from '../src/lib/custom/field-variants.js';
import FieldInputHost from './fixtures/FieldInputHost.svelte';

import FieldFixture from './fixtures/FieldFixture.svelte';
import { COMPONENT_REGISTRY } from '../src/lib/docs/component-registry.js';

afterEach(cleanup);

describe('Field Svelte parity', () => {
  it('keeps the Field wrapper for description-only content', () => {
    const { container } = render(FieldFixture, { description: 'Helpful context' });

    expect(container.firstElementChild).toHaveAttribute('data-kumo-component', 'Field');
    expect(screen.getByText('Helpful context')).toBeInTheDocument();
  });

  it('associates the label with the actual field control id', () => {
    render(FieldFixture, { label: 'Email', fieldId: 'account-email' });

    const control = screen.getByLabelText('Email');
    expect(control).toHaveAttribute('id', 'account-email');
    expect(screen.getByText('Email')).toHaveAttribute('for', 'account-email');
  });

  it('publishes field, description, and error ids through context', () => {
    render(FieldFixture, {
      fieldId: 'username',
      description: 'Choose a public name',
    });

    const probe = screen.getByTestId('field-context');
    expect(probe).toHaveAttribute('data-field-id', 'username');
    expect(probe).toHaveAttribute('data-description-id', 'username-description');
    expect(probe).toHaveAttribute('data-error-id', 'username-error');
    expect(probe).toHaveAttribute('data-describedby', 'username-description');
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-describedby', 'username-description');
  });

  it('suppresses match=false errors without falling back to the description', () => {
    render(FieldFixture, {
      description: 'Password requirements',
      error: { message: 'Password is invalid', match: false },
    });

    expect(screen.queryByText('Password is invalid')).not.toBeInTheDocument();
    expect(screen.queryByText('Password requirements')).not.toBeInTheDocument();
  });

  it('matches structured errors against browser validity state', async () => {
    render(FieldFixture, {
      error: { message: 'This value is required', match: 'valueMissing' },
      inputRequired: true,
    });

    const control = screen.getByRole('textbox');
    await fireEvent.input(control);
    expect(screen.getByRole('alert')).toHaveTextContent('This value is required');
  });

  it('uses Svelte-native registry types and prop names', () => {
    const props = COMPONENT_REGISTRY.Field.props;
    const names = props.map((prop) => prop.name);
    const types = props.map((prop) => prop.type).join(' ');

    expect(names).toContain('class');
    expect(names).not.toContain('className');
    expect(types).toContain('Snippet');
    expect(types).not.toContain('ReactNode');
  });

  it('exports the granular Field helpers and constants', async () => {
    const field = await import('@dxd/kumo/components/field');

    expect(field.Field).toBeDefined();
    expect(field.normalizeFieldError).toBeTypeOf('function');
    expect(field.fieldVariants).toBeTypeOf('function');
    expect(field.KUMO_FIELD_VARIANTS).toBeDefined();
    expect(field.KUMO_FIELD_DEFAULT_VARIANTS).toBeDefined();
    expect(field.uniqueId).toBeTypeOf('function');
  });

  it('documents layout, structured errors, and accessibility behavior', () => {
    const source = readFileSync(`${process.cwd()}/src/lib/docs/FieldDoc.svelte`, 'utf8');

    for (const text of ['controlFirst', 'hideLabel', 'Structured errors', 'Accessibility']) {
      expect(source).toContain(text);
    }
    expect(source).toContain("match: 'valueMissing'");
    expect(source).toContain('aria-describedby');
  });
});


describe('Field controlFirst layout and Field label context', () => {
  it('keeps the controlFirst label sized to its content and packs the row', () => {
    const classes = fieldVariants({ controlFirst: true });
    expect(classes).toContain('[&>label]:flex-1');
    expect(classes).toContain('[&>label]:max-w-fit');
    expect(classes).toContain('has-[[role=switch]]:justify-end');
    expect(classes).toContain('has-[input[type=checkbox]]:justify-end');
  });

  it('lets the error and description span the controlFirst flex row', () => {
    const withError = render(Field, {
      label: 'X',
      controlFirst: true,
      error: { message: 'boom', match: true },
    });
    const err = withError.container.querySelector('[role="alert"]');
    expect(err).toBeTruthy();
    expect(err.className).toContain('col-span-full');
    expect(err.className).toContain('basis-full');
    expect(err.className).toContain('w-0');
    expect(err.className).toContain('min-w-full');
    cleanup();

    const withDescription = render(Field, {
      label: 'X',
      controlFirst: true,
      description: 'desc',
    });
    const p = screen.getByText('desc');
    expect(p.className).toContain('col-span-full');
    expect(p.className).toContain('basis-full');
    expect(p.className).toContain('w-0');
    expect(p.className).toContain('min-w-full');
  });

  it('Input inside a labelled Field does not warn about a missing accessible name', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(FieldInputHost);
    const hits = warn.mock.calls
      .map((args) => args.join(' '))
      .filter((text) => text.includes('must have an accessible name'));
    warn.mockRestore();
    expect(hits).toEqual([]);
    expect(screen.getByRole('textbox', { name: 'Email' })).toBeInTheDocument();
  });
});
