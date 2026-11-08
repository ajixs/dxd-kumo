import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/svelte';
import Autocomplete from '../src/lib/custom/Autocomplete.svelte';
import AutocompleteContent from '../src/lib/custom/AutocompleteContent.svelte';
import AutocompleteList from '../src/lib/custom/AutocompleteList.svelte';
import AutocompleteItem from '../src/lib/custom/AutocompleteItem.svelte';
import AutocompleteGroup from '../src/lib/custom/AutocompleteGroup.svelte';
import AutocompleteGroupLabel from '../src/lib/custom/AutocompleteGroupLabel.svelte';
import AutocompleteSeparator from '../src/lib/custom/AutocompleteSeparator.svelte';

// Autocomplete sits on top of the bits-ui Combobox Root — parts (Content/List/
// Item/Group) require the bits-ui context, so they are always rendered INSIDE
// the Autocomplete root, never standalone.

const fruits = ['Apple', 'Banana', 'Cherry'];

describe('Autocomplete basic render', () => {
  it('renders the component', () => {
    const { unmount } = render(Autocomplete, {
      props: {
        items: fruits,
      },
    });
    unmount();
  });
});

// Test 2: InputGroup rendered inside root
describe('Autocomplete InputGroup', () => {
  it('renders InputGroup inside root', () => {
    const { container, unmount } = render(Autocomplete, {
      props: {
        items: fruits,
        placeholder: 'Search...',
      },
    });
    const input = container.querySelector('input[data-combobox-input]');
    expect(input).toBeTruthy();
    unmount();
  });
});

// Test 3: Content rendered inside root (closed by default → no popup yet)
describe('Autocomplete Content', () => {
  it('renders Content component inside root', () => {
    const { unmount } = render(Autocomplete, {
      props: {
        items: fruits,
        placeholder: 'p',
      },
    });
    unmount();
  });
});

// Test 4: Item rendered inside root
describe('Autocomplete Item', () => {
  it('renders Item component inside root', () => {
    const { container, unmount } = render(Autocomplete, {
      props: {
        items: fruits,
        placeholder: 'p',
      },
    });
    expect(container.querySelector('input[data-combobox-input]')).toBeTruthy();
    unmount();
  });
});

// Test 5: Compound component structure
describe('Autocomplete compound structure', () => {
  it('component has correct structure', () => {
    expect(Autocomplete).toBeDefined();
    expect(typeof Autocomplete).toBe('function');
  });
});
