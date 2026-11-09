import { render, cleanup, fireEvent } from '@testing-library/svelte';
import { describe, expect, it, vi, afterEach } from 'vitest';
import ToastFixture from './fixtures/ToastFixture.svelte';
import ToastInTreeFixture from './fixtures/ToastInTreeFixture.svelte';
import {
  toastVariants,
  KUMO_TOAST_VARIANTS,
} from '@dxd/kumo/components/toast';
import {
  createKumoToastManager,
  useKumoToastManager,
} from '@dxd/kumo/components/toast';

const tick = () => new Promise((r) => setTimeout(r, 60));

// jsdom has no Web Animations API; Svelte transitions rely on it.
// Signal completion through `onfinish` so outroed nodes are removed.
if (!Element.prototype.animate) {
  Element.prototype.animate = function () {
    const anim = {
      onfinish: null,
      oncancel: null,
      cancel() {},
      finish() {},
    };
    Promise.resolve().then(() => anim.onfinish?.());
    return anim;
  };
}

const surfaceOf = (text) =>
  Array.from(
    document.querySelectorAll(
      '[data-toast-title], [data-kumo-part="surface"]'
    )
  )
    .find((el) => el.textContent?.includes(text))?.closest(
      '[data-kumo-part="surface"]'
    );

const isBumping = (text) =>
  /animate-toast-bump/.test(surfaceOf(text)?.className ?? '');

afterEach(cleanup);

describe('toastVariants', () => {
  it('resolves the default surface classes', () => {
    const className = toastVariants({});
    expect(className).toContain('rounded-xl');
    expect(className).toContain('ring-kumo-line');
    expect(className).toContain('bg-kumo-base');
    expect(className).toContain('border-kumo-fill');
  });

  it('applies per-variant accent classes', () => {
    expect(toastVariants({ variant: 'success' })).toContain('ring-kumo-success');
    expect(toastVariants({ variant: 'error' })).toContain('ring-kumo-danger');
    expect(toastVariants({ variant: 'warning' })).toContain('ring-kumo-warning');
    expect(toastVariants({ variant: 'info' })).toContain('bg-kumo-control');
  });

  it('carries an icon name per variant', () => {
    expect(KUMO_TOAST_VARIANTS.variant.success.icon).toBe('check-circle');
    expect(KUMO_TOAST_VARIANTS.variant.error.icon).toBe('warning-octagon');
    expect(KUMO_TOAST_VARIANTS.variant.warning.icon).toBe('warning');
    expect(KUMO_TOAST_VARIANTS.variant.info.icon).toBe('info');
  });
});

describe('KumoToastManager', () => {
  it('deduplicates by id and bumps instead of stacking', async () => {
    const mgr = createKumoToastManager();
    mgr.add({ id: 'dupe', title: 'first', timeout: 0 });
    mgr.add({ id: 'dupe', title: 'second', timeout: 0 });

    expect(mgr.toasts).toHaveLength(1);
    expect(mgr.toasts[0].updateKey).toBeGreaterThan(0);
  });

  it('updates a toast from its current state', async () => {
    const mgr = createKumoToastManager();
    const id = mgr.add({ title: 'Saving', timeout: 0 });
    mgr.update(id, (toast) => {
      expect(toast.title).toBe('Saving');
      return { title: 'Saving complete' };
    });

    await tick();
    expect(mgr.toasts.find((t) => t.id === id).title).toBe('Saving complete');
  });

  it('merges partial updates and keeps unknown ids a no-op', async () => {
    const mgr = createKumoToastManager();
    const id = mgr.add({ title: 'Deploying', variant: 'info', timeout: 0 });
    mgr.update(id, { variant: 'success', description: 'Done' });
    mgr.update('missing-id', { title: 'nope' });

    const toast = mgr.toasts.find((t) => t.id === id);
    expect(toast.variant).toBe('success');
    expect(toast.description).toBe('Done');
    expect(mgr.toasts).toHaveLength(1);
  });

  it('runs promise success and error handlers', async () => {
    const mgr = createKumoToastManager();
    const ok = mgr.promise(
      Promise.resolve({ name: 'my-worker' }),
      {
        loading: { title: 'Deploying...', timeout: 0 },
        success: (data) => ({ title: `Deployed ${data.name}` }),
        error: () => ({ title: 'failed' }),
      }
    );
    await ok;
    await tick();
    expect(mgr.toasts[0].title).toBe('Deployed my-worker');

    const failed = mgr.promise(
      Promise.reject(new Error('Network error')),
      {
        loading: { title: 'Deploying...', timeout: 0 },
        success: () => ({ title: 'ok' }),
        error: (err) => ({ title: 'Deployment failed', description: err.message, variant: 'error' }),
      }
    );
    await failed.catch(() => {});
    await tick();
    const last = mgr.toasts[0];
    expect(last.title).toBe('Deployment failed');
    expect(last.variant).toBe('error');
  });

  it('removes toasts with an ending transition status', async () => {
    const mgr = createKumoToastManager();
    const id = mgr.add({ title: 'bye', timeout: 0 });
    mgr.remove(id);
    expect(mgr.toasts.find((t) => t.id === id).transitionStatus).toBe('ending');
    await new Promise((r) => setTimeout(r, 320));
    expect(mgr.toasts.find((t) => t.id === id)).toBeUndefined();
  });

  it('auto-dismisses on the default timeout', async () => {
    vi.useFakeTimers();
    try {
      const mgr = createKumoToastManager();
      const id = mgr.add({ title: 'auto' });
      expect(mgr.toasts).toHaveLength(1);
      vi.advanceTimersByTime(5000);
      expect(mgr.toasts.find((t) => t.id === id).transitionStatus).toBe('ending');
    } finally {
      vi.useRealTimers();
    }
  });
});

