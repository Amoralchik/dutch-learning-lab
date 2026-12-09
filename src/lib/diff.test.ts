import { describe, expect, it } from 'vitest';
import { answerDiff, diffChars, diffWords } from './diff';

describe('diffChars', () => {
  it('marks a substituted letter', () => {
    expect(diffChars('huiz', 'huis')).toEqual([
      { type: 'same', text: 'hui' },
      { type: 'extra', text: 'z' },
      { type: 'missing', text: 's' },
    ]);
  });

  it('marks a missing letter', () => {
    expect(diffChars('fiet', 'fiets')).toEqual([
      { type: 'same', text: 'fiet' },
      { type: 'missing', text: 's' },
    ]);
  });
});

describe('diffWords', () => {
  it('shows word-order mistakes', () => {
    const parts = diffWords('ik drink niet koffie', 'ik drink geen koffie');
    expect(parts.filter((part) => part.type === 'extra').map((part) => part.text.trim())).toEqual(['niet']);
    expect(parts.filter((part) => part.type === 'missing').map((part) => part.text.trim())).toEqual(['geen']);
  });
});

describe('answerDiff', () => {
  const spec = { mode: 'text' as const, accept: ['het huis', 'huis'], display: 'het huis' };

  it('diffs against the closest accepted form', () => {
    const parts = answerDiff(spec, 'huiz');
    expect(parts?.map((part) => part.text).join('')).toBe('huizs');
    expect(parts?.some((part) => part.text.includes('het'))).toBe(false);
  });

  it('returns null for an exact match, empty answers and choice mode', () => {
    expect(answerDiff(spec, 'Het huis.')).toBeNull();
    expect(answerDiff(spec, '')).toBeNull();
    expect(answerDiff({ mode: 'choice', options: ['a', 'b'], correct: 0 }, 'b')).toBeNull();
  });

  it('returns null when nothing is shared', () => {
    expect(answerDiff(spec, 'xyz')).toBeNull();
  });
});
