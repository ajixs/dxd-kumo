import { describe, expect, it } from 'vitest';
import {
  canRenderControlledSnippet,
  parseSnippetComponents,
} from '../src/lib/docs/parse-snippet.js';

describe('parseSnippetComponents', () => {
  it('preserves numeric primitive expressions', () => {
    expect(parseSnippetComponents('<Loader size={20} />')).toEqual([
      { component: 'Loader', props: { size: 20 }, text: '' },
    ]);
  });

  it('preserves safe object-valued validation errors', () => {
    expect(
      parseSnippetComponents(
        '<Input error={ { message: "Too short", match: true } } minlength={8} />',
      ),
    ).toEqual([
      {
        component: 'Input',
        props: {
          error: { message: 'Too short', match: true },
          minlength: 8,
        },
        text: '',
      },
    ]);
  });

  it('allows paired components with plain text in controlled previews', () => {
    const source = '<Button variant="primary">Primary</Button>';
    const parsed = parseSnippetComponents(source);

    expect(canRenderControlledSnippet(source, parsed, new Set(['Button']))).toBe(true);
  });

  it('rejects nested component markup from the flat controlled renderer', () => {
    const source = '<Button><Icon name="check" /></Button>';
    const parsed = parseSnippetComponents(source);

    expect(canRenderControlledSnippet(source, parsed, new Set(['Button', 'Icon']))).toBe(false);
  });
});
