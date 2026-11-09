import { describe, expect, it } from 'vitest';

const granular = [
  ['badge', 'Badge'],
  ['banner', 'Banner'],
  ['pagination', 'Pagination'],
  ['breadcrumbs', 'Breadcrumbs'],
  ['toast', 'Toasty'],
  ['layer-dialog', 'LayerDialog'],
  ['toolbar', 'Toolbar'],
  ['button', 'Button'],
  ['checkbox', 'Checkbox'],
  ['cloudflare-logo', 'CloudflareLogo'],
  ['combobox', 'Combobox'],
  ['code', 'Code'],
  ['collapsible', 'Collapsible'],
  ['dropdown', 'DropdownMenu'],
  ['field', 'Field'],
  ['grid', 'Grid'],
  ['icon', 'Icon'],
  ['input', 'Input'],
  ['input-group', 'InputGroup'],
  ['label', 'Label'],
  ['link', 'Link'],
  ['loader', 'Loader'],
  ['meter', 'Meter'],
  ['radio', 'Radio'],
  ['select', 'Select'],
  ['sensitive-input', 'SensitiveInput'],
  ['slider', 'Slider'],
  ['surface', 'Surface'],
  ['tag-input', 'TagInput'],
  ['tabs', 'Tabs'],
  ['table-of-contents', 'TableOfContents'],
  ['text', 'Text'],
  ['tooltip', 'Tooltip'],
];

describe('documented package exports', () => {
  it('resolves the root barrel', async () => {
    const root = await import('@dxd/kumo');
    expect(root.Grid).toBeDefined();
    expect(root.GridItem).toBeDefined();
  });

  it.each(granular)('resolves @dxd/kumo/components/%s', async (slug, name) => {
    const module = await import(`@dxd/kumo/components/${slug}`);
    expect(module[name]).toBeDefined();
  });

  it('resolves the highlighted code granular export', async () => {
    const module = await import('@dxd/kumo/components/code');
    expect(module.Code).toBeDefined();
    expect(module.Code.Block).toBeDefined();
    expect(module.CodeHighlighted).toBeDefined();
  });
  it('exports the complete input granular surface', async () => {
    const input = await import('@dxd/kumo/components/input');
    expect(input.Input).toBeDefined();
    expect(input.InputArea).toBeDefined();
    expect(input.Textarea).toBe(input.InputArea);
    expect(input.inputVariants).toBeTypeOf('function');
    expect(input.KUMO_INPUT_VARIANTS).toBeDefined();
    expect(input.KUMO_INPUT_DEFAULT_VARIANTS).toBeDefined();
  });

  it('exports the complete select granular surface', async () => {
    const select = await import('@dxd/kumo/components/select');
    expect(select.Select).toBeDefined();
    expect(select.Select.Option).toBeDefined();
    expect(select.Select.Group).toBeDefined();
    expect(select.Select.GroupLabel).toBeDefined();
    expect(select.Select.Separator).toBeDefined();
    expect(select.selectVariants).toBeTypeOf('function');
    expect(select.KUMO_SELECT_VARIANTS).toBeDefined();
    expect(select.KUMO_SELECT_DEFAULT_VARIANTS).toBeDefined();
    expect(select.KUMO_SELECT_TRIGGER_ICONS).toBeDefined();
  });

  it('exports the complete combobox granular surface', async () => {
    const combobox = await import('@dxd/kumo/components/combobox');
    expect(combobox.Combobox).toBeDefined();
    expect(combobox.Combobox.TriggerInput).toBeDefined();
    expect(combobox.Combobox.TriggerValue).toBeDefined();
    expect(combobox.Combobox.TriggerMultipleWithInput).toBeDefined();
    expect(combobox.Combobox.Content).toBeDefined();
    expect(combobox.Combobox.Item).toBeDefined();
    expect(combobox.Combobox.Empty).toBeDefined();
    expect(combobox.Combobox.Chip).toBeDefined();
    expect(combobox.Combobox.List).toBeDefined();
    expect(combobox.Combobox.Group).toBeDefined();
    expect(combobox.Combobox.GroupLabel).toBeDefined();
    expect(combobox.KUMO_COMBOBOX_VARIANTS).toBeDefined();
    expect(combobox.KUMO_COMBOBOX_DEFAULT_VARIANTS).toBeDefined();
    expect(combobox.KUMO_COMBOBOX_CHIP).toBeDefined();
  });

  it('exports the complete tag input granular surface', async () => {
    const tagInput = await import('@dxd/kumo/components/tag-input');
    expect(tagInput.TagInput).toBeDefined();
    expect(tagInput.KUMO_TAG_INPUT_VARIANTS).toBeDefined();
    expect(tagInput.KUMO_TAG_INPUT_DEFAULT_VARIANTS).toBeDefined();
    expect(tagInput.KUMO_TAG_INPUT_STYLING).toBeDefined();
  });
});
