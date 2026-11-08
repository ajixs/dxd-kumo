import { describe, it, expect } from 'vitest';
import { render, fireEvent } from '@testing-library/svelte';
import Autocomplete from '../src/lib/custom/Autocomplete.svelte';
import EmptyHost from './AutocompleteEmptyHost.svelte';

const fruits = ['Apple', 'Apricot', 'Avocado', 'Banana', 'Blackberry'];

// Autocomplete sits on top of the bits-ui Combobox Root — parts (InputGroup/
// Content/Item) require the bits-ui context, so they are always rendered
// INSIDE the Autocomplete root.
//
// Interaction notes (bits-ui):
// - An item is selected via pointerdown → pointerup (not click).
// - The popup is portaled to <body> → query options from document.

function setInputValue(input, v) {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  setter.call(input, v);
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

async function openPopup(container, input) {
  await fireEvent.click(input);
  let opts = document.querySelectorAll('[role="option"]');
  if (opts.length === 0) await fireEvent.focus(input);
  opts = document.querySelectorAll('[role="option"]');
  return opts;
}

function clickItem(el) {
  el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, clientX: 5, clientY: 5 }));
  el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, cancelable: true, clientX: 5, clientY: 5 }));
}

describe('Autocomplete render', () => {
  it('renders input with role=combobox', () => {
    const { container, unmount } = render(Autocomplete, {
      props: { items: fruits, placeholder: 'fruit...' },
    });
    const input = container.querySelector('input');
    expect(input).toBeTruthy();
    expect(input.getAttribute('role')).toBe('combobox');
    unmount();
  });

  it('renders with label via Field wrapper', () => {
    const { container, unmount } = render(Autocomplete, {
      props: { items: fruits, label: 'Fruit', placeholder: 'p' },
    });
    expect(container.textContent).toContain('Fruit');
    const input = container.querySelector('input');
    expect(input).toBeTruthy();
    unmount();
  });

  it('applies size class to the input', async () => {
    const sizes = { xs: 'h-5', sm: 'h-6.5', base: 'h-9', lg: 'h-10' };
    for (const [size, cls] of Object.entries(sizes)) {
      const { container, unmount } = render(Autocomplete, {
        props: { items: fruits, size, placeholder: 'p' },
      });
      const input = container.querySelector('input');
      expect(input.classList.contains(cls), `${size} should have ${cls}`).toBe(true);
      unmount();
    }
  });

  it('renders disabled input when disabled', () => {
    const { container, unmount } = render(Autocomplete, {
      props: { items: fruits, disabled: true, placeholder: 'p' },
    });
    const input = container.querySelector('input');
    expect(input.disabled).toBe(true);
    unmount();
  });
});

