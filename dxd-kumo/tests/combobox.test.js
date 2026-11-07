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
