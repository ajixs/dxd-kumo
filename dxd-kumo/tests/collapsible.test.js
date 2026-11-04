import { render, cleanup } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it, afterEach } from 'vitest';
import Collapsible from '../src/lib/custom/Collapsible.svelte';
import CollapsibleTrigger from '../src/lib/custom/CollapsibleTrigger.svelte';
import CollapsibleContent from '../src/lib/custom/CollapsibleContent.svelte';
import CollapsibleDefaultTrigger from '../src/lib/custom/CollapsibleDefaultTrigger.svelte';
import CollapsibleDefaultPanel from '../src/lib/custom/CollapsibleDefaultPanel.svelte';

afterEach(cleanup);

const text = (value) => createRawSnippet(() => ({ render: () => value }));

describe('Collapsible web parity', () => {
  it('renders root with children', () => {
    const { container } = render(Collapsible, {
      children: text('Content'),
    });

    const root = container.querySelector('[data-kumo-component="Collapsible"]');
    expect(root).toBeInTheDocument();
  });

  it('renders trigger with content', () => {
    const { container } = render(CollapsibleTrigger, {
      children: text('Click me'),
    });

    const trigger = container.querySelector('button');
    expect(trigger).toBeInTheDocument();
    expect(trigger?.textContent).toContain('Click me');
  });

  it('renders content panel', () => {
    const { container } = render(CollapsibleContent, {
      children: text('Panel content'),
    });

    const panel = container.querySelector('[data-kumo-part="panel"]');
    expect(panel).toBeInTheDocument();
  });

  it('renders default trigger with caret icon', () => {
    const { container } = render(CollapsibleDefaultTrigger, {
      children: text('Show details'),
    });

    const trigger = container.querySelector('button');
    expect(trigger).toBeInTheDocument();
    expect(trigger?.textContent).toContain('Show details');
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('renders default panel with border accent', () => {
    const { container } = render(CollapsibleDefaultPanel, {
      children: text('Panel content'),
    });

    const panel = container.querySelector('[data-kumo-part="default-panel"]');
    expect(panel).toBeInTheDocument();
    expect(panel?.querySelector('.border-l-2')).toBeInTheDocument();
  });

  it('ports every section from the web documentation', () => {
    const source = require('fs').readFileSync(
      `${process.cwd()}/src/lib/docs/CollapsibleDoc.svelte`,
      'utf8'
    );
    for (const heading of [
      'Installation',
      'Basic Usage',
      'Examples',
      'Basic',
      'Default Styling',
      'Controlled',
      'Accordion Pattern',
      'API Reference',
    ]) {
      expect(source).toContain(`>${heading}<`);
    }
  });
});
