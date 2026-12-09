import { describe, expect, it } from 'vitest';
import { validateAnswer } from '../lib/validation';
import { allExercises, verbTransformPool } from './exercises';
import { buildListSession, MIXED_PRACTICE, practiceCoverage, practiceTypeById } from './listPractice';

function byId(id: string) {
  const exercise = verbTransformPool().find((entry) => entry.id === id);
  if (!exercise) throw new Error(`missing ${id}`);
  return exercise;
}

describe('per-verb tense transforms', () => {
  it('accepts gaan and zullen for the futurum', () => {
    const exercise = byId('tense:future:werken:ik');
    expect(exercise.question).toBe('Ik werk.');
    expect(validateAnswer(exercise.answer, 'Ik ga werken.').status).toBe('correct');
    expect(validateAnswer(exercise.answer, 'ik zal werken').status).toBe('correct');
    expect(validateAnswer(exercise.answer, 'ik ga werk').status).not.toBe('correct');
  });

  it('uses only zullen where gaan + infinitive is unnatural', () => {
    const exercise = byId('tense:future:gaan:wij');
    expect(validateAnswer(exercise.answer, 'wij zullen gaan').status).toBe('correct');
    expect(validateAnswer(exercise.answer, 'wij gaan gaan').status).not.toBe('correct');
  });

  it('picks the right auxiliary for the perfectum', () => {
    expect(validateAnswer(byId('tense:perfect:werken:jij').answer, 'Jij hebt gewerkt.').status).toBe('correct');
    expect(validateAnswer(byId('tense:perfect:aankomen:hij').answer, 'hij is aangekomen').status).toBe('correct');
    expect(validateAnswer(byId('tense:perfect:aankomen:hij').answer, 'hij heeft aangekomen').status).toBe('incorrect');
    // Close in spelling, but a wrong auxiliary is a grammar mistake, not a typo.
    const swapped = validateAnswer(byId('tense:perfect:aankomen:jij').answer, 'jij hebt aangekomen');
    expect(swapped.status).toBe('incorrect');
    expect(swapped.reason).toContain('bent');
  });

  it('uses the statement form for jij, not the inverted one', () => {
    expect(byId('tense:future:werken:jij').question).toBe('Jij werkt.');
    expect(byId('tense:perfect:zijn:jij').question).toBe('Jij bent.');
    expect(byId('tense:future:kunnen:jij').question).toBe('Jij kunt.');
    expect(byId('tense:future:opstaan:jij').question).toBe('Jij staat op.');
  });

  it('keeps separable verbs split in the present-tense prompt', () => {
    expect(byId('tense:future:opstaan:ik').question).toBe('Ik sta op.');
    expect(validateAnswer(byId('tense:future:opstaan:ik').answer, 'ik ga opstaan').status).toBe('correct');
  });

  it('has unique ids across the whole exercise bank', () => {
    const ids = allExercises().map((exercise) => exercise.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('word-list practice', () => {
  const words = ['werken', 'aankomen', 'huis', 'groot'];

  it('reports which words each practice type can train', () => {
    const coverage = Object.fromEntries(
      practiceCoverage(words).map((row) => [row.type.id, row.words]),
    );
    expect(coverage.futurum).toBe(2);
    expect(coverage.perfectum).toBe(2);
    expect(coverage.article).toBe(1);
    expect(coverage.adjectives).toBe(1);
    expect(coverage.meaning).toBe(4);
  });

  it('builds one futurum exercise per verb and skips other words', () => {
    const session = buildListSession({ wordIds: words, practice: 'futurum', seed: 7 });
    expect(session).toHaveLength(2);
    const futurum = practiceTypeById('futurum')!;
    expect(session.every((exercise) => futurum.matches(exercise))).toBe(true);
    expect(session.flatMap((exercise) => exercise.vocabIds).sort()).toEqual(['aankomen', 'werken']);
  });

  it('repeats words without repeating exercises', () => {
    const session = buildListSession({ wordIds: ['werken'], practice: 'perfectum', perWord: 3, seed: 3 });
    expect(session).toHaveLength(3);
    expect(new Set(session.map((exercise) => exercise.id)).size).toBe(3);
  });

  it('covers every word in mixed mode', () => {
    const session = buildListSession({ wordIds: words, practice: MIXED_PRACTICE, seed: 11 });
    expect(session).toHaveLength(words.length);
    for (const word of words) {
      expect(session.some((exercise) => exercise.vocabIds.includes(word))).toBe(true);
    }
  });

  it('returns nothing for an unknown practice type or an empty list', () => {
    expect(buildListSession({ wordIds: words, practice: 'nope' })).toEqual([]);
    expect(buildListSession({ wordIds: [], practice: 'futurum' })).toEqual([]);
  });
});
