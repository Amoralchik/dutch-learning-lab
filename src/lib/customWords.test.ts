import { afterEach, describe, expect, it } from 'vitest';
import { allVocabulary, setCustomVocabulary, vocabularyById } from '../content';
import { allExercises, poolFor } from '../engine/exercises';
import { buildListSession, exercisesForWord, practiceTypeById } from '../engine/listPractice';
import { validateAnswer } from './validation';
import { findExisting, normalizeDraft, parseWordLines, sanitizeCustomWords, toVocabularyItem, type CustomWord } from './customWords';

const noun: CustomWord = { id: 'own_1', createdAt: 1, lemma: 'verzekering', english: 'insurance', type: 'noun', article: 'de', plural: 'verzekeringen' };
const verb: CustomWord = { id: 'own_2', createdAt: 1, lemma: 'solliciteren', english: 'to apply for a job', type: 'verb', example: 'Ik solliciteer morgen.', exampleEnglish: 'I am applying tomorrow.' };

afterEach(() => setCustomVocabulary([]));

describe('pasted notes', () => {
  it('reads the usual separators and list markers', () => {
    const text = ['het raam - the window', '1. de verzekering = insurance', 'solliciteren\tto apply', '• tot ziens: goodbye', 'zo-zo; so-so'].join('\n');
    expect(parseWordLines(text).map(({ draft }) => [draft?.article, draft?.lemma, draft?.english, draft?.type])).toEqual([
      ['het', 'raam', 'the window', 'noun'],
      ['de', 'verzekering', 'insurance', 'noun'],
      [undefined, 'solliciteren', 'to apply', 'verb'],
      [undefined, 'tot ziens', 'goodbye', 'expression'],
      [undefined, 'zo-zo', 'so-so', 'expression'],
    ]);
  });

  it('reports lines it cannot read instead of guessing', () => {
    expect(parseWordLines('zomaar een woord\n\n').map(({ line, draft }) => [line, draft])).toEqual([['zomaar een woord', null]]);
  });

  it('recognises words that are already in the library', () => {
    expect(findExisting(normalizeDraft({ lemma: 'het huis', english: 'house', type: 'noun' })!, allVocabulary)?.id).toBe('huis');
    expect(findExisting(normalizeDraft({ lemma: 'de verzekering', english: 'insurance', type: 'noun' })!, allVocabulary)).toBeUndefined();
  });
});

describe('own words', () => {
  it('needs Dutch, English and, for nouns, an article', () => {
    expect(normalizeDraft({ lemma: 'fiets', english: 'bike', type: 'noun' })).toBeNull();
    expect(normalizeDraft({ lemma: ' ', english: 'bike', type: 'verb' })).toBeNull();
    expect(normalizeDraft({ lemma: 'Het  huis', english: 'house', type: 'noun' })).toMatchObject({ article: 'het', lemma: 'huis' });
  });

  it('drops damaged entries from a backup', () => {
    expect(sanitizeCustomWords([noun, null, { id: 'x' }, noun, 5])).toEqual([{ ...noun, example: undefined, exampleEnglish: undefined }]);
    expect(sanitizeCustomWords('nope')).toEqual([]);
  });

  it('become exercises at once and disappear again', () => {
    const before = allExercises().length;
    setCustomVocabulary([noun, verb].map(toVocabularyItem));
    const ids = allExercises().map((exercise) => exercise.id);
    expect(ids).toEqual(expect.arrayContaining(['visual:own_1', 'article:own_1', 'plural:own_1', 'listening:word:own_1', 'listening:meaning:own_2']));
    // No example sentence: nothing to ask the meaning of.
    expect(ids).not.toContain('listening:meaning:own_1');
    const typed = poolFor('visual').find((exercise) => exercise.id === 'visual:own_1')!;
    expect(typed.question).toBe('insurance');
    expect(validateAnswer(typed.answer, 'verzekering').status).toBe('correct');
    expect(validateAnswer(typed.answer, 'het verzekering').status).toBe('incorrect');
    expect(exercisesForWord('own_1', practiceTypeById('article')!)).toHaveLength(1);
    expect(buildListSession({ wordIds: ['own_1', 'own_2'], practice: 'mixed', seed: 1 })).toHaveLength(2);

    setCustomVocabulary([]);
    expect(allExercises()).toHaveLength(before);
    expect(vocabularyById.has('own_1')).toBe(false);
    expect(exercisesForWord('own_1', practiceTypeById('article')!)).toHaveLength(0);
  });
});