describe('Toasty rendering', () => {
  it('renders a toast dispatched via an external manager prop', async () => {
    const mgr = createKumoToastManager();
    render(ToastFixture, { props: { manager: mgr } });
    await tick();

    mgr.add({ title: 'from outside', timeout: 0 });
    await tick();

    const surface = document.querySelector('[data-kumo-part="surface"]');
    expect(surface).toBeInTheDocument();
    expect(surface.textContent).toContain('from outside');
    // Variant-less toasts get the default accent classes.
    expect(surface.className).toContain('bg-kumo-base');
    expect(document.querySelector('[data-kumo-part="close"]')).toBeInTheDocument();
  });

  it('renders title and description structure with an icon for variants', async () => {
    const mgr = createKumoToastManager();
    render(ToastFixture, { props: { manager: mgr } });
    await tick();

    mgr.add({ title: 'Deployed', description: 'Your Worker is live.', variant: 'success', timeout: 0 });
    await tick();

    const title = document.querySelector('[data-toast-title]');
    expect(title.textContent).toBe('Deployed');
    expect(title.className).toContain('font-medium');
    expect(document.querySelector('[data-toast-icon]')).toBeInTheDocument();
    const surface = document.querySelector('[data-kumo-part="surface"]');
    expect(surface.className).toContain('ring-kumo-success');
  });

  it('dispatches toasts in-tree via useKumoToastManager', async () => {
    render(ToastInTreeFixture);
    const button = document.querySelector('[data-testid="in-tree-add"]');
    expect(button).toBeInTheDocument();

    fireEvent.click(button);
    await tick();
    expect(document.querySelector('[data-toast-title]')?.textContent).toBe('Repeated toast');
  });

  it('bumps the surface, not the root, on repeated in-tree adds', async () => {
    render(ToastInTreeFixture);
    const button = document.querySelector('[data-testid="in-tree-add"]');
    fireEvent.click(button);
    await tick();
    fireEvent.click(button);
    await tick();

    const titles = document.querySelectorAll('[data-toast-title]');
    expect(titles).toHaveLength(1);
    const surface = document.querySelector('[data-kumo-part="surface"]');
    expect(isBumping('Repeated toast')).toBe(true);
    expect(surface.className).toContain('animate-toast-bump');
  });

  it('hides the toast after close click', async () => {
    const mgr = createKumoToastManager();
    render(ToastFixture, { props: { manager: mgr } });
    await tick();

    mgr.add({ title: 'dismissable', timeout: 0 });
    await tick();
    fireEvent.click(document.querySelector('[data-kumo-part="close"]'));
    await new Promise((r) => setTimeout(r, 320));
    expect(
      Array.from(document.querySelectorAll('[data-toast-title]')).find((el) =>
        el.textContent?.includes('dismissable')
      )
    ).toBeUndefined();
  });
});
