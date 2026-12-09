import { describe, expect, it } from 'vitest';
import { outstandingMistakeIds } from './stats';
import type { AttemptEvent } from './progress';

function event(exerciseId: string, at: number, firstTryCorrect: boolean): AttemptEvent {
  return {
    id: `${exerciseId}-${at}`,
    at,
    kind: 'visual',
    exerciseId,
    level: 'A1',
    vocabIds: [],
    assistance: 0,
    revealed: false,
    firstTryCorrect,
    solved: firstTryCorrect,
    selfAssessed: false,
    attempts: 1,
    points: firstTryCorrect ? 100 : 0,
    elapsedMs: 1000,
    answer: '',
    expected: '',
  };
}

describe('outstandingMistakeIds', () => {
  it('keeps exercises whose latest attempt was wrong, newest first', () => {
    const ids = outstandingMistakeIds([
      event('a', 1, false),
      event('b', 2, false),
      event('a', 3, true),
      event('c', 4, true),
      event('d', 5, false),
    ]);
    expect(ids).toEqual(['d', 'b']);
  });

  it('brings an exercise back after a new mistake', () => {
    expect(outstandingMistakeIds([event('a', 1, true), event('a', 2, false)])).toEqual(['a']);
  });
});
