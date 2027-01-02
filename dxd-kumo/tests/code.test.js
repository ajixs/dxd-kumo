import { render, cleanup, fireEvent } from '@testing-library/svelte';
import { describe, expect, it, afterEach, vi } from 'vitest';
import { tick } from 'svelte';
import Code from '../src/lib/custom/code-compound.js';
import CodeBlock from '../src/lib/custom/CodeBlock.svelte';
import CodeHighlighted from '../src/lib/custom/CodeHighlighted.svelte';

afterEach(cleanup);

describe('Code web parity', () => {
  it('renders code with language class', () => {
    const { container } = render(Code, {
      code: 'const x = 1;',
      lang: 'ts',
    });

    const pre = container.querySelector('pre');
    expect(pre).toBeInTheDocument();
    expect(pre?.textContent).toBe('const x = 1;');
    expect(pre).toHaveAttribute('data-kumo-component', 'Code');
  });

  it('exposes Code.Block as the documented compound API', () => {
    expect(Code.Block).toBe(CodeBlock);
  });

  it('matches upstream Code and CodeBlock spacing and color tokens', async () => {
    const { codeVariants } = await import('../src/lib/custom/code-variants.js');
    const code = render(Code, { code: 'x', lang: 'ts' }).container.querySelector('pre');
    const block = render(CodeBlock, { code: 'x', lang: 'ts' }).container.querySelector('[data-kumo-part="block"]');
    expect(codeVariants({ lang: 'ts' })).toContain('leading-[20px]');
    expect(code).toHaveClass('leading-[20px]', 'bg-transparent', 'p-0');
    expect(block?.className).toContain('[&>pre]:p-2.5!');
  });

  it('renders highlighted code with line options', () => {
    const { container } = render(CodeHighlighted, {
      code: 'const x = 1;\nconst y = 2;',
      lang: 'ts',
      highlightLines: [2],
      showLineNumbers: true,
    });

    const root = container.querySelector('[data-kumo-component="CodeHighlighted"]');
    expect(root).toBeInTheDocument();
    expect(root).toHaveAttribute('data-lang', 'ts');
    expect(root).toHaveClass('rounded-md', 'border', 'border-kumo-fill', 'bg-kumo-base');
    expect(root?.querySelector('pre')).toHaveClass('!p-4', 'font-mono', 'text-sm', 'leading-[20px]', 'text-kumo-subtle');
    expect(root?.querySelector('.kumo-line-numbers')).toHaveClass('pl-3', 'leading-[20px]');
    expect(root?.querySelectorAll('[data-line-number]')).toHaveLength(2);
    expect(root?.querySelector('[data-highlighted="true"]')).toBeInTheDocument();
  });
  it('keeps the copy button visible whenever enabled', () => {
    const { container, rerender } = render(CodeHighlighted, {
      code: 'const x = 1;\\nconst y = 2;',
      lang: 'ts',
      showCopyButton: true,
    });

    const button = container.querySelector('button[aria-label="Copy code"]');
    expect(button).toHaveClass('bg-kumo-base');
    expect(button).toHaveTextContent('Copy code');
    expect(button?.parentElement).toHaveClass('shrink-0', 'px-2');
    // Upstream reveals the button on hover and keeps it visible once copied.
    expect(button?.parentElement).toHaveClass(
      'opacity-0',
      'transition-opacity',
      'group-hover:opacity-100',
    );

    rerender({ code: 'const x = 1;', lang: 'ts', showCopyButton: false });
    expect(container.querySelector('button[aria-label="Copy code"]')).not.toBeInTheDocument();
  });

  it('shows the copied label after a successful copy', async () => {
    // Regression: `copied` is a getter over $state; destructuring it freezes
    // the value at `false`, so the label never changes even though the copy runs.
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    const { container } = render(CodeHighlighted, {
      code: 'const x = 1;',
      lang: 'ts',
      showCopyButton: true,
    });

    const button = container.querySelector('button[aria-label="Copy code"]');
    expect(button).toHaveTextContent('Copy code');

    await fireEvent.click(button);
    await tick();
    await Promise.resolve();
    await Promise.resolve();

    expect(writeText).toHaveBeenCalledWith('const x = 1;');
    const copiedButton = container.querySelector('button[aria-label="Copied!"]');
    expect(copiedButton).toBeTruthy();
    expect(copiedButton).toHaveTextContent('Copied!');
  });

  it('documents CodeHighlighted in the nav and registry', async () => {
    const { AVAILABLE_PAGES } = await import('../src/lib/docs/nav-data.js');
    const { COMPONENT_REGISTRY } = await import('../src/lib/docs/component-registry.js');
    expect(AVAILABLE_PAGES.has('code-highlighted')).toBe(true);
    expect(COMPONENT_REGISTRY.CodeHighlighted.props.map((prop) => prop.name)).toEqual([
      'code', 'lang', 'variant', 'highlightLines', 'showLineNumbers', 'showCopyButton', 'class',
    ]);
  });

  it('routes code-highlighted to its dedicated documentation', () => {
    const app = require('fs').readFileSync(`${process.cwd()}/src/App.svelte`, 'utf8');
    expect(app).toContain("'code-highlighted': () => import('./lib/docs/CodeHighlightedDoc.svelte')");
  });

  it('renders code block with container', () => {
    const { container } = render(CodeBlock, {
      code: 'const greeting = "Hello!";',
      lang: 'tsx',
    });

    const block = container.querySelector('[data-kumo-part="block"]');
    expect(block).toBeInTheDocument();
    expect(block?.querySelector('pre')).toBeInTheDocument();
    expect(block).toHaveClass('bg-kumo-base');
  });

  it('ports every section from the web documentation', () => {
    const source = require('fs').readFileSync(
      `${process.cwd()}/src/lib/docs/CodeDoc.svelte`,
      'utf8'
    );
    for (const heading of [
      'Installation',
      'Basic Usage',
      'Examples',
      'Basic',
      'Code Block',
      'Language Variants',
      'API Reference',
    ]) {
      expect(source).toContain(`>${heading}<`);
    }
  });
});
