import { describe, expect, it } from 'vitest';
import { vocabularyById } from './index';
import { classroomDrill, participlePatterns, perfectumSentences, specialVerbIds } from './lessons';
import { allExercises, classroomDrillExercises } from '../engine/exercises';
import { buildListSession } from '../engine/listPractice';
import { answerDisplay, validateAnswer } from '../lib/validation';

const participle = (id: string) => vocabularyById.get(id)!.verb!.perfect.split(' ')[1]!;
const byId = (id: string) => allExercises().find((exercise) => exercise.id === id)!;

describe('special verbs', () => {
  it('lists 54 verbs once, all with conjugation tables', () => {
    expect(specialVerbIds).toHaveLength(54);
    expect(new Set(specialVerbIds).size).toBe(54);
    for (const id of specialVerbIds) expect(vocabularyById.get(id)?.verb, id).toBeDefined();
  });

  it('groups verbs under a pattern their participle really follows', () => {
    const swaps: Record<string, [string, string]> = {
      'ij-e': ['ij', 'e'],
      'ie-o': ['ie', 'o'],
      'i-o': ['i', 'o'],
      'e-o': ['e', 'o'],
    };
    for (const pattern of participlePatterns) {
      for (const id of pattern.verbIds) {
        const form = participle(id);
        if (pattern.id === 'ge-infinitive') expect(form, id).toBe(`ge${id}`);
        if (pattern.id === 'ocht-acht') expect(form, id).toMatch(/(ocht|acht)$/);
        const swap = swaps[pattern.id];
        if (swap) {
          // The stressed vowel is the last one before -en.
          const at = id.slice(0, -2).lastIndexOf(swap[0]);
          const changed = id.slice(0, at) + swap[1] + id.slice(at + swap[0].length);
          expect([changed, `ge${changed}`], id).toContain(form);
        }
      }
    }
  });

  it('has one sentence per verb, built from the conjugation table', () => {
    expect(perfectumSentences.map((seed) => seed.verbId).sort()).toEqual(specialVerbIds);
    const aux = { hebben: /\b(heb|heeft|hebben)\b/, zijn: /\b(ben|is|zijn)\b/ };
    for (const seed of perfectumSentences) {
      const verb = vocabularyById.get(seed.verbId)!.verb!;
      expect(seed.perfect.endsWith(` ${participle(seed.verbId)}.`), seed.verbId).toBe(true);
      const allowed = [verb.auxiliary, verb.auxiliaryAlso].filter((entry) => entry !== undefined);
      expect(allowed.some((entry) => aux[entry].test(seed.perfect)), seed.verbId).toBe(true);
      const exercise = byId(`tense:sentence:${seed.verbId}`);
      expect(validateAnswer(exercise.answer, seed.perfect).status, seed.verbId).toBe('correct');
      expect(validateAnswer(exercise.answer, seed.present).status, seed.verbId).not.toBe('correct');
    }
  });

  it('trains the whole list with sentences', () => {
    const session = buildListSession({ wordIds: specialVerbIds, practice: 'perfectum-sentences', seed: 1 });
    expect(session).toHaveLength(54);
  });
});

describe('auxiliaries', () => {
  it('accepts both where both are correct, and only one elsewhere', () => {
    const lopen = byId('tense:perfect:lopen:ik').answer;
    expect(validateAnswer(lopen, 'ik heb gelopen').status).toBe('correct');
    expect(validateAnswer(lopen, 'ik ben gelopen').status).toBe('correct');
    expect(validateAnswer(byId('tense:perfect:vallen:ik').answer, 'ik heb gevallen').status).toBe('incorrect');
  });

  it('accepts u hebt and u heeft', () => {
    const answer = byId('tense:perfect:werken:u').answer;
    expect(validateAnswer(answer, 'u hebt gewerkt').status).toBe('correct');
    expect(validateAnswer(answer, 'u heeft gewerkt').status).toBe('correct');
  });

  it('only calls real prefixes inseparable', () => {
    expect(byId('tense:participle:geven').hints.grammar).not.toContain('Inseparable');
    expect(byId('tense:participle:bellen').hints.grammar).not.toContain('Inseparable');
    expect(byId('tense:participle:gebruiken').hints.grammar).toContain('Inseparable');
    expect(byId('tense:participle:verkopen').hints.grammar).toContain('Inseparable');
  });
});

describe('classroom drill', () => {
  it('keeps every verb, person and the original order', () => {
    const exercises = classroomDrillExercises();
    expect(exercises.map((exercise) => exercise.id)).toEqual(
      classroomDrill.map(({ verbId, pronoun }) => `tense:perfect:${verbId}:${pronoun}`),
    );
    const answers = exercises.map((exercise) => answerDisplay(exercise.answer));
    expect(answers).toHaveLength(26);
    expect(answers[0]).toBe('Zij hebben gewandeld.');
    expect(answers[12]).toBe('Wij hebben opgeruimd.');
    expect(answers[14]).toBe('Zij zijn opgestapt.');
    expect(answers[17]).toBe('U bent gebleven.');
  });
});
