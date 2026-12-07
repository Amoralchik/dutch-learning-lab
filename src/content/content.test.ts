import { describe, expect, it } from 'vitest';
import { allVocabulary, grammarTopics, vocabularyById, adjectives } from './index';
import { categories } from './categories';
import { familyPeople, familyQuestions } from './familyTree';
import { scenarioSeeds, sentenceSeeds, situationSeeds, translationSeeds, verbDrillSeeds } from './exercises';
import { tenseDrills } from './tense';

const validLevels = new Set(['A1', 'A2', 'B1']);
const validTypes = new Set([
  'noun',
  'verb',
  'adjective',
  'adverb',
  'preposition',
  'expression',
  'pronoun',
  'conjunction',
  'interjection',
]);

describe('vocabulary content', () => {
  it('has unique ids', () => {
    const ids = allVocabulary.map((word) => word.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('covers every category', () => {
    for (const category of categories) {
      const count = allVocabulary.filter((word) => word.category === category.id).length;
      expect(count, `category ${category.id}`).toBeGreaterThan(6);
    }
  });

  it('has complete, coherent entries', () => {
    for (const word of allVocabulary) {
      expect(word.english.trim(), word.id).not.toBe('');
      expect(validLevels.has(word.level), word.id).toBe(true);
      expect(validTypes.has(word.type), word.id).toBe(true);
      expect(word.illustration.glyph.length, word.id).toBeGreaterThan(0);
      expect(word.example.nl.length, word.id).toBeGreaterThan(4);
      expect(word.example.en.length, word.id).toBeGreaterThan(4);
      if (word.example.focus) {
        // Separable verbs are described as "komt ... aan"; each fragment must
        // appear in the sentence, in order.
        const fragments = word.example.focus.split('...').map((part) => part.trim()).filter(Boolean);
        let cursor = 0;
        for (const fragment of fragments) {
          const index = word.example.nl.indexOf(fragment, cursor);
          expect(index, `${word.id} focus "${fragment}" missing from example`).toBeGreaterThanOrEqual(0);
          cursor = index + fragment.length;
        }
      }
      if (word.type === 'noun') {
        expect(word.article, `${word.id} needs an article`).toMatch(/^(de|het)$/);
        expect(word.dutch, `${word.id} display must include the article`).toBe(
          `${word.article} ${word.lemma}`,
        );
      }
      for (const related of word.related ?? []) {
        expect(related.length).toBeGreaterThan(0);
      }
      if (word.verb) {
        expect(word.verb.infinitive, word.id).toBe(word.lemma);
        expect(word.verb.present.hij.length, word.id).toBeGreaterThan(0);
        expect(word.verb.past.singular.length, word.id).toBeGreaterThan(0);
        expect(word.verb.perfect, word.id).toMatch(/^(heeft|is) /);
        expect(word.type, word.id).toBe('verb');
      }
    }
  });

});

describe('grammar content', () => {
  it('has unique topics with the required structure', () => {
    const ids = grammarTopics.map((topic) => topic.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const topic of grammarTopics) {
      expect(topic.title.length).toBeGreaterThan(3);
      expect(topic.summary.length).toBeGreaterThan(20);
      expect(topic.sections.length).toBeGreaterThanOrEqual(3);
      expect(topic.rules?.length).toBeGreaterThan(2);
      expect(topic.commonMistakes?.length).toBeGreaterThan(1);
      for (const section of topic.sections) {
        expect(section.heading.length).toBeGreaterThan(2);
        expect(section.body.length).toBeGreaterThan(30);
        expect(section.examples?.length).toBeGreaterThan(1);
      }
    }
  });

  it('links only to known vocabulary', () => {
    const missing = grammarTopics.flatMap((topic) =>
      (topic.relatedVocab ?? [])
        .filter((id) => !vocabularyById.has(id))
        .map((id) => `${topic.id} -> ${id}`),
    );
    expect(missing).toEqual([]);
  });
});

describe('adjectives', () => {
  it('maps every adjective to a dictionary entry and shows its forms', () => {
    for (const adjective of adjectives) {
      expect(vocabularyById.has(adjective.id), adjective.id).toBe(true);
      expect(adjective.comparative.length).toBeGreaterThan(2);
      expect(adjective.superlative.startsWith('het '), adjective.id).toBe(true);
      expect(adjective.comparativeExample.nl, adjective.id).toContain(adjective.comparative);
    }
  });
});

describe('hand-written exercise seeds', () => {
  it('keeps unique ids across seed groups', () => {
    const ids = [
      ...translationSeeds.map((seed) => seed.id),
      ...situationSeeds.map((seed) => seed.id),
      ...sentenceSeeds.map((seed) => seed.id),
      ...scenarioSeeds.map((seed) => seed.id),
      ...verbDrillSeeds.map((seed) => seed.id),
    ];
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('only references vocabulary that exists', () => {
    const groups = [
      ...translationSeeds.map((seed) => [seed.id, seed.vocabIds] as const),
      ...situationSeeds.map((seed) => [seed.id, seed.vocabIds] as const),
      ...sentenceSeeds.map((seed) => [seed.id, seed.vocabIds] as const),
      ...scenarioSeeds.map((seed) => [seed.id, seed.vocabIds] as const),
    ];
    const missing = groups.flatMap(([id, vocabIds]) =>
      (vocabIds ?? []).filter((vocabId) => !vocabularyById.has(vocabId)).map((vocabId) => `${id} -> ${vocabId}`),
    );
    expect(missing).toEqual([]);
  });

  it('keeps the family tree consistent', () => {
    for (const person of familyPeople) {
      for (const parent of person.parents) {
        expect(familyPeople.some((candidate) => candidate.id === parent), person.id).toBe(true);
      }
      if (person.spouse) {
        expect(familyPeople.some((candidate) => candidate.id === person.spouse), person.id).toBe(true);
      }
    }
    expect(familyQuestions.length).toBeGreaterThan(8);
    for (const question of familyQuestions) {
      expect(familyPeople.some((person) => person.name === question.answer)).toBe(true);
    }
  });

  it('keeps scenario options and answers aligned', () => {
    for (const scenario of scenarioSeeds) {
      expect(new Set(scenario.options).size).toBe(scenario.options.length);
      expect(scenario.options).toContain(scenario.answer);
    }
  });
});

describe('tense drills', () => {
  it('has unique ids and complete bilingual text', () => {
    const ids = tenseDrills.map((drill) => drill.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const drill of tenseDrills) {
      expect(drill.sentence.trim(), drill.id).not.toBe('');
      expect(drill.answer.trim(), drill.id).not.toBe('');
      expect(drill.english.trim(), drill.id).not.toBe('');
      expect(drill.label.trim(), drill.id).not.toBe('');
      expect(drill.grammar.trim(), drill.id).not.toBe('');
      expect(drill.explanation.trim().length, drill.id).toBeGreaterThan(30);
      expect(drill.example.length, drill.id).toBeGreaterThan(4);
      expect(['future-tense', 'perfect-tense', 'past-tense']).toContain(drill.topicId);
      expect(grammarTopics.some((topic) => topic.id === drill.topicId), drill.id).toBe(true);
    }
  });

  it('keeps choice options aligned with the answer', () => {
    for (const drill of tenseDrills) {
      if (!drill.options) continue;
      expect(new Set(drill.options).size, drill.id).toBe(drill.options.length);
      expect(drill.options, drill.id).toContain(drill.answer);
    }
  });

  it('only references vocabulary that exists', () => {
    for (const drill of tenseDrills) {
      for (const vocabId of drill.vocabIds ?? []) {
        expect(vocabularyById.has(vocabId), `${drill.id} → ${vocabId}`).toBe(true);
      }
    }
  });
});