describe('Autocomplete interaction', () => {
  it('clicking an item selects that item (not the one below)', async () => {
    const { container, unmount } = render(Autocomplete, {
      props: { items: fruits, placeholder: 'fruit...' },
    });
    const input = container.querySelector('input');

    let options = await openPopup(container, input);
    expect(options.length).toBe(fruits.length);

    clickItem(options[0]);
    await new Promise((r) => setTimeout(r, 10));
    expect(input.value).toBe('Apple');

    // Clear, reopen, click the 3rd item → 'Avocado'.
    setInputValue(input, '');
    await new Promise((r) => setTimeout(r, 10));
    options = await openPopup(container, input);
    expect(options.length).toBe(fruits.length);
    clickItem(options[2]);
    await new Promise((r) => setTimeout(r, 10));
    expect(input.value).toBe('Avocado');

    unmount();
  });

  it('ArrowDown then Enter selects the first item', async () => {
    const { container, unmount } = render(Autocomplete, {
      props: { items: fruits, placeholder: 'fruit...' },
    });
    const input = container.querySelector('input');
    await fireEvent.focus(input);
    await fireEvent.keyDown(input, { key: 'ArrowDown' });
    await new Promise((r) => setTimeout(r, 20));
    await fireEvent.keyDown(input, { key: 'Enter' });
    await new Promise((r) => setTimeout(r, 20));
    expect(input.value).toBe('Apple');

    unmount();
  });

  it('two ArrowDowns then Enter selects the second item', async () => {
    const { container, unmount } = render(Autocomplete, {
      props: { items: fruits, placeholder: 'fruit...' },
    });
    const input = container.querySelector('input');
    await fireEvent.focus(input);
    await fireEvent.keyDown(input, { key: 'ArrowDown' });
    await fireEvent.keyDown(input, { key: 'ArrowDown' });
    await new Promise((r) => setTimeout(r, 20));
    await fireEvent.keyDown(input, { key: 'Enter' });
    await new Promise((r) => setTimeout(r, 20));
    expect(input.value).toBe('Apricot');

    unmount();
  });

  it('Escape closes the popup without changing the value', async () => {
    const { container, unmount } = render(Autocomplete, {
      props: { items: fruits, placeholder: 'fruit...' },
    });
    const input = container.querySelector('input');
    const options = await openPopup(container, input);
    expect(options.length).toBeGreaterThan(0);
    await fireEvent.keyDown(input, { key: 'Escape' });
    await new Promise((r) => setTimeout(r, 50));
    const closed = document.querySelectorAll('[role="option"]');
    expect(closed.length).toBe(0);
    expect(input.value).toBe('');

    unmount();
  });

  it('typing filters the suggestion list', async () => {
    const { container, unmount } = render(Autocomplete, {
      props: { items: fruits, placeholder: 'fruit...' },
    });
    const input = container.querySelector('input');
    await openPopup(container, input);

    setInputValue(input, 'ba');
    await new Promise((r) => setTimeout(r, 20));
    let options = document.querySelectorAll('[role="option"]');
    expect(options.length).toBe(1);
    expect(options[0].textContent.trim()).toBe('Banana');

    setInputValue(input, 'zzz');
    await new Promise((r) => setTimeout(r, 20));
    options = document.querySelectorAll('[role="option"]');
    expect(options.length).toBe(0);

    unmount();
  });

  it('handles object items ({value,label}) without crashing (With Field)', async () => {
    const languages = [
      { value: 'en', label: 'English' },
      { value: 'de', label: 'Deutsch' },
      { value: 'fr', label: 'Français' },
    ];
    const { container, unmount } = render(Autocomplete, {
      props: { items: languages, label: 'Language', placeholder: 'p' },
    });
    const input = container.querySelector('input');
    const options = await openPopup(container, input);
    expect(options.length).toBe(languages.length);
    // isSelected is used by Item — must not throw for object items.
    clickItem(options[1]);
    await new Promise((r) => setTimeout(r, 10));
    expect(input.value).toBe('Deutsch');

    unmount();
  });

  it('keeps typed text when popup closes (free-form)', async () => {
    const { container, unmount } = render(Autocomplete, {
      props: { items: fruits, placeholder: 'fruit...' },
    });
    const input = container.querySelector('input');
    await openPopup(container, input);

    setInputValue(input, 'blueberry smoothie');
    await new Promise((r) => setTimeout(r, 20));
    await fireEvent.keyDown(input, { key: 'Escape' });
    await new Promise((r) => setTimeout(r, 50));
    // Free-form: the typed text is NOT reset when the popup closes.
    expect(input.value).toBe('blueberry smoothie');

    unmount();
  });

  it('shows Empty message when no items match the filter', async () => {
    const { container, unmount } = render(EmptyHost, {
      props: { items: fruits, placeholder: 'fruit...' },
    });
    const input = container.querySelector('input');
    // Type a query with no match → Empty message appears, popup stays open.
    await openPopup(container, input);
    setInputValue(input, 'zzz-no-match');
    await new Promise((r) => setTimeout(r, 20));

    const popup = document.querySelector('[data-kumo-part="popup"]');
    expect(popup).not.toBeNull();
    expect(popup.classList.contains('hidden')).toBe(false);
    const empty = document.querySelector('[data-kumo-part="empty"]');
    expect(empty).not.toBeNull();
    expect(empty.textContent).toBe('No fruits found.');
    expect(document.querySelectorAll('[role="option"]').length).toBe(0);

    unmount();
  });

  it('hides Empty message when items match the filter', async () => {
    const { container, unmount } = render(EmptyHost, {
      props: { items: fruits, placeholder: 'fruit...' },
    });
    const input = container.querySelector('input');
    await openPopup(container, input);
    setInputValue(input, 'Apple');
    await new Promise((r) => setTimeout(r, 20));

    expect(document.querySelector('[data-kumo-part="empty"]')).toBeNull();
    expect(document.querySelectorAll('[role="option"]').length).toBe(1);

    unmount();
  });
});
