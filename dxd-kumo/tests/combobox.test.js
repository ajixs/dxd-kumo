import { describe, expect, it } from 'vitest';

// Combobox root is a compound namespace (not a .svelte file), so unit-test its
// sub-parts and metadata directly.

describe('Combobox variants — metadata', () => {
  it('exports KUMO_COMBOBOX_VARIANTS', async () => {
    const m = await import('../src/lib/custom/combobox-variants.js');
    expect(m.KUMO_COMBOBOX_VARIANTS).toBeDefined();
    expect(m.KUMO_COMBOBOX_VARIANTS.size).toBeDefined();
  });

  it('exports KUMO_COMBOBOX_DEFAULT_VARIANTS', async () => {
    const m = await import('../src/lib/custom/combobox-variants.js');
    expect(m.KUMO_COMBOBOX_DEFAULT_VARIANTS).toBeDefined();
    expect(typeof m.KUMO_COMBOBOX_DEFAULT_VARIANTS.size).toBe('string');
  });

  it('exports KUMO_COMBOBOX_SIZE_MIN_HEIGHT', async () => {
    const m = await import('../src/lib/custom/combobox-variants.js');
    expect(m.KUMO_COMBOBOX_SIZE_MIN_HEIGHT).toBeDefined();
    expect(m.KUMO_COMBOBOX_SIZE_MIN_HEIGHT.base).toBeTruthy();
  });

  it('exports KUMO_COMBOBOX_TRIGGER_VALUE_ICONS', async () => {
    const m = await import('../src/lib/custom/combobox-variants.js');
    expect(m.KUMO_COMBOBOX_TRIGGER_VALUE_ICONS).toBeDefined();
    expect(m.KUMO_COMBOBOX_TRIGGER_VALUE_ICONS.base).toBeDefined();
  });

  it('exports KUMO_COMBOBOX_TRIGGER_INPUT_ICONS', async () => {
    const m = await import('../src/lib/custom/combobox-variants.js');
    expect(m.KUMO_COMBOBOX_TRIGGER_INPUT_ICONS).toBeDefined();
  });

  it('exports KUMO_COMBOBOX_CHIP styles', async () => {
    const m = await import('../src/lib/custom/combobox-variants.js');
    expect(m.KUMO_COMBOBOX_CHIP).toBeDefined();
    expect(m.KUMO_COMBOBOX_CHIP.base).toBeTruthy();
    expect(m.KUMO_COMBOBOX_CHIP.remove).toBeTruthy();
  });

  it('comboboxVariants is a function', async () => {
    const m = await import('../src/lib/custom/combobox-variants.js');
    expect(typeof m.comboboxVariants).toBe('function');
  });

  it('size variants include sm, base, lg', async () => {
    const { KUMO_COMBOBOX_SIZE_MIN_HEIGHT } = await import('../src/lib/custom/combobox-variants.js');
    expect(KUMO_COMBOBOX_SIZE_MIN_HEIGHT.sm).toBeTruthy();
    expect(KUMO_COMBOBOX_SIZE_MIN_HEIGHT.base).toBeTruthy();
    expect(KUMO_COMBOBOX_SIZE_MIN_HEIGHT.lg).toBeTruthy();
  });
});

describe('Combobox compound namespace — exports', () => {
  it('compound Combobox includes TriggerInput', async () => {
    const { Combobox } = await import('../src/lib/custom/index.js');
    expect(Combobox.TriggerInput).toBeDefined();
  });

  it('compound Combobox includes Content', async () => {
    const { Combobox } = await import('../src/lib/custom/index.js');
    expect(Combobox.Content).toBeDefined();
  });

  it('compound Combobox includes Item', async () => {
    const { Combobox } = await import('../src/lib/custom/index.js');
    expect(Combobox.Item).toBeDefined();
  });

  it('compound Combobox includes Empty', async () => {
    const { Combobox } = await import('../src/lib/custom/index.js');
    expect(Combobox.Empty).toBeDefined();
  });

  it('compound Combobox includes Chip', async () => {
    const { Combobox } = await import('../src/lib/custom/index.js');
    expect(Combobox.Chip).toBeDefined();
  });

  it('compound Combobox includes List', async () => {
    const { Combobox } = await import('../src/lib/custom/index.js');
    expect(Combobox.List).toBeDefined();
  });

  it('compound Combobox includes Group and GroupLabel', async () => {
    const { Combobox } = await import('../src/lib/custom/index.js');
    expect(Combobox.Group).toBeDefined();
    expect(Combobox.GroupLabel).toBeDefined();
  });

  it('compound Combobox includes TriggerMultipleWithInput', async () => {
    const { Combobox } = await import('../src/lib/custom/index.js');
    expect(Combobox.TriggerMultipleWithInput).toBeDefined();
  });

  it('compound Combobox includes TriggerValue', async () => {
    const { Combobox } = await import('../src/lib/custom/index.js');
    expect(Combobox.TriggerValue).toBeDefined();
  });

  it('compound Combobox includes Input (search inside popup)', async () => {
    const { Combobox } = await import('../src/lib/custom/index.js');
    expect(Combobox.Input).toBeDefined();
  });

  it('compound Combobox includes Collection, Trigger, Value, Icon', async () => {
    const { Combobox } = await import('../src/lib/custom/index.js');
    expect(Combobox.Collection).toBeDefined();
    expect(Combobox.Trigger).toBeDefined();
    expect(Combobox.Value).toBeDefined();
    expect(Combobox.Icon).toBeDefined();
  });

  it('compound Combobox includes createItems and useFilter', async () => {
    const { Combobox } = await import('../src/lib/custom/index.js');
    expect(typeof Combobox.createItems).toBe('function');
    expect(typeof Combobox.useFilter).toBe('function');
  });
});

