import { describe, expect, it } from 'vitest';
import {
  createCard,
  isDue,
  masteryOf,
  masteryScore,
  qualityFor,
  rebuildCards,
  reviewCard,
  scoreAnswer,
  type AttemptEvent,
  type SrsCard,
} from './progress';
import { dayKey, addDays } from './utils';

const NOW = new Date('2024-05-01T10:00:00').getTime();

/** Reviews the card on the day it is due. */
function reviewWhenDue(card: SrsCard, quality: number): SrsCard {
  return reviewCard(card, quality, new Date(`${card.due}T10:00:00`).getTime());
}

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
    card = reviewWhenDue(card, 5);
    card = reviewWhenDue(card, 5);
    expect(card.intervalDays).toBe(3);
    card = reviewWhenDue(card, 5);
    expect(card.intervalDays).toBe(Math.max(3, Math.round(3 * card.ease)));
  });

  it('resets repetitions and lowers ease after a lapse', () => {
    let card = createCard('huis', 'vocab', NOW);
    card = reviewCard(card, 5, NOW);
    card = reviewWhenDue(card, 5);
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
    for (let index = 0; index < 20; index += 1) card = reviewWhenDue(card, 0);
    expect(card.ease).toBe(1.3);
  });

  it('only reports mastery after repeated stable reviews', () => {
    let card = createCard('huis', 'vocab', NOW);
    card = reviewWhenDue(card, 5);
    expect(masteryOf(card)).toBe('learning');
    card = reviewWhenDue(card, 5);
    expect(masteryOf(card)).toBe('practicing');
    for (let index = 0; index < 4; index += 1) card = reviewWhenDue(card, 5);
    expect(masteryOf(card)).toBe('mastered');
    expect(masteryScore(card)).toBeGreaterThan(50);
  });

  it('counts early practice without growing the schedule', () => {
    const first = reviewCard(createCard('huis', 'vocab', NOW), 4, NOW);
    let card = first;
    for (let index = 0; index < 9; index += 1) card = reviewCard(card, 5, NOW);
    expect(card).toEqual({ ...first, totalReviews: 10, correct: 10 });
    expect(masteryOf(card)).toBe('learning');
  });

  it('counts repeated mistakes before the next review as one lapse', () => {
    const first = reviewCard(createCard('huis', 'vocab', NOW), 0, NOW);
    let card = reviewCard(first, 0, NOW);
    card = reviewCard(card, 0, NOW);
    expect(card).toEqual({ ...first, totalReviews: 3, wrong: 3 });
    // Getting it right straight after the mistake does not cancel tomorrow's review.
    expect(reviewCard(card, 5, NOW).due).toBe(first.due);
    expect(reviewWhenDue(card, 0).lapses).toBe(2);
  });

  it('still resets a card on a mistake made before it is due', () => {
    let card = reviewCard(createCard('huis', 'vocab', NOW), 5, NOW);
    card = reviewWhenDue(card, 5);
    const lapsed = reviewCard(card, 0, addDays(NOW, 2).getTime());
    expect(lapsed.reps).toBe(0);
    expect(lapsed.lapses).toBe(1);
    expect(lapsed.due).toBe(dayKey(addDays(NOW, 3)));
  });
});

describe('recalculating cards from the answer log', () => {
  const answer = (at: number, correct: boolean): AttemptEvent => ({
    id: `att-${at}`,
    at,
    kind: 'visual',
    exerciseId: 'visual:huis',
    level: 'A1',
    vocabIds: ['huis'],
    topicId: 'de-het',
    assistance: 0,
    revealed: false,
    firstTryCorrect: correct,
    solved: correct,
    selfAssessed: false,
    attempts: 1,
    points: correct ? 100 : 0,
    elapsedMs: 1000,
    answer: '',
    expected: '',
  });
  /** What the old scheduler stored after four right answers in one sitting. */
  const inflated = (key: string, type: SrsCard['type']): SrsCard => ({
    ...createCard(key, type, NOW),
    reps: 4,
    totalReviews: 4,
    correct: 4,
    intervalDays: 22,
    ease: 2.8,
    due: dayKey(addDays(NOW, 22)),
    lastReviewed: dayKey(NOW),
  });
  const sitting = [0, 1, 2, 3].map((minute) => answer(NOW + minute * 60_000, true));

  it('undoes mastery earned in one sitting, for words and rules', () => {
    const cards = { huis: inflated('huis', 'vocab'), 'de-het': inflated('de-het', 'grammar') };
    expect(masteryOf(cards.huis)).toBe('mastered');
    const rebuilt = rebuildCards(cards, sitting);
    for (const key of ['huis', 'de-het']) {
      expect(masteryOf(rebuilt[key])).toBe('learning');
      expect(rebuilt[key]).toMatchObject({ due: dayKey(addDays(NOW, 1)), totalReviews: 4, correct: 4 });
    }
    expect(rebuilt['de-het']!.type).toBe('grammar');
  });

  it('gives the same card as answering live, including mistakes', () => {
    const log = [answer(NOW, true), answer(addDays(NOW, 1).getTime(), true), answer(addDays(NOW, 2).getTime(), false)];
    let live = createCard('huis', 'vocab', NOW);
    for (const event of log) live = reviewCard(live, event.firstTryCorrect ? 5 : 0, event.at);
    const stored = { ...inflated('huis', 'vocab'), totalReviews: 3 };
    expect(rebuildCards({ huis: stored }, log).huis).toEqual(live);
  });

  it('keeps cards whose history is no longer complete', () => {
    const cards = { huis: { ...inflated('huis', 'vocab'), totalReviews: 9 }, boom: inflated('boom', 'vocab') };
    expect(rebuildCards(cards, sitting)).toEqual(cards);
  });
});
