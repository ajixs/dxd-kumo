import { render, cleanup } from '@testing-library/svelte';
import { describe, expect, it, afterEach } from 'vitest';
import LayerDialogDoc from '../src/lib/docs/LayerDialogDoc.svelte';

afterEach(cleanup);

describe('LayerDialog docs page', () => {
  it('renders every documented section', () => {
    render(LayerDialogDoc);

    const headings = [...document.querySelectorAll('h2')].map((h) =>
      h.textContent.trim(),
    );
    for (const heading of [
      'Installation',
      'Usage',
      'Composition rules',
      'Informational dialog',
      'Native forms',
      'Search and pickers',
      'Dividing body content',
      'Multiple primary actions',
      'Cancellation wording',
      'Confirmation and destructive actions',
      'Nested dialogs',
      'Pending work',
      'Cleanup',
      'Localization',
      'Desktop width',
      'Desktop placement',
      'Maximum height',
      'API Reference',
    ]) {
      expect(headings).toContain(heading);
    }
  });

  it('renders live trigger buttons instead of code-only snippets', () => {
    render(LayerDialogDoc);

    const buttons = [...document.querySelectorAll('button')];
    const labels = buttons.map((b) => b.textContent.trim());
    for (const label of [
      'Open settings',
      'Open keyboard shortcuts',
      'Create deployment',
      'Choose a Worker',
      'Review deployment',
      'Edit deployment',
      'Edit profile',
      'Delete Worker',
      'Save a setting',
      'Open draft',
      'Open top-aligned dialog',
    ]) {
      expect(labels).toContain(label);
    }
  });
});
