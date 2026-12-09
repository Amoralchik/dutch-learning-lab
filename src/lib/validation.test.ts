import { describe, expect, it } from 'vitest';
import {
  levenshtein,
  normalizeAnswer,
  tokenizeSentence,
  validateAnswer,
} from './validation';

describe('normalizeAnswer', () => {
  it('ignores case, punctuation and accents', () => {
    expect(normalizeAnswer('  Het  Huis. ')).toBe('het huis');
    expect(normalizeAnswer('Café')).toBe('cafe');
    expect(normalizeAnswer('’s ochtends')).toBe("'s ochtends");
  });
});

describe('levenshtein', () => {
  it('computes edit distance', () => {
    expect(levenshtein('huis', 'huis')).toBe(0);
    expect(levenshtein('huis', 'huiz')).toBe(1);
    expect(levenshtein('kat', 'hond')).toBe(4);
  });
});

describe('validateAnswer text mode', () => {
  const spec = {
    mode: 'text' as const,
    accept: ['het huis', 'huis'],
    display: 'het huis',
  };

  it('accepts the accent-free, lower-case answer', () => {
    expect(validateAnswer(spec, 'HUIS').status).toBe('correct');
  });

  it('accepts a missing article but rejects the wrong one', () => {
    expect(validateAnswer(spec, 'huis').status).toBe('correct');
    expect(validateAnswer(spec, 'de huis').status).toBe('incorrect');
  });

  it('sends a near miss to review instead of failing it', () => {
    const result = validateAnswer(spec, 'huiz');
    expect(result.status).toBe('review');
    expect(result.reason).toContain('close');
  });

  it('marks an unrelated answer incorrect', () => {
    expect(validateAnswer(spec, 'deur').status).toBe('incorrect');
  });

  it('rejects an empty answer', () => {
    expect(validateAnswer(spec, '').status).toBe('incorrect');
  });

  it('handles optional words', () => {
    const withOptional = {
      mode: 'text' as const,
      accept: ['ga met de fiets naar school'],
      optional: ['met'],
      display: 'ga met de fiets naar school',
    };
    expect(validateAnswer(withOptional, 'ga de fiets naar school').status).toBe('correct');
  });

  it('handles optional words in capitalised, punctuated references', () => {
    const withOptional = {
      mode: 'text' as const,
      accept: ['Ik ga met de fiets naar school.'],
      optional: ['met'],
      display: 'Ik ga met de fiets naar school.',
    };
    expect(validateAnswer(withOptional, 'ik ga de fiets naar school').status).toBe('correct');
  });
});

describe('validateAnswer choice and tokens', () => {
  it('checks the chosen index', () => {
    const choice = { mode: 'choice' as const, options: ['de', 'het'], correct: 1 };
    expect(validateAnswer(choice, 1).status).toBe('correct');
    expect(validateAnswer(choice, 0).status).toBe('incorrect');
  });

  it('ignores punctuation and casing for token answers', () => {
    const tokens = {
      mode: 'tokens' as const,
      tokens: ['ik', 'ga', 'naar', 'school'],
      solution: 'Ik ga naar school.',
    };
    expect(validateAnswer(tokens, ['ik', 'ga', 'naar', 'school']).status).toBe('correct');
    expect(validateAnswer(tokens, ['ga', 'ik', 'naar', 'school']).status).toBe('incorrect');
  });

  it('accepts alternative orderings', () => {
    const tokens = {
      mode: 'tokens' as const,
      tokens: ['ik', 'ga', 'naar', 'school'],
      solution: 'Ik ga naar school.',
      accept: ['Naar school ga ik.'],
    };
    expect(validateAnswer(tokens, ['naar', 'school', 'ga', 'ik']).status).toBe('correct');
  });
});

describe('validateAnswer free mode', () => {
  const spec = {
    mode: 'free' as const,
    accept: ['Mag ik een koffie alstublieft'],
    keywords: ['koffie'],
    sample: 'Mag ik een koffie, alstublieft?',
  };

  it('accepts a known phrasing', () => {
    expect(validateAnswer(spec, 'mag ik een koffie alstublieft').status).toBe('correct');
  });

  it('sends a keyword-complete sentence to review', () => {
    const result = validateAnswer(spec, 'Ik wil graag een koffie');
    expect(result.status).toBe('review');
  });

  it('accepts a structurally different sentence when every keyword is present', () => {
    const result = validateAnswer(spec, 'Sorry, een koffie voor mij graag');
    expect(result.status).toBe('review');
  });

  it('marks a sentence without the keyword incorrect', () => {
    const result = validateAnswer(spec, 'Ik wil graag een thee');
    expect(result.status).toBe('incorrect');
    expect(result.reason).toContain('Missing key word');
  });
});

describe('tokenizeSentence', () => {
  it('strips punctuation and splits on whitespace', () => {
    expect(tokenizeSentence('Ik ga morgen naar school.')).toEqual([
      'Ik',
      'ga',
      'morgen',
      'naar',
      'school',
    ]);
  });
});
