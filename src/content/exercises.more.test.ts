import { describe, expect, it } from 'vitest';
import { grammarById, vocabularyById } from './index';
import { moreScenarioSeeds, moreSentenceSeeds, moreSituationSeeds, moreTranslationSeeds } from './exercises.more';
import { moreGrammarTopics } from './grammar.more';
import { grammarPool, poolFor } from '../engine/exercises';
import { tokenizeSentence, validateAnswer } from '../lib/validation';

describe('second batch of sentence practice', () => {
  it('links every seed to known words and topics', () => {
    const problems = [...moreSentenceSeeds, ...moreTranslationSeeds, ...moreScenarioSeeds, ...moreSituationSeeds].flatMap(
      (seed) => [
        ...(seed.vocabIds ?? []).filter((id) => !vocabularyById.has(id)).map((id) => `${seed.id} -> ${id}`),
        ...(seed.vocabIds?.length ? [] : [`${seed.id} has no words`]),
        ...(seed.topicId && !grammarById.has(seed.topicId) ? [`${seed.id} -> ${seed.topicId}`] : []),
      ],
    );
    expect(problems).toEqual([]);
  });

  it('uses the same words in every alternative order, and accepts it', () => {
    for (const seed of moreSentenceSeeds) {
      const exercise = poolFor('sentence').find((entry) => entry.id === `sentence:${seed.id}`)!;
      const accepted = exercise.answer.mode === 'tokens' ? exercise.answer.accept : [];
      expect(accepted, seed.id).toEqual(seed.alternatives ?? []);
      for (const alternative of seed.alternatives ?? []) {
        expect(validateAnswer(exercise.answer, tokenizeSentence(alternative)).status, alternative).toBe('correct');
      }
    }
  });

  it('accepts every listed translation and every situation sample', () => {
    for (const kind of ['translation', 'situation'] as const) {
      for (const exercise of poolFor(kind)) {
        if (exercise.answer.mode !== 'text' && exercise.answer.mode !== 'free') continue;
        for (const answer of exercise.answer.accept) {
          expect(validateAnswer(exercise.answer, answer).status, `${exercise.id}: ${answer}`).toBe('correct');
        }
      }
    }
  });

  it('keeps the keywords of a situation inside its own sample', () => {
    for (const seed of moreSituationSeeds) {
      const words = tokenizeSentence(seed.sample.toLowerCase());
      for (const keyword of seed.keywords) expect(words, seed.id).toContain(keyword);
    }
  });

  it('gives every new grammar topic at least eight exercises', () => {
    for (const topic of moreGrammarTopics) expect(grammarPool(topic.id).length, topic.id).toBeGreaterThanOrEqual(8);
  });
});

describe('listening for meaning', () => {
  it('offers whole sentences as wrong options, not single words', () => {
    for (const exercise of poolFor('listening').filter((entry) => entry.id.startsWith('listening:meaning:'))) {
      if (exercise.answer.mode !== 'choice') continue;
      for (const option of exercise.answer.options) expect(option.length, exercise.id).toBeGreaterThan(4);
      expect(new Set(exercise.answer.options).size, exercise.id).toBe(4);
    }
  });
});
