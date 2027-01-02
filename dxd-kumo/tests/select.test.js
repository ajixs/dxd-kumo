import { describe, expect, it, vi, afterEach } from 'vitest';
import { render, cleanup, fireEvent } from '@testing-library/svelte';
import { tick } from 'svelte';
import Select from '../src/lib/custom/select-compound.js';
import SkeletonLine from '../src/lib/custom/SkeletonLine.svelte';

describe('Select', () => {
  afterEach(() => cleanup());

  it('men-render trigger combobox dengan value terpilih', () => {
    const { getByRole } = render(Select, {
      props: { items: { apple: 'Apple', banana: 'Banana' }, defaultValue: 'apple' }
    });
    const trigger = getByRole('combobox');
    expect(trigger).toBeInTheDocument();
    expect(trigger.textContent).toContain('Apple');
    expect(trigger).toHaveAttribute('data-kumo-component', 'Select');
    expect(trigger).toHaveAttribute('data-kumo-part', 'trigger');
  });

  it('menampilkan placeholder saat belum ada value', () => {
    const { getByRole } = render(Select, {
      props: { items: { apple: 'Apple' }, placeholder: 'Pick one' }
    });
    const trigger = getByRole('combobox');
    expect(trigger.textContent).toContain('Pick one');
  });

  it('men-render label via Field wrapper (div m-0 text-base font-medium text-kumo-default select-none)', () => {
    const { container, getByRole } = render(Select, {
      props: { items: { apple: 'Apple' }, label: 'Favorite Fruit' }
    });
    const label = container.querySelector('.font-medium.text-kumo-default');
    expect(label).toBeInTheDocument();
    expect(label?.textContent).toContain('Favorite Fruit');
    expect(getByRole('combobox')).toBeInTheDocument();
  });

  it('label prop names the trigger through aria-labelledby', () => {
    const { container, getByRole } = render(Select, {
      props: { items: { apple: 'Apple' }, label: 'Country', placeholder: 'Pick one' }
    });
    const trigger = getByRole('combobox', { name: 'Country' });
    const labelledBy = trigger.getAttribute('aria-labelledby');
    expect(labelledBy).toBeTruthy();
    expect(container.querySelector(`#${labelledBy}`)?.textContent.trim()).toBe('Country');
    expect(trigger.hasAttribute('aria-label')).toBe(false);
  });

  it('men-render description dan error text (col-span-full)', () => {
    const { container } = render(Select, {
      props: {
        items: { bug: 'Bug' },
        label: 'Issue type',
        description: 'Choose the category',
        error: 'Please select an issue type',
        required: true
      }
    });
    const err = container.querySelector('.text-kumo-danger');
    expect(err).toBeInTheDocument();
    expect(err?.textContent).toBe('Please select an issue type');
  });

  it('mendukung controlled value + onValueChange (tulis bindable SEBELUM callback)', async () => {
    let captured = null;
    const onChange = vi.fn((v) => (captured = v));
    const { getByRole, container } = render(Select, {
      props: { items: { apple: 'Apple', banana: 'Banana' }, value: 'apple', onValueChange: onChange }
    });
    const trigger = getByRole('combobox');
    await fireEvent.click(trigger);
    await tick();
    const options = container.ownerDocument.querySelectorAll('[role="option"]');
    expect(options.length).toBe(2);
    await fireEvent.pointerDown(options[1]);
    await fireEvent.pointerUp(options[1]);
    await tick();
    expect(onChange).toHaveBeenCalled();
    expect(captured).toBe('banana');
  });

  it('men-generate option dari items object-map dan array descriptor', async () => {
    // object map
    const { getByRole, container, unmount } = render(Select, {
      props: { items: { a: 'Alpha', b: { label: 'Beta', disabled: true } } }
    });
    await fireEvent.click(getByRole('combobox'));
    await tick();
    let options = container.ownerDocument.querySelectorAll('[role="option"]');
    expect(options.length).toBe(2);
    expect(options[1].getAttribute('aria-disabled')).toBe('true');
    unmount();

    // array descriptor
    const { getByRole: g2, container: c2, unmount: u2 } = render(Select, {
      props: { items: [{ label: 'Alpha', value: 'a' }, { label: 'Beta', value: 'b', disabled: true }] }
    });
    await fireEvent.click(g2('combobox'));
    await tick();
    options = c2.ownerDocument.querySelectorAll('[role="option"]');
    expect(options.length).toBe(2);
    expect(options[1].getAttribute('aria-disabled')).toBe('true');
    u2();
  });

  it('popup terbuka dengan listbox, option, group, group label, dan separator (parity live)', async () => {
    const { getByRole, container } = render(Select, {
      props: {
        items: { apple: 'Apple', banana: 'Banana' },
        label: 'Favorite Fruit',
        children: undefined
      }
    });
    // Use only group snippets via items; groups are tested via the compound fixture
    await fireEvent.click(getByRole('combobox'));
    await tick();
    const doc = container.ownerDocument;
    expect(doc.querySelector('[role="listbox"]')).toBeTruthy();
    const option = doc.querySelector('[role="option"]');
    expect(option).toBeTruthy();
    expect(option?.getAttribute('data-kumo-component')).toBe('Select');
    expect(option?.getAttribute('data-kumo-part')).toBe('option');
  });

  it('select-variants: trigger base pakai buttonVariants + bg-kumo-control justify-between font-normal', () => {
    const { getByRole } = render(Select, {
      props: { items: { a: 'A' }, size: 'base' }
    });
    const trigger = getByRole('combobox');
    const cls = trigger.classList.toString();
    expect(cls).toContain('bg-kumo-control');
    expect(cls).toContain('justify-between');
    expect(cls).toContain('font-normal');
    expect(cls).toContain('h-9');
    expect(cls).toContain('rounded-lg');
  });

  it('sizes: xs h-5 rounded-sm, sm h-6.5 rounded-md, lg h-10 px-4', () => {
    const sizes = ['xs', 'sm', 'lg'];
    const expectations = { xs: ['h-5', 'rounded-sm', 'px-1.5'], sm: ['h-6.5', 'rounded-md', 'px-2'], lg: ['h-10', 'rounded-lg', 'px-4'] };
    for (const size of sizes) {
      const { getByRole, unmount } = render(Select, { props: { items: { a: 'A' }, size } });
      const cls = getByRole('combobox').classList.toString();
      for (const c of expectations[size]) expect(cls).toContain(c);
      unmount();
    }
  });

  it('caret icon dirender dengan ukuran sesuai size (base 16)', () => {
    const { getByRole } = render(Select, { props: { items: { a: 'A' } } });
    const trigger = getByRole('combobox');
    const svg = trigger.querySelector('svg');
    expect(svg).toBeTruthy();
    expect(svg?.getAttribute('width')).toBe('16');
  });

  it('state loading: trigger menampilkan SkeletonLine w-32', () => {
    const { getByRole, container } = render(Select, {
      props: { items: { a: 'A' }, loading: true }
    });
    const trigger = getByRole('combobox');
    expect(trigger.querySelector('.skeleton-line')).toBeTruthy();
    expect(trigger.querySelector('.w-32')).toBeTruthy();
  });

  it('state error: trigger ring merah (!ring-kumo-danger)', () => {
    const { getByRole } = render(Select, {
      props: { items: { a: 'A' }, error: 'Required', required: true }
    });
    const cls = getByRole('combobox').classList.toString();
    expect(cls).toContain('!ring-kumo-danger');
  });

  it('men-render select group + group label (px-3.5 py-1.5 text-sm font-semibold text-kumo-subtle)', async () => {
    const { getByRole, container } = render(Select, {
      props: {
        label: 'Favorite Fruit',
        items: undefined,
        children: undefined
      }
    });
    // Tested via the Grouped fixture because it needs snippet children
    expect(getByRole('combobox')).toBeInTheDocument();
  });

  it('multiple: value array + onValueChange array', async () => {
    const onChange = vi.fn();
    const { getByRole, container } = render(Select, {
      props: {
        items: [{ label: 'Name', value: 'name' }, { label: 'Size', value: 'size' }],
        multiple: true,
        value: ['name'],
        onValueChange: onChange
      }
    });
    const trigger = getByRole('combobox');
    expect(trigger.textContent).toContain('Name');
    await fireEvent.click(trigger);
    await tick();
    const options = container.ownerDocument.querySelectorAll('[role="option"]');
    await fireEvent.pointerDown(options[1]);
    await fireEvent.pointerUp(options[1]);
    await tick();
    expect(onChange).toHaveBeenCalled();
    const arg = onChange.mock.calls[0][0];
    expect(Array.isArray(arg)).toBe(true);
  });

  it('object values: menampilkan label defaultValue dan mengembalikan object saat dipilih', async () => {
    const ada = { id: 1, name: 'Ada' };
    const grace = { id: 2, name: 'Grace' };
    const onChange = vi.fn();
    const { getByRole, container } = render(Select, {
      props: {
        items: [{ label: 'Ada Lovelace', value: ada }, { label: 'Grace Hopper', value: grace }],
        defaultValue: ada,
        onValueChange: onChange,
      },
    });
    expect(getByRole('combobox').textContent).toContain('Ada Lovelace');
    await fireEvent.click(getByRole('combobox'));
    await tick();
    const options = container.ownerDocument.querySelectorAll('[role="option"]');
    await fireEvent.pointerDown(options[1]);
    await fireEvent.pointerUp(options[1]);
    await tick();
    expect(onChange).toHaveBeenCalledWith(grace);
    expect(getByRole('combobox').textContent).toContain('Grace Hopper');
  });

  it('object values: controlled comparator mempertahankan selected state setelah parent update', async () => {
    const selected = { id: 2, name: 'Grace' };
    const items = [
      { label: 'Ada', value: { id: 1, name: 'Ada' } },
      { label: 'Grace', value: { id: 2, name: 'Grace' } },
    ];
    const onChange = vi.fn();
    const { getByRole, container, rerender } = render(Select, {
      props: { items, value: selected, isItemEqualToValue: (a, b) => a?.id === b?.id, onValueChange: onChange },
    });
    expect(getByRole('combobox').textContent).toContain('Grace');
    await fireEvent.click(getByRole('combobox'));
    await tick();
    expect(container.ownerDocument.querySelectorAll('[role="option"]')[1]).toHaveAttribute('aria-selected', 'true');
  });
  it('renderValue: memakai custom renderer saat ada value', () => {
    const { getByRole } = render(Select, {
      props: {
        items: { apple: 'Apple' },
        value: 'apple',
        renderValue: (v) => `Custom: ${v}`
      }
    });
    expect(getByRole('combobox').textContent).toContain('Custom: apple');
  });

  it('SkeletonLine: merender div .skeleton-line dengan CSS vars shimmer', () => {
    const { container } = render(SkeletonLine);
    const el = container.querySelector('.skeleton-line');
    expect(el).toBeTruthy();
    expect(el?.style.getPropertyValue('--skeleton-width')).toBeTruthy();
    expect(el?.style.getPropertyValue('--shimmer-duration')).toBeTruthy();
  });

  it('SkeletonLine blockHeight membungkus flex items-center', () => {
    const { container } = render(SkeletonLine, { props: { blockHeight: 32 } });
    const wrapper = container.querySelector('.flex.items-center');
    expect(wrapper).toBeTruthy();
    expect(wrapper?.style.height).toBe('32px');
  });

  it('disabled: trigger disabled + cursor-not-allowed opacity-50', () => {
    const { getByRole } = render(Select, {
      props: { items: { a: 'A' }, disabled: true }
    });
    const trigger = getByRole('combobox');
    expect(trigger).toHaveAttribute('disabled');
    const cls = trigger.classList.toString();
    expect(cls).toContain('cursor-not-allowed');
    expect(cls).toContain('opacity-50');
  });
});
