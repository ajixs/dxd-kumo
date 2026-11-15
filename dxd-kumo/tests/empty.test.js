import { render, screen, fireEvent, cleanup } from '@testing-library/svelte';
import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { tick } from 'svelte';
import Empty from '../src/lib/custom/Empty.svelte';
import { KUMO_EMPTY_DEFAULT_VARIANTS, KUMO_EMPTY_VARIANTS, emptyVariants } from '../src/lib/custom/empty-variants.js';

describe('Empty', () => {
  let writeText;

  beforeEach(() => {
    writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('renders the title as a large heading when a description is present', () => {
    render(Empty, {
      title: 'No results found',
      description: "Try adjusting your search.",
    });

    const title = screen.getByText('No results found');
    const description = screen.getByText('Try adjusting your search.');

    expect(title.tagName).toBe('H2');
    expect(title.className).toContain('text-xl');
    expect(title.className).toContain('font-semibold');
    expect(description.className).toContain('text-base/[inherit]');
    expect(description.className).toContain('text-kumo-subtle');
    expect(description.className).toContain('text-balance');
    expect(description.className).toContain('leading-normal');
    expect(title.parentElement).toBe(description.parentElement);
    expect(title.parentElement?.className).toContain('gap-2.5');
  });

  it('renders the title as base secondary text without a description', () => {
    render(Empty, { title: 'Nothing here' });

    const title = screen.getByText('Nothing here');

    expect(title.tagName).toBe('H2');
    expect(title.className).toContain('text-base/[inherit]');
    expect(title.className).toContain('text-kumo-subtle');
    expect(title.className).not.toContain('font-semibold');
  });

  it('renders the command line with inset styling and without brand-colored text', () => {
    render(Empty, { title: 'Install Kumo', commandLine: 'npm install kumo' });

    const command = screen.getByText('npm install kumo');
    const commandTextGroup = command.parentElement;
    const commandContainer = commandTextGroup?.parentElement;

    expect(command.className).not.toContain('text-kumo-brand');
    expect(commandContainer?.className).toContain('bg-kumo-overlay');
    expect(commandContainer?.className.split(' ')).toContain('border');
    expect(commandContainer?.className).toContain('border-white');
    expect(commandContainer?.className.split(' ')).toContain('ring');
    expect(commandContainer?.className).toContain('ring-kumo-line');
    expect(commandContainer?.className).toContain('items-center');
    expect(commandTextGroup?.className).toContain('items-baseline');
    expect(commandContainer?.className).toContain('shadow-xs');
    expect(commandContainer?.className).not.toContain('shadow-inner');
    expect(commandContainer?.className).not.toContain('hover:');

    const prompt = screen.getByText('$');
    expect(prompt.className).toContain('text-kumo-subtle');
    expect(prompt.className).not.toContain('text-xs');

    const copyButton = screen.getByRole('button', { name: 'Copy command' });
    expect(copyButton.className).toContain('text-kumo-subtle');

    const copyIcon = copyButton.querySelector('svg');
    expect(copyIcon?.getAttribute('class') ?? '').not.toContain('group-hover:');
  });

  it('copies the command and shows success feedback briefly', async () => {
    vi.useFakeTimers();
    render(Empty, { title: 'Install Kumo', commandLine: 'npm install kumo' });

    await fireEvent.click(screen.getByRole('button', { name: 'Copy command' }));
    await tick();
    await Promise.resolve();
    await Promise.resolve();

    expect(writeText).toHaveBeenCalledWith('npm install kumo');
    expect(screen.getByRole('button', { name: 'Copy command' }).querySelector('.animate-bounce-in')).toBeTruthy();

    await vi.advanceTimersByTimeAsync(1000);
    expect(screen.getByRole('button', { name: 'Copy command' }).querySelector('.animate-bounce-in')).toBeNull();
  });

  it('keeps the copy icon when clipboard write fails', async () => {
    writeText.mockRejectedValueOnce(new Error('clipboard unavailable'));
    render(Empty, { title: 'Install Kumo', commandLine: 'npm install kumo' });

    await fireEvent.click(screen.getByRole('button', { name: 'Copy command' }));
    await tick();
    await Promise.resolve();

    expect(writeText).toHaveBeenCalledWith('npm install kumo');
    expect(screen.getByRole('button', { name: 'Copy command' }).querySelector('svg'))
      .toBeTruthy();
  });

  it('exposes the size variant tables with base defaults', () => {
    expect(Object.keys(KUMO_EMPTY_VARIANTS.size)).toEqual(['sm', 'base', 'lg']);
    expect(KUMO_EMPTY_DEFAULT_VARIANTS.size).toBe('base');
    expect(emptyVariants()).toContain(KUMO_EMPTY_VARIANTS.size.base.classes);
    expect(emptyVariants({ size: 'sm' })).toContain(KUMO_EMPTY_VARIANTS.size.sm.classes);
    expect(emptyVariants({ size: 'lg' })).toContain(KUMO_EMPTY_VARIANTS.size.lg.classes);
  });

  it('applies the size classes to the container and merges extra classes', () => {
    render(Empty, { title: 'No data', size: 'sm', class: 'mt-4' });
    const title = screen.getByText('No data');
    const container = title.closest('[data-kumo-component="Empty"]');

    expect(container?.className).toContain(KUMO_EMPTY_VARIANTS.size.sm.classes);
    expect(container?.className).toContain('mt-4');
  });
});
