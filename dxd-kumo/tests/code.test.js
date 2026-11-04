import { render, cleanup } from '@testing-library/svelte';
import { describe, expect, it, afterEach } from 'vitest';
import Code from '../src/lib/custom/Code.svelte';
import CodeBlock from '../src/lib/custom/CodeBlock.svelte';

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
