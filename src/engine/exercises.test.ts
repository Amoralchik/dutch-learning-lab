import { describe, expect, it } from 'vitest';
import type { Exercise, ExerciseKind } from '../content/types';
import { grammarById, vocabularyById } from '../content';
import {
  allExercises,
  buildLessonSession,
  buildReviewSession,
  gamePool,
  pluralPool,
  poolFor,
} from './exercises';
import { answerDisplay, tokenizeSentence, validateAnswer } from '../lib/validation';

const kinds: ExerciseKind[] = [
  'visual',
  'next-step',
  'verb',
  'adjective',
  'tense',
  'family',
  'sentence',
  'article',
  'listening',
  'translation',
  'situation',
];

function assertExerciseIntegrity(exercise: Exercise) {
  expect(exercise.id, 'exercise id').toBeTruthy();
  expect(exercise.prompt.length, exercise.id).toBeGreaterThan(5);
  expect(exercise.vocabIds.length, exercise.id).toBeGreaterThan(0);
  for (const vocabId of exercise.vocabIds) {
    expect(vocabularyById.has(vocabId), `${exercise.id}: unknown vocab ${vocabId}`).toBe(true);
  }
  if (exercise.topicId) {
    expect(grammarById.has(exercise.topicId), `${exercise.id}: unknown topic`).toBe(true);
  }
  const display = answerDisplay(exercise.answer);
  expect(display.length, exercise.id).toBeGreaterThan(0);

  if (exercise.answer.mode === 'choice') {
    expect(exercise.answer.options.length, exercise.id).toBeGreaterThanOrEqual(2);
    expect(new Set(exercise.answer.options).size, exercise.id).toBe(exercise.answer.options.length);
    expect(exercise.answer.correct, exercise.id).toBeGreaterThanOrEqual(0);
    expect(exercise.answer.correct, exercise.id).toBeLessThan(exercise.answer.options.length);
    expect(validateAnswer(exercise.answer, exercise.answer.correct).status, exercise.id).toBe('correct');
  }

  if (exercise.answer.mode === 'text' || exercise.answer.mode === 'free') {
    const status = validateAnswer(exercise.answer, display).status;
    expect(status, `${exercise.id}: display answer rejected`).toBe('correct');
  }

  if (exercise.answer.mode === 'tokens') {
    const solutionTokens = tokenizeSentence(exercise.answer.solution);
    expect([...exercise.answer.tokens].sort(), exercise.id).toEqual([...solutionTokens].sort());
    expect(validateAnswer(exercise.answer, solutionTokens).status, exercise.id).toBe('correct');
  }
}

describe('exercise engine', () => {
  it('generates a non-empty pool for every game', () => {
    for (const kind of kinds) {
      const pool = poolFor(kind);
      expect(pool.length, kind).toBeGreaterThan(1);
      pool.slice(0, 50).forEach(assertExerciseIntegrity);
    }
  });

  it('produces unique ids across every pool', () => {
    const ids = allExercises().map((exercise) => exercise.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('keeps plural drills out of the article game but available to grammar', () => {
    const articleIds = new Set(poolFor('article').map((exercise) => exercise.id));
    const plurals = pluralPool();
    expect(plurals.length).toBeGreaterThan(20);
    for (const exercise of plurals) {
      expect(articleIds.has(exercise.id)).toBe(false);
      assertExerciseIntegrity(exercise);
    }
  });

  it('respects the level filter', () => {
    const a1 = gamePool('visual', { level: 'A1', limit: 1000 });
    expect(a1.length).toBeGreaterThan(0);
    expect(a1.every((exercise) => exercise.level === 'A1')).toBe(true);

    const a2 = gamePool('visual', { level: 'A2', limit: 1000 });
    expect(a2.length).toBeGreaterThan(a1.length);
  });

  it('keeps every exercise it selects unique', () => {
    const selected = gamePool('verb', { limit: 20 });
    const ids = selected.map((exercise) => exercise.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(selected.length).toBeLessThanOrEqual(20);
  });

  it('builds a lesson with one exercise per kind where possible', () => {
    const lesson = buildLessonSession({ limit: 10, level: 'A1' });
    expect(lesson).toHaveLength(10);
    expect(new Set(lesson.map((exercise) => exercise.id)).size).toBe(lesson.length);
  });

  it('builds an empty-schedule review from new material', () => {
    const review = buildReviewSession({ srs: {}, limit: 8, level: 'A1' });
    expect(review.length).toBeGreaterThan(0);
    review.forEach(assertExerciseIntegrity);
  });
});
