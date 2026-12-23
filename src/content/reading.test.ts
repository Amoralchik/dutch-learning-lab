import { describe, expect, it } from 'vitest';
import { vocabularyById } from './index';
import { readingTexts } from './reading';
import { bareWord, lookupWord } from '../lib/glossary';
import { passageExercises, poolFor } from '../engine/exercises';
import { answerDisplay } from '../lib/validation';

describe('reading texts', () => {
  it('has a meaning for every word that can be tapped', () => {
    const names = new Set(readingTexts.flatMap((text) => text.lines.map((line) => line.speaker?.toLowerCase())).filter(Boolean));
    const people = new Set(['sara', 'utrecht', 'tom', 'eva', 'karim', 'noor', ...names]);
    const missing = readingTexts.flatMap((text) =>
      text.lines.flatMap((line) =>
        line.nl.split(' ').filter((token) => bareWord(token) && !people.has(bareWord(token)) && !lookupWord(token, text)).map((token) => `${text.id}: ${token}`),
      ),
    );
    expect(missing).toEqual([]);
  });

  it('has usable questions about known words', () => {
    for (const text of readingTexts) {
      expect(text.questions.length, text.id).toBeGreaterThanOrEqual(3);
      for (const question of text.questions) {
        expect(question.options, question.question).toContain(question.answer);
        expect(new Set(question.options).size).toBe(question.options.length);
        expect(question.vocabIds.filter((id) => !vocabularyById.has(id)), question.question).toEqual([]);
      }
    }
  });

  it('becomes reading and listening exercises that keep the text hidden while listening', () => {
    const text = readingTexts[0]!;
    const read = passageExercises(text, 'read');
    const listen = passageExercises(text, 'listen');
    expect(read.map((entry) => answerDisplay(entry.answer))).toEqual(text.questions.map((entry) => entry.answer));
    expect(read.every((entry) => entry.passageId === text.id)).toBe(true);
    expect(listen.every((entry) => !entry.passageId && entry.audio)).toBe(true);
    expect(poolFor('reading')).toHaveLength(readingTexts.length * 3);
  });
});
