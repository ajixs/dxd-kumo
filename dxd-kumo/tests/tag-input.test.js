import { describe, expect, it, vi, afterEach } from 'vitest';
import { render, cleanup, fireEvent } from '@testing-library/svelte';
import { tick } from 'svelte';
import TagInput from '../src/lib/custom/TagInput.svelte';

const textInput = (container) => container.querySelector('input:not([type="hidden"])');

describe('TagInput', () => {
  afterEach(() => cleanup());

  it('creates comma-separated tags', async () => {
    const onValueChange = vi.fn();
    const { container } = render(TagInput, {
      props: { 'aria-label': 'Tags', onValueChange },
    });
    const input = textInput(container);
    await fireEvent.input(input, { target: { value: 'one, two' } });
    await fireEvent.keyDown(input, { key: 'Enter' });
    expect(onValueChange).toHaveBeenLastCalledWith(['one', 'two']);
  });

  it.each([
    ['Enter', 'Enter'],
    ['comma', ','],
    ['Tab', 'Tab'],
  ])('commits a tag on a plain %s', async (_, key) => {
    const onValueChange = vi.fn();
    const { container } = render(TagInput, {
      props: { 'aria-label': 'Tags', onValueChange },
    });
    const input = textInput(container);
    await fireEvent.input(input, { target: { value: 'one' } });
    await fireEvent.keyDown(input, { key });
    expect(onValueChange).toHaveBeenLastCalledWith(['one']);
    await tick();
    expect(input.value).toBe('');
  });

  it('controlled mode reports new tags without mutating the parent-owned value', async () => {
    const onValueChange = vi.fn();
    const { container } = render(TagInput, {
      props: {
        'aria-label': 'Tags',
        value: ['one'],
        onValueChange,
      },
    });
    const input = textInput(container);
    await fireEvent.input(input, { target: { value: 'two' } });
    await fireEvent.keyDown(input, { key: 'Enter' });
    expect(onValueChange).toHaveBeenLastCalledWith(['one', 'two']);
    expect(container.textContent).toContain('one');
    expect(container.textContent).not.toContain('two');
  });

  it('ignores duplicate values', async () => {
    const onValueChange = vi.fn();
    const { container } = render(TagInput, {
      props: { 'aria-label': 'Tags', defaultValue: ['one'], onValueChange },
    });
    const input = textInput(container);
    await fireEvent.input(input, { target: { value: 'one' } });
    await fireEvent.keyDown(input, { key: 'Enter' });
    expect(onValueChange).toHaveBeenLastCalledWith(['one']);
    expect(container.querySelectorAll('.truncate')).toHaveLength(1);
  });

  it('ignores commit keys while an IME is composing', async () => {
    const onValueChange = vi.fn();
    const { container } = render(TagInput, {
      props: { 'aria-label': 'Tags', onValueChange },
    });
    const input = textInput(container);
    await fireEvent.input(input, { target: { value: 'にほんご' } });

    for (const key of ['Enter', ',', 'Tab']) {
      await fireEvent.keyDown(input, { key, isComposing: true });
      expect(onValueChange).not.toHaveBeenCalled();
    }
    expect(input.value).toBe('にほんご');

    await fireEvent.keyDown(input, { key: 'Enter' });
    expect(onValueChange).toHaveBeenLastCalledWith(['にほんご']);
  });

  it('rejects invalid pasted values', async () => {
    const { container } = render(TagInput, {
      props: {
        'aria-label': 'Emails',
        validateValue: (value) => value.includes('@'),
      },
    });
    const input = textInput(container);
    await fireEvent.paste(input, {
      clipboardData: { getData: () => 'valid@example.com, invalid' },
    });
    await tick();
    expect(container.textContent).toContain('"invalid" is not valid.');
    expect(container.textContent).toContain('valid@example.com');
  });

  it('applies pasted tags to the current draft', async () => {
    const onValueChange = vi.fn();
    const { container } = render(TagInput, {
      props: { 'aria-label': 'Tags', onValueChange },
    });
    const input = textInput(container);
    await fireEvent.input(input, { target: { value: 'alice' } });
    input.setSelectionRange(5, 5);
    await fireEvent.paste(input, {
      clipboardData: { getData: () => ', bob' },
    });
    expect(onValueChange).toHaveBeenLastCalledWith(['alice', 'bob']);
    await tick();
    expect(input.value).toBe('');
  });

  it('replaces the selected part of the draft when pasting tags', async () => {
    const onValueChange = vi.fn();
    const { container } = render(TagInput, {
      props: { 'aria-label': 'Tags', onValueChange },
    });
    const input = textInput(container);
    await fireEvent.input(input, { target: { value: 'alXXce' } });
    input.setSelectionRange(2, 4);
    await fireEvent.paste(input, {
      clipboardData: { getData: () => 'i, bob, al' },
    });
    expect(onValueChange).toHaveBeenLastCalledWith(['ali', 'bob', 'alce']);
  });

  it('leaves a paste without separators to the browser', async () => {
    const onValueChange = vi.fn();
    const { container } = render(TagInput, {
      props: { 'aria-label': 'Tags', onValueChange },
    });
    const input = textInput(container);
    await fireEvent.input(input, { target: { value: 'ali' } });
    await fireEvent.paste(input, { clipboardData: { getData: () => 'ce' } });
    expect(onValueChange).not.toHaveBeenCalled();
    expect(input.value).toBe('ali');
  });

  it('removes the last tag on Backspace when the draft is empty', async () => {
    const onValueChange = vi.fn();
    const { container } = render(TagInput, {
      props: { 'aria-label': 'Tags', defaultValue: ['one', 'two'], onValueChange },
    });
    const input = textInput(container);
    await fireEvent.keyDown(input, { key: 'Backspace' });
    expect(onValueChange).toHaveBeenLastCalledWith(['one']);
  });

  it('prevents value changes when readOnly', async () => {
    const onValueChange = vi.fn();
    const { container } = render(TagInput, {
      props: {
        'aria-label': 'Tags',
        defaultValue: ['one'],
        readOnly: true,
        onValueChange,
      },
    });
    const input = textInput(container);
    expect(input.readOnly).toBe(true);

    await fireEvent.click(container.querySelector('button'));
    await fireEvent.keyDown(input, { key: 'Backspace' });
    await fireEvent.paste(input, { clipboardData: { getData: () => 'two, three' } });
    await fireEvent.input(input, { target: { value: 'four' } });
    await fireEvent.keyDown(input, { key: 'Enter' });
    await fireEvent.blur(input);

    expect(onValueChange).not.toHaveBeenCalled();
    expect(container.textContent).toContain('one');
    expect(container.querySelector('button').disabled).toBe(true);
  });

  it('submits accepted tags with the form', async () => {
    const { container } = render(TagInput, {
      props: { 'aria-label': 'Tags', name: 'tags', defaultValue: ['one', 'two'] },
    });
    const form = document.createElement('form');
    form.appendChild(container.firstElementChild);
    document.body.appendChild(form);
    const input = form.querySelector('input:not([type="hidden"])');
    await fireEvent.input(input, { target: { value: 'draft' } });
    expect(new FormData(form).getAll('tags')).toEqual(['one', 'two']);
  });

  it('omits tags from the form when disabled', () => {
    const { container } = render(TagInput, {
      props: {
        'aria-label': 'Tags',
        name: 'tags',
        defaultValue: ['one'],
        disabled: true,
      },
    });
    const form = document.createElement('form');
    form.appendChild(container.firstElementChild);
    document.body.appendChild(form);
    expect(new FormData(form).getAll('tags')).toEqual([]);
  });

  it('satisfies required once a tag exists', async () => {
    const { container, rerender } = render(TagInput, {
      props: { 'aria-label': 'Tags', name: 'tags', required: true, value: ['one'] },
    });
    expect(textInput(container).required).toBe(false);

    await rerender({ 'aria-label': 'Tags', name: 'tags', required: true, value: [] });
    expect(textInput(container).required).toBe(true);
  });

  it('disables tag removal when disabled', () => {
    const { container } = render(TagInput, {
      props: { 'aria-label': 'Tags', defaultValue: ['one'], disabled: true },
    });
    expect(container.querySelector('button').disabled).toBe(true);
  });

  it('associates its label with the input', () => {
    const { container } = render(TagInput, {
      props: { label: 'Tags' },
    });
    const input = textInput(container);
    expect(container.querySelector('label')?.htmlFor).toBe(input.id);
  });

  it('does not render an empty label when only feedback is shown', async () => {
    const { container, getByRole } = render(TagInput, {
      props: { 'aria-label': 'Tags', validateValue: () => false },
    });
    const input = textInput(container);
    await fireEvent.input(input, { target: { value: 'bad' } });
    await fireEvent.keyDown(input, { key: 'Enter' });
    await tick();
    expect(container.textContent).toContain('"bad" is not valid.');
    expect(container.querySelector('label')).toBeNull();
    expect(textInput(container)).toBeTruthy();
  });

  it('resets the native input border', () => {
    const { container } = render(TagInput, { props: { 'aria-label': 'Tags' } });
    expect(textInput(container).classList.contains('border-0')).toBe(true);
  });

  it('uses translated labels for generated feedback and controls', async () => {
    const { container } = render(TagInput, {
      props: {
        'aria-label': 'Etiquetas',
        defaultValue: ['uno'],
        labels: {
          invalidValue: (value) => `${value} no es valido.`,
          removeValue: (value) => `Eliminar ${value}`,
        },
        validateValue: () => false,
      },
    });
    const input = textInput(container);
    await fireEvent.input(input, { target: { value: 'dos' } });
    await fireEvent.keyDown(input, { key: 'Enter' });
    await tick();
    expect(container.textContent).toContain('dos no es valido.');
    expect(container.querySelector('button')?.getAttribute('aria-label')).toBe('Eliminar uno');
  });

  it('uses the maximum-values feedback when the limit is reached', async () => {
    const { container } = render(TagInput, {
      props: { 'aria-label': 'Groups', defaultValue: ['alpha'], maxValues: 2 },
    });
    const input = textInput(container);
    await fireEvent.input(input, { target: { value: 'beta, gamma' } });
    await fireEvent.keyDown(input, { key: 'Enter' });
    await tick();
    expect(container.textContent).toContain('Limit of 2 tags reached.');
    // nilai yang diterima tetap tersimpan; draft yang gagal tetap mengikuti perilaku upstream.
    expect(container.textContent).toContain('alpha');
    expect(container.textContent).toContain('beta');
    expect(input.value).toBe('beta, gamma');
  });

  it('exports the tag input variants', async () => {
    const mod = await import('../src/lib/custom/tag-input-variants.js');
    expect(mod.KUMO_TAG_INPUT_VARIANTS).toBeTruthy();
    expect(mod.KUMO_TAG_INPUT_STYLING.baseClasses).toContain('flex-wrap');
  });
});