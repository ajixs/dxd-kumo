import { readFileSync } from 'node:fs';
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Input from '../src/lib/custom/Input.svelte';
import InputArea from '../src/lib/custom/InputArea.svelte';
import InputBindingFixture from './fixtures/InputBindingFixture.svelte';
import InputAreaBindingFixture from './fixtures/InputAreaBindingFixture.svelte';
import { COMPONENT_REGISTRY } from '../src/lib/docs/component-registry.js';
import { inputVariants } from '../src/lib/custom/input-variants.js';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('Input Svelte-native parity', () => {
  it('supports canonical bind:value and value callbacks', async () => {
    const onValueChange = vi.fn();
    render(InputBindingFixture);
    const control = screen.getByRole('textbox', { name: 'Bound input' });
    control.addEventListener('input', (event) => onValueChange(event.target.value));

    await fireEvent.input(control, { target: { value: 'updated' } });

    expect(screen.getByTestId('input-value')).toHaveTextContent('updated');
    expect(onValueChange).toHaveBeenCalledWith('updated');
  });

  it('keeps the forced-colors outline when using a parent focus indicator', () => {
    expect(inputVariants({ parentFocusIndicator: true })).toContain(
      'has-focus-visible:outline-hidden'
    );
    expect(inputVariants()).not.toContain('has-focus-visible:outline-hidden');
  });

  it('does not reference the error id when an object error does not match', async () => {
    const { container } = render(Input, {
      id: 'email',
      label: 'Email',
      error: { message: 'Email is required', match: false },
    });
    await Promise.resolve();

    const control = screen.getByLabelText('Email');
    expect(container.querySelector('#email-error')).toBeNull();
    expect(control.getAttribute('aria-describedby') ?? '').not.toContain('email-error');
  });

  it('aligns its own Field label and description ids', () => {
    render(Input, {
      id: 'email',
      label: 'Email',
      description: 'Use your work address',
    });

    const control = screen.getByLabelText('Email');
    expect(control).toHaveAttribute('id', 'email');
    expect(control).toHaveAttribute('aria-describedby', 'email-description');
    expect(screen.getByText('Use your work address')).toHaveAttribute('id', 'email-description');
  });

  it('renders a description-only Field without replacing the accessible name', () => {
    const { container } = render(Input, {
      id: 'search',
      'aria-label': 'Search',
      description: 'Search all resources',
    });

    expect(container.firstElementChild).toHaveAttribute('data-kumo-component', 'Field');
    expect(screen.getByRole('textbox', { name: 'Search' })).toHaveAttribute(
      'aria-describedby',
      'search-description',
    );
  });
});

describe('InputArea Svelte-native parity', () => {
  it('supports canonical bind:value', async () => {
    render(InputAreaBindingFixture);
    const control = screen.getByRole('textbox', { name: 'Bound textarea' });

    await fireEvent.input(control, { target: { value: 'updated notes' } });

    expect(screen.getByTestId('textarea-value')).toHaveTextContent('updated notes');
  });

  it('aligns its own Field label, description, and error ids', () => {
    const { rerender } = render(InputArea, {
      id: 'notes',
      label: 'Notes',
      description: 'Add useful context',
    });
    const control = screen.getByLabelText('Notes');
    expect(control).toHaveAttribute('aria-describedby', 'notes-description');
    expect(screen.getByText('Add useful context')).toHaveAttribute('id', 'notes-description');

    rerender({ id: 'notes', label: 'Notes', error: 'Notes are required' });
    expect(control).toHaveAttribute('aria-describedby', 'notes-error');
    expect(screen.getByRole('alert')).toHaveAttribute('id', 'notes-error');
  });

  it('treats unitless line-height as a font-size multiplier and clamps rows', () => {
    vi.spyOn(HTMLTextAreaElement.prototype, 'scrollHeight', 'get').mockReturnValue(500);
    render(InputArea, {
      'aria-label': 'Notes',
      autoResize: true,
      minRows: 2,
      maxRows: 4,
      style: 'line-height: 1.5; font-size: 16px',
    });

    const control = screen.getByRole('textbox');
    expect(control).toHaveAttribute('rows', '2');
    expect(control.style.height).toBe('96px');
    expect(control.style.overflowY).toBe('auto');
  });

  it('cleans up auto-resize styles when disabled and on destroy', async () => {
    vi.spyOn(HTMLTextAreaElement.prototype, 'scrollHeight', 'get').mockReturnValue(80);
    const { unmount } = render(InputAreaBindingFixture);
    const control = screen.getByRole('textbox', { name: 'Bound textarea' });
    expect(control.style.height).not.toBe('');

    await fireEvent.click(screen.getByRole('button', { name: 'Toggle resize' }));
    expect(control.style.height).toBe('');
    expect(control.style.overflowY).toBe('');

    await fireEvent.click(screen.getByRole('button', { name: 'Toggle resize' }));
    expect(control.style.height).not.toBe('');
    unmount();
    expect(control.style.height).toBe('');
    expect(control.style.overflowY).toBe('');
  });

  it('observes the textarea and disconnects its observer', () => {
    const observe = vi.fn();
    const disconnect = vi.fn();
    vi.stubGlobal('ResizeObserver', class {
      observe = observe;
      disconnect = disconnect;
    });

    const { unmount } = render(InputArea, { 'aria-label': 'Notes', autoResize: true });
    const control = screen.getByRole('textbox');
    expect(observe).toHaveBeenCalledWith(control);
    unmount();
    expect(disconnect).toHaveBeenCalled();
    vi.unstubAllGlobals();
  });
});

describe('Input package and documentation parity', () => {
  it('uses Svelte-native registry types and prop names', () => {
    for (const component of ['Input', 'InputArea']) {
      const props = COMPONENT_REGISTRY[component].props;
      const names = props.map((prop) => prop.name);
      const types = props.map((prop) => prop.type).join(' ');
      expect(names).toContain('class');
      expect(names).not.toContain('className');
      expect(types).toContain('Snippet');
      expect(types).not.toContain('ReactNode');
    }
  });

  it('exports Input, InputArea, Textarea, variants, and constants granularly', async () => {
    const input = await import('@dxd/kumo/components/input');
    expect(input.Input).toBeDefined();
    expect(input.InputArea).toBeDefined();
    expect(input.Textarea).toBe(input.InputArea);
    expect(input.inputVariants).toBeTypeOf('function');
    expect(input.KUMO_INPUT_VARIANTS).toBeDefined();
    expect(input.KUMO_INPUT_DEFAULT_VARIANTS).toBeDefined();
  });

  it('provides the routed authoritative InputArea documentation with Svelte examples', () => {
    const source = readFileSync(`${process.cwd()}/src/lib/docs/InputAreaDoc.svelte`, 'utf8');
    for (const heading of [
      'Installation',
      'Usage',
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
    ]) expect(source).toContain(`>${heading}<`);
    expect(source).toContain('bind:value');
    expect(
      readFileSync(`${process.cwd()}/src/lib/docs/demos/input-area/RichLabel.svelte`, 'utf8')
    ).toContain('{#snippet label()}');
    expect(source).not.toContain('ReactNode');
    expect(source).not.toContain('className');
  });

  it('only warns about deprecated variant in development', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    render(Input, { 'aria-label': 'Email', variant: 'error' });
    expect(warn).toHaveBeenCalledExactlyOnceWith(expect.stringContaining('[Kumo Input]'));
    warn.mockRestore();
  });
});