describe('Combobox granular exports — @dxd/kumo/components/combobox', () => {
  it('exports Combobox root', async () => {
    const m = await import('../src/lib/components/combobox.js');
    expect(m.Combobox).toBeDefined();
  });

  it('exports all parts', async () => {
    const m = await import('../src/lib/components/combobox.js');
    expect(m.ComboboxTriggerInput).toBeDefined();
    expect(m.ComboboxTriggerValue).toBeDefined();
    expect(m.ComboboxTriggerMultipleWithInput).toBeDefined();
    expect(m.ComboboxContent).toBeDefined();
    expect(m.ComboboxItem).toBeDefined();
    expect(m.ComboboxEmpty).toBeDefined();
    expect(m.ComboboxChip).toBeDefined();
    expect(m.ComboboxList).toBeDefined();
    expect(m.ComboboxGroup).toBeDefined();
    expect(m.ComboboxGroupLabel).toBeDefined();
    expect(m.ComboboxInput).toBeDefined();
    expect(m.ComboboxCollection).toBeDefined();
    expect(m.ComboboxTrigger).toBeDefined();
    expect(m.ComboboxValue).toBeDefined();
    expect(m.ComboboxIcon).toBeDefined();
  });

  it('exports variant metadata', async () => {
    const m = await import('../src/lib/components/combobox.js');
    expect(m.KUMO_COMBOBOX_VARIANTS).toBeDefined();
    expect(m.KUMO_COMBOBOX_DEFAULT_VARIANTS).toBeDefined();
    expect(m.KUMO_COMBOBOX_TRIGGER_VALUE_ICONS).toBeDefined();
    expect(m.KUMO_COMBOBOX_TRIGGER_INPUT_ICONS).toBeDefined();
    expect(m.KUMO_COMBOBOX_SIZE_MIN_HEIGHT).toBeDefined();
    expect(m.KUMO_COMBOBOX_CHIP).toBeDefined();
  });
});

describe('Combobox filter — parity upstream useFilter()', () => {
  it('contains matches case-insensitively', async () => {
    const { contains } = await import('../src/lib/custom/combobox-filter.js');
    expect(contains('Apple', 'ppl')).toBe(true);
    expect(contains('Apple', 'APPLE')).toBe(true);
    expect(contains('Apple', 'xyz')).toBe(false);
  });

  it('contains is accent-insensitive', async () => {
    const { contains } = await import('../src/lib/custom/combobox-filter.js');
    // Parity upstream: Intl.Collator-backed matching ignores diacritics.
    expect(contains('Čeština', 'cest')).toBe(true);
    expect(contains('Español', 'espanol')).toBe(true);
    expect(contains('Français', 'francais')).toBe(true);
    expect(contains('Türkçe', 'turkce')).toBe(true);
    expect(contains('日本語', '日本')).toBe(true);
  });

  it('contains treats an empty query as match-all', async () => {
    const { contains } = await import('../src/lib/custom/combobox-filter.js');
    expect(contains('Apple', '')).toBe(true);
    expect(contains('Apple', null)).toBe(true);
    expect(contains('Apple', undefined)).toBe(true);
  });

  it('startsWith and endsWith are also accent-insensitive', async () => {
    const { startsWith, endsWith } = await import('../src/lib/custom/combobox-filter.js');
    expect(startsWith('Čeština', 'cest')).toBe(true);
    expect(startsWith('Apple', 'ppl')).toBe(false);
    expect(endsWith('Français', 'cais')).toBe(true);
  });

  it('useFilter() exposes the three matchers', async () => {
    const { useFilter } = await import('../src/lib/custom/combobox-filter.js');
    const f = useFilter();
    expect(typeof f.contains).toBe('function');
    expect(typeof f.startsWith).toBe('function');
    expect(typeof f.endsWith).toBe('function');
  });
});

describe('Combobox createItems — parity upstream', () => {
  const fruits = [
    { id: 'apple', name: 'Apple' },
    { id: 'banana', name: 'Banana' },
  ];

  it('returns a collection with rawItems and accessors', async () => {
    const { createItems } = await import('../src/lib/custom/combobox-items.js');
    const collection = createItems(fruits, {
      getValue: (f) => f.id,
      getLabel: (f) => f.name,
    });
    expect(collection.rawItems).toBe(fruits);
    expect(collection.getValue(fruits[0])).toBe('apple');
    expect(collection.getLabel(fruits[0])).toBe('Apple');
    expect(collection.getItemValue).toBe(collection.getValue);
    expect(collection.getItemLabel).toBe(collection.getLabel);
  });

  it('throws when getValue or getLabel is missing', async () => {
    const { createItems } = await import('../src/lib/custom/combobox-items.js');
    expect(() => createItems(fruits, { getValue: (f) => f.id })).toThrow(TypeError);
    expect(() => createItems('nope', { getValue: () => 1, getLabel: () => 'x' })).toThrow(TypeError);
  });

  it('collection is exported from both barrels', async () => {
    const custom = await import('../src/lib/custom/index.js');
    const granular = await import('../src/lib/components/combobox.js');
    expect(typeof custom.Combobox.createItems).toBe('function');
    expect(typeof granular.createItems).toBe('function');
    expect(typeof granular.useFilter).toBe('function');
    expect(typeof granular.contains).toBe('function');
  });
});
