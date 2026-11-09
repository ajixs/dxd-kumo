// Port of upstream `packages/kumo/src/blocks/resource-list/resource-list.test.tsx`,
// adapted from React's direct-call smoke tests to @testing-library/svelte.
import { render, cleanup } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import ResourceList from '../src/lib/custom/ResourceList.svelte';

afterEach(cleanup);

const text = (value) =>
  createRawSnippet(() => ({ render: () => `<span>${value}</span>` }));

describe('ResourceList', () => {
  it('should be defined', () => {
    expect(ResourceList).toBeDefined();
  });

  it('should accept required props', () => {
    const { container } = render(ResourceList, { children: text('Test content') });
    expect(container.textContent).toContain('Test content');
  });

  it('should accept all optional props', () => {
    const { container } = render(ResourceList, {
      title: 'Test Title',
      description: 'Test Description',
      icon: text('Icon'),
      usage: text('Usage'),
      additionalContent: text('Additional'),
      children: text('Content'),
      class: 'custom-class',
    });
    const root = container.firstElementChild;
    expect(container.textContent).toContain('Test Title');
    expect(container.textContent).toContain('Test Description');
    expect(container.textContent).toContain('Content');
    expect(root.className).toContain('custom-class');
  });

  it('applies the upstream layout classes to the root and children slots', () => {
    const { container } = render(ResourceList, {
      title: 'Databases',
      description: 'Manage your database instances',
      children: text('list'),
    });
    const root = container.firstElementChild;
    expect(root.className).toContain('h-full');
    expect(root.className).toContain('min-h-screen');
    expect(root.className).toContain('bg-kumo-overlay');
    // Children render inside the grow column.
    const heading = container.querySelector('h1');
    expect(heading.className).toContain('font-heading');
    expect(heading.className).toContain('text-3xl');
    expect(heading.className).toContain('font-semibold');
    // The h1 sits inside the icon row; the description p is that row's sibling.
    expect(heading.parentElement.nextElementSibling.className).toContain('text-kumo-subtle');
  });

  it('hides the sidebar when neither usage nor additionalContent is given', () => {
    const { container } = render(ResourceList, { children: text('Content') });
    expect(container.querySelector('.xl\\:sticky')).toBeNull();
  });

  it('renders the sidebar with usage and additional content in both slots', () => {
    const { container } = render(ResourceList, {
      usage: text('Usage content'),
      additionalContent: text('Additional content'),
      children: text('Content'),
    });
    const sidebar = container.querySelector('.xl\\:sticky');
    expect(sidebar.className).toContain('xl:w-[380px]');
    expect(sidebar.className).toContain('shrink-0');
    // Desktop sidebar shows both; the additionalContent wrapper (2nd child) gets mt-6.
    expect(sidebar.textContent).toContain('Usage content');
    expect(sidebar.textContent).toContain('Additional content');
    expect(sidebar.lastElementChild.className).toContain('mt-6');
    // Mobile additional content renders in the xl:hidden slot.
    const mobile = container.querySelector('.xl\\:hidden');
    expect(mobile.className).toContain('mt-6');
    expect(mobile.textContent).toContain('Additional content');
  });

  it('drops the mt-6 margin when additional content renders without usage', () => {
    const { container } = render(ResourceList, {
      additionalContent: text('Additional content'),
      children: text('Content'),
    });
    const sidebar = container.querySelector('.xl\\:sticky');
    expect(sidebar.textContent).toContain('Additional content');
    expect(sidebar.firstElementChild.className).not.toContain('mt-6');
  });
});
