import { describe, expect, it, vi, afterEach } from 'vitest';
import { render, cleanup, fireEvent } from '@testing-library/svelte';
import { tick } from 'svelte';
import SensitiveInput from '../src/lib/custom/SensitiveInput.svelte';

describe('SensitiveInput', () => {
  afterEach(() => cleanup());

  it('men-render input password ter-mask dengan defaultValue', () => {
    const { container } = render(SensitiveInput, {
      props: { label: 'API Key', defaultValue: 'sk_live_abc123' },
    });
    const input = container.querySelector('input');
    expect(input).toBeTruthy();
    expect(input?.type).toBe('password');
    expect(input?.readOnly).toBe(true);
  });

  it('masked-container: role=button + aria-label "<label>, masked." (parity live)', () => {
    const { container, getByLabelText } = render(SensitiveInput, {
      props: { label: 'API Key', defaultValue: 'sk_live_abc123' },
    });
    const masked = container.querySelector('[data-kumo-part="masked-container"]');
    expect(masked).toBeTruthy();
    expect(masked?.getAttribute('role')).toBe('button');
    expect(masked?.getAttribute('aria-label')).toBe('API Key, masked.');
    expect(getByLabelText('API Key, masked.')).toBeTruthy();
  });

  it('overlay menampilkan bullets + Click to reveal (parity live)', () => {
    const { container } = render(SensitiveInput, {
      props: { label: 'API Key', defaultValue: 'secret' },
    });
    const overlay = container.querySelector('span[aria-hidden="true"]');
    expect(overlay?.textContent).toContain('••••••••');
    expect(overlay?.textContent).toContain('Click to reveal');
  });

  it('klik masked-container meng-reveal: type=text + focus pindah ke input', async () => {
    const { container } = render(SensitiveInput, {
      props: { label: 'API Key', defaultValue: 'secret' },
    });
    const masked = container.querySelector('[data-kumo-part="masked-container"]');
    await fireEvent.click(masked);
    await tick();
    const input = container.querySelector('input');
    expect(input?.type).toBe('text');
    expect(input?.readOnly).toBe(false);
    expect(container.querySelector('[data-kumo-part="masked-container"]')).toBeNull();
  });

  it('blur meng-mask kembali value yang ter-reveal', async () => {
    const { container } = render(SensitiveInput, {
      props: { label: 'API Key', defaultValue: 'secret' },
    });
    const masked = container.querySelector('[data-kumo-part="masked-container"]');
    await fireEvent.click(masked);
    await tick();
    const input = container.querySelector('input');
    expect(input?.type).toBe('text');
    await fireEvent.blur(input);
    await tick();
    expect(container.querySelector('input')?.type).toBe('password');
    expect(container.querySelector('[data-kumo-part="masked-container"]')).toBeTruthy();
  });

  it('toggle-visibility button: aria-label Reveal/Hide value + eye icon', async () => {
    const { container } = render(SensitiveInput, {
      props: { label: 'API Key', defaultValue: 'secret' },
    });
    const toggle = container.querySelector('[data-kumo-part="toggle-visibility"]');
    expect(toggle).toBeTruthy();
    // While masked, the eye button is in the DOM but hidden (opacity-0,
    // pointer-events-none, tabindex -1) — parity with upstream.
    expect(toggle?.className).toContain('opacity-0');
    expect(toggle?.getAttribute('tabindex')).toBe('-1');
    expect(toggle?.querySelector('svg')).toBeTruthy();

    // reveal via the container, then the eye button hides it again
    await fireEvent.click(container.querySelector('[data-kumo-part="masked-container"]'));
    await tick();
    expect(container.querySelector('input')?.type).toBe('text');
    const revealedToggle = container.querySelector('[data-kumo-part="toggle-visibility"]');
    expect(revealedToggle?.getAttribute('aria-label')).toBe('Hide value');
    expect(revealedToggle?.getAttribute('tabindex')).toBe('0');
    await fireEvent.click(revealedToggle);
    await tick();
    expect(container.querySelector('input')?.type).toBe('password');
  });

  it('empty state: tanpa masked-container, input editable type=password', () => {
    const { container } = render(SensitiveInput, { props: { label: 'API Key' } });
    expect(container.querySelector('[data-kumo-part="masked-container"]')).toBeNull();
    const input = container.querySelector('input');
    expect(input?.type).toBe('password');
    expect(input?.readOnly).toBe(false);
  });

  it('typing di empty field: switch ke revealed (type=text)', async () => {
    const { container } = render(SensitiveInput, { props: { label: 'API Key' } });
    const input = container.querySelector('input');
    await fireEvent.input(input, { target: { value: 'new-secret' } });
    await tick();
    expect(container.querySelector('input')?.type).toBe('text');
  });

  it('controlled: value + onValueChange menerima string baru', async () => {
    const onChange = vi.fn();
    const { container } = render(SensitiveInput, {
      props: { label: 'Secret', value: 'my-secret', onValueChange: onChange },
    });
    const input = container.querySelector('input');
    expect(input?.value).toBe('my-secret');
    await fireEvent.click(container.querySelector('[data-kumo-part="masked-container"]'));
    await tick();
    await fireEvent.input(container.querySelector('input'), { target: { value: 'my-secret-2' } });
    await tick();
    expect(onChange).toHaveBeenCalledWith('my-secret-2');
  });

  it('value berubah jadi kosong: mode kembali empty (tanpa masked-container)', async () => {
    const { container, rerender } = render(SensitiveInput, {
      props: { label: 'API Key', value: 'secret' },
    });
    expect(container.querySelector('[data-kumo-part="masked-container"]')).toBeTruthy();
    await rerender({ label: 'API Key', value: '' });
    await tick();
    expect(container.querySelector('[data-kumo-part="masked-container"]')).toBeNull();
  });

  it('copy button: ada saat ada value, aria-label Copy to clipboard, copy tab di atas', () => {
    const { container } = render(SensitiveInput, {
      props: { label: 'API Key', defaultValue: 'secret' },
    });
    const copy = container.querySelector('[data-kumo-part="copy"]');
    expect(copy).toBeTruthy();
    expect(copy?.getAttribute('aria-label')).toBe('Copy to clipboard');
    expect(copy?.textContent).toContain('Copy');
  });

  it('disabled: copy button tidak ada, eye button hidden (opacity-0, tabindex -1)', () => {
    const { container } = render(SensitiveInput, {
      props: { label: 'API Key', defaultValue: 'secret', disabled: true },
    });
    expect(container.querySelector('[data-kumo-part="copy"]')).toBeNull();
    const toggle = container.querySelector('[data-kumo-part="toggle-visibility"]');
    expect(toggle).toBeTruthy();
    expect(toggle?.className).toContain('opacity-0');
    expect(toggle?.getAttribute('tabindex')).toBe('-1');
  });

  it('error prop: ring merah di container (parity upstream test)', () => {
    const { container } = render(SensitiveInput, {
      props: { 'aria-label': 'API Key', error: 'Invalid key' },
    });
    const input = container.querySelector('input');
    expect(input?.parentElement?.className).toContain('ring-kumo-danger');
  });

  it('sizes: base h-9 px-3, lg h-10 px-4, xs h-5 px-1.5, sm h-6.5 px-2 (parity live)', () => {
    const expectations = {
      xs: ['h-5', 'px-1.5'],
      sm: ['h-6.5', 'px-2'],
      base: ['h-9', 'px-3'],
      lg: ['h-10', 'px-4'],
    };
    for (const [size, classes] of Object.entries(expectations)) {
      const { container, unmount } = render(SensitiveInput, {
        props: { 'aria-label': 'Key', defaultValue: 'v', size },
      });
      const masked = container.querySelector('[data-kumo-part="masked-container"]');
      for (const c of classes) expect(masked?.className).toContain(c);
      unmount();
    }
  });

  it('label via Field wrapper: label ter-render di atas input', () => {
    const { container } = render(SensitiveInput, {
      props: { label: 'API Key', defaultValue: 'secret' },
    });
    const label = container.querySelector('.font-medium');
    expect(label?.textContent).toContain('API Key');
  });

  it('description dan error text ter-render via Field', () => {
    // Field shows the error OR description (not both) — parity with upstream.
    const withError = render(SensitiveInput, {
      props: { label: 'API Key', defaultValue: 'secret', error: 'Invalid key' },
    });
    expect(withError.container.querySelector('.text-kumo-danger')?.textContent).toContain('Invalid key');
    withError.unmount();

    const withDescription = render(SensitiveInput, {
      props: {
        label: 'API Key',
        defaultValue: 'secret',
        description: 'Keep this secure',
      },
    });
    expect(withDescription.container.textContent).toContain('Keep this secure');
  });

  it('live region: "Value hidden" saat masked (aria-live polite)', () => {
    const { container } = render(SensitiveInput, {
      props: { label: 'API Key', defaultValue: 'secret' },
    });
    const live = container.querySelector('[aria-live="polite"]');
    expect(live?.textContent).toContain('Value hidden');
  });

  it('sr-only instruction: "Click or press Enter to reveal."', () => {
    const { container } = render(SensitiveInput, {
      props: { label: 'API Key', defaultValue: 'secret' },
    });
    const sr = container.querySelector('.sr-only');
    expect(sr?.textContent).toContain('Click or press Enter to reveal.');
  });

  it('Enter di masked-container meng-reveal (keyboard parity)', async () => {
    const { container } = render(SensitiveInput, {
      props: { label: 'API Key', defaultValue: 'secret' },
    });
    const masked = container.querySelector('[data-kumo-part="masked-container"]');
    await fireEvent.keyDown(masked, { key: 'Enter' });
    await tick();
    expect(container.querySelector('input')?.type).toBe('text');
  });

  it('Escape di revealed input meng-mask kembali', async () => {
    const { container } = render(SensitiveInput, {
      props: { label: 'API Key', defaultValue: 'secret' },
    });
    await fireEvent.click(container.querySelector('[data-kumo-part="masked-container"]'));
    await tick();
    const input = container.querySelector('input');
    expect(input?.type).toBe('text');
    await fireEvent.keyDown(input, { key: 'Escape' });
    await tick();
    expect(container.querySelector('input')?.type).toBe('password');
  });

  it('readOnly: reveal tidak pindahkan focus ke input (tetap readOnly setelah reveal)', async () => {
    const { container } = render(SensitiveInput, {
      props: { label: 'API Key', defaultValue: 'secret', readOnly: true },
    });
    await fireEvent.click(container.querySelector('[data-kumo-part="masked-container"]'));
    await tick();
    expect(container.querySelector('input')?.readOnly).toBe(true);
  });

  it('KUMO_SENSITIVE_INPUT_VARIANTS diekspor dan sama dengan input variants', async () => {
    const mod = await import('../src/lib/custom/sensitive-input-variants.js');
    expect(mod.KUMO_SENSITIVE_INPUT_VARIANTS).toBeTruthy();
    expect(mod.KUMO_SENSITIVE_INPUT_VARIANTS.size.base.classes).toContain('h-9');
  });
});
