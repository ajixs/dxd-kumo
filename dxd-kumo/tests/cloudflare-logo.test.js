import { render, cleanup } from '@testing-library/svelte';
import { describe, expect, it, afterEach } from 'vitest';
import CloudflareLogo from '../src/lib/custom/CloudflareLogo.svelte';
import PoweredByCloudflare from '../src/lib/custom/PoweredByCloudflare.svelte';
import { generateCloudflareLogoSvg } from '../src/lib/custom/cloudflare-logo.js';

afterEach(cleanup);

describe('CloudflareLogo web parity', () => {
  it('renders the glyph variant with brand fills', () => {
    const { container } = render(CloudflareLogo, { variant: 'glyph' });

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute('role', 'img');
    expect(svg).toHaveAttribute('aria-label', 'Cloudflare logo');
    expect(svg?.getAttribute('viewBox')).toBe('0 0 49 22');
    const fills = Array.from(svg.querySelectorAll('path')).map((p) => p.getAttribute('fill'));
    expect(fills).toEqual(['#FF5E1F', '#FF9911']);
  });

  it('renders the full logo with cloud and wordmark paths', () => {
    const { container } = render(CloudflareLogo, { variant: 'full' });

    const svg = container.querySelector('svg');
    expect(svg?.getAttribute('viewBox')).toBe('0 0 425.6 143.63');
    // 2 cloud paths + 10 wordmark glyphs
    expect(svg.querySelectorAll('path')).toHaveLength(12);
  });

  it('uses currentColor for black and white variants', () => {
    const { container } = render(CloudflareLogo, { variant: 'glyph', color: 'white' });

    const svg = container.querySelector('svg');
    expect(svg).toHaveClass('text-white');
    for (const path of svg.querySelectorAll('path')) {
      expect(path.getAttribute('fill')).toBe('currentColor');
    }
  });

  it('applies the black class instead of brand text token', () => {
    const { container } = render(CloudflareLogo, { variant: 'full', color: 'black' });

    const svg = container.querySelector('svg');
    expect(svg).toHaveClass('text-black');
    expect(svg).not.toHaveClass('text-kumo-default');
  });

  it('defaults to the full brand logo', () => {
    const { container } = render(CloudflareLogo, {});

    const svg = container.querySelector('svg');
    expect(svg?.getAttribute('viewBox')).toBe('0 0 425.6 143.63');
    expect(svg).toHaveClass('text-kumo-default');
  });

  it('renders the powered-by badge as an external link', () => {
    const { container } = render(PoweredByCloudflare, {});

    const link = container.querySelector('a');
    expect(link).toHaveAttribute('href', 'https://www.cloudflare.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link).toHaveClass('bg-kumo-base');
    expect(link.querySelector('svg')).toBeInTheDocument();
  });

  it('generates SVG markup for non-Svelte use', () => {
    const glyph = generateCloudflareLogoSvg({ variant: 'glyph' });
    expect(glyph).toContain('viewBox="0 0 49 22"');
    expect(glyph).toContain('#FF5E1F');
    expect(glyph).toContain('#FF9911');

    const black = generateCloudflareLogoSvg({ variant: 'full', color: 'black' });
    expect(black).toContain('viewBox="0 0 425.6 143.63"');
    expect(black).toContain('fill="black"');
    expect(black).not.toContain('#FF5E1F');
  });

  it('ports every section from the web documentation', () => {
    const source = require('fs').readFileSync(
      `${process.cwd()}/src/lib/docs/CloudflareLogoDoc.svelte`,
      'utf8'
    );
    for (const heading of [
      'Installation',
      'Usage',
      'Examples',
      'Glyph Only',
      'Color Variants',
      'Glyph Color Variants',
      'Sizing',
      'Brand Assets Menu',
      'PoweredByCloudflare',
      'Basic Usage',
      'Footer Example',
      'SVG Generation',
      'API Reference',
    ]) {
      expect(source).toContain(`>${heading}<`);
    }
  });
});
