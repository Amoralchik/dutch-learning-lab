import { describe, expect, it } from 'vitest';
import {
  createCard,
  isDue,
  masteryOf,
  masteryScore,
  qualityFor,
  reviewCard,
  scoreAnswer,
} from './progress';
import { dayKey, addDays } from './utils';

const NOW = new Date('2024-05-01T10:00:00').getTime();

describe('scoring', () => {
  it('caps points by the assistance actually used', () => {
    expect(scoreAnswer({ correct: true, revealed: false, assistance: 0 })).toBe(100);
    expect(scoreAnswer({ correct: true, revealed: false, assistance: 1 })).toBe(80);
    expect(scoreAnswer({ correct: true, revealed: false, assistance: 2 })).toBe(60);
    expect(scoreAnswer({ correct: true, revealed: false, assistance: 3 })).toBe(60);
  });

  it('awards nothing for a wrong or revealed answer', () => {
    expect(scoreAnswer({ correct: false, revealed: false, assistance: 0 })).toBe(0);
    expect(scoreAnswer({ correct: true, revealed: true, assistance: 0 })).toBe(0);
  });

  it('maps attempts to SM-2 quality', () => {
    expect(qualityFor({ firstTryCorrect: true, solved: true, assistance: 0, revealed: false })).toBe(5);
    expect(qualityFor({ firstTryCorrect: true, solved: true, assistance: 1, revealed: false })).toBe(4);
    expect(qualityFor({ firstTryCorrect: true, solved: true, assistance: 3, revealed: false })).toBe(3);
    expect(qualityFor({ firstTryCorrect: false, solved: true, assistance: 0, revealed: false })).toBe(2);
    expect(qualityFor({ firstTryCorrect: false, solved: false, assistance: 0, revealed: true })).toBe(0);
  });
});

describe('spaced repetition', () => {
  it('starts new and due today', () => {
    const card = createCard('huis', 'vocab', NOW);
    expect(card.due).toBe(dayKey(NOW));
    expect(isDue(card, NOW)).toBe(true);
    expect(masteryOf(card)).toBe('new');
  });

  it('schedules the first success for tomorrow', () => {
    const card = reviewCard(createCard('huis', 'vocab', NOW), 5, NOW);
    expect(card.intervalDays).toBe(1);
    expect(card.due).toBe(dayKey(addDays(NOW, 1)));
    expect(card.reps).toBe(1);
    expect(isDue(card, NOW)).toBe(false);
  });

  it('grows intervals 1 → 3 → interval × ease', () => {
    let card = createCard('huis', 'vocab', NOW);
    card = reviewCard(card, 5, NOW);
    card = reviewCard(card, 5, NOW);
    expect(card.intervalDays).toBe(3);
    card = reviewCard(card, 5, NOW);
    expect(card.intervalDays).toBe(Math.max(3, Math.round(3 * card.ease)));
  });

  it('resets repetitions and lowers ease after a lapse', () => {
    let card = createCard('huis', 'vocab', NOW);
    card = reviewCard(card, 5, NOW);
    card = reviewCard(card, 5, NOW);
    const easeBefore = card.ease;
    const lapsed = reviewCard(card, 1, NOW);
    expect(lapsed.reps).toBe(0);
    expect(lapsed.lapses).toBe(1);
    expect(lapsed.intervalDays).toBe(1);
    expect(lapsed.ease).toBeLessThan(easeBefore);
    expect(lapsed.due).toBe(dayKey(addDays(NOW, 1)));
  });

  it('never lets ease fall below 1.3', () => {
    let card = createCard('huis', 'vocab', NOW);
    for (let index = 0; index < 20; index += 1) card = reviewCard(card, 0, NOW);
    expect(card.ease).toBe(1.3);
  });

  it('only reports mastery after repeated stable reviews', () => {
    let card = createCard('huis', 'vocab', NOW);
    card = reviewCard(card, 5, NOW);
    expect(masteryOf(card)).toBe('learning');
    card = reviewCard(card, 5, NOW);
    expect(masteryOf(card)).toBe('practicing');
    for (let index = 0; index < 4; index += 1) card = reviewCard(card, 5, NOW);
    expect(['familiar', 'mastered']).toContain(masteryOf(card));
    expect(masteryScore(card)).toBeGreaterThan(50);
  });
});
