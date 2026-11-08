import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/svelte';
import Autocomplete from '../src/lib/custom/Autocomplete.svelte';
import AutocompleteInputGroup from '../src/lib/custom/AutocompleteInputGroup.svelte';
import AutocompleteContent from '../src/lib/custom/AutocompleteContent.svelte';
import AutocompleteItem from '../src/lib/custom/AutocompleteItem.svelte';

// Test 1: Basic render
describe('Autocomplete basic render', () => {
  it('renders the component', () => {
    const { unmount } = render(Autocomplete, {
      props: {
        items: ['Apple', 'Banana', 'Cherry'],
      },
    });
    unmount();
  });
});

// Test 2: InputGroup renders
describe('Autocomplete InputGroup', () => {
  it('renders InputGroup component', () => {
    const { unmount } = render(AutocompleteInputGroup, {
      props: {
        size: 'base',
        placeholder: 'Search...',
      },
    });
    unmount();
  });
});

// Test 3: Content renders
describe('Autocomplete Content', () => {
  it('renders Content component', () => {
    const { unmount } = render(AutocompleteContent, {
      props: {
        className: 'test-class',
      },
    });
    unmount();
  });
});

// Test 4: Item renders
describe('Autocomplete Item', () => {
  it('renders Item component', () => {
    const { unmount } = render(AutocompleteItem, {
      props: {
        value: 'Apple',
        className: '',
      },
    });
    unmount();
  });
});

// Test 5: Compound component structure
describe('Autocomplete compound structure', () => {
  it('component has correct structure', () => {
    // Check that the main component exists and is a function/class
    expect(Autocomplete).toBeDefined();
    expect(typeof Autocomplete).toBe('function');
  });
});