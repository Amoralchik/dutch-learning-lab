import { describe, expect, it } from 'vitest';
import { curriculumModules, curriculumRules, exerciseDefs, moduleById, reviewItems, ruleById, stages } from '.';
import { specialVerbList, perfectumTable, printedPatterns } from './workbook';
import { vocabularyById } from '..';
import { allFormats, buildCurriculumSession, curriculumExercises, filterCurriculum } from '../../engine/curriculum';
import { validateAnswer } from '../../lib/validation';
import { allExercises } from '../../engine/exercises';
import type { AnswerSpec } from '../types';

function canonicalInput(spec: AnswerSpec): string | number | string[] {
  switch (spec.mode) {
    case 'text':
      return spec.accept[0]!;
    case 'choice':
      return spec.correct;
    case 'tokens':
      return spec.solution.replace(/[.,!?]/g, '').split(/\s+/);
    case 'match':
      return spec.pairs.map(String);
    case 'sort':
      return spec.solution.map(String);
    case 'free':
      return spec.accept[0]!;
  }
}

describe('curriculum structure', () => {
  it('has the eight requested modules spread over five stages', () => {
    expect(curriculumModules.map((module) => module.id)).toEqual([
      'perfectum', 'family', 'comparison', 'house', 'prepositions', 'articles', 'modals', 'negation-weather',
    ]);
    for (const stage of stages) {
      expect(curriculumModules.some((module) => module.stage === stage.id)).toBe(true);
    }
  });

  it('gives every module objectives, topics, a learning path and rules', () => {
    for (const module of curriculumModules) {
      expect(module.objectives.length).toBeGreaterThanOrEqual(3);
      expect(module.topics.length).toBeGreaterThan(0);
      expect(module.path.length).toBeGreaterThanOrEqual(3);
      for (const topic of module.topics) {
        for (const ruleId of topic.ruleIds) expect(ruleById.get(ruleId)?.moduleId).toBe(module.id);
        for (const vocabId of topic.vocabIds) expect(vocabularyById.has(vocabId), `${module.id}: ${vocabId}`).toBe(true);
      }
    }
  });

  it('gives every rule a full explanation', () => {
    for (const rule of curriculumRules) {
      const e = rule.explanation;
      expect(e.rule.length, rule.id).toBeGreaterThan(20);
      expect(e.whenToUse.length).toBeGreaterThan(10);
      expect(e.howToConstruct.length).toBeGreaterThan(0);
      expect(e.examples.length).toBeGreaterThan(0);
      expect(e.commonMistakes.length).toBeGreaterThan(0);
      for (const related of e.relatedRuleIds) expect(ruleById.has(related), `${rule.id} → ${related}`).toBe(true);
    }
  });
});

describe('exercise definitions', () => {
  it('have unique ids and valid references', () => {
    const ids = new Set<string>();
    for (const def of exerciseDefs) {
      expect(ids.has(def.id), def.id).toBe(false);
      ids.add(def.id);
      const module = moduleById.get(def.moduleId)!;
      const rule = ruleById.get(def.ruleId);
      expect(rule, def.id).toBeDefined();
      expect(rule!.moduleId, def.id).toBe(def.moduleId);
      expect(module.topics.some((topic) => topic.id === def.topicId), def.id).toBe(true);
      expect(module.path.some((step) => step.id === def.stepId), def.id).toBe(true);
    }
  });

  it('are solvable with their own answer key', () => {
    for (const exercise of curriculumExercises()) {
      const result = validateAnswer(exercise.answer, canonicalInput(exercise.answer));
      expect(result.status === 'correct' || (exercise.answer.mode === 'free' && result.status === 'review'), exercise.id).toBe(true);
    }
  });

  it('build well-formed choice, match, sort and token answers', () => {
    for (const exercise of curriculumExercises()) {
      const spec = exercise.answer;
      if (spec.mode === 'choice') {
        expect(spec.correct, exercise.id).toBeGreaterThanOrEqual(0);
        expect(new Set(spec.options).size, exercise.id).toBe(spec.options.length);
      }
      if (spec.mode === 'match') {
        expect(new Set(spec.pairs).size, exercise.id).toBe(spec.left.length);
        expect(spec.right.length).toBe(spec.left.length);
      }
      if (spec.mode === 'sort') {
        expect(spec.solution.every((bucket) => bucket >= 0 && bucket < spec.buckets.length), exercise.id).toBe(true);
        expect(spec.items.length).toBe(spec.solution.length);
      }
      if (spec.mode === 'tokens') {
        const bank = [...spec.tokens];
        for (const word of spec.solution.replace(/[.,!?]/g, '').split(/\s+/)) {
          const index = bank.indexOf(word);
          expect(index, `${exercise.id}: ${word}`).toBeGreaterThanOrEqual(0);
          bank.splice(index, 1);
        }
      }
    }
  });

  it('rejects a wrong arrangement for match and sort', () => {
    const sortExercise = curriculumExercises().find((exercise) => exercise.answer.mode === 'sort')!;
    const spec = sortExercise.answer as Extract<AnswerSpec, { mode: 'sort' }>;
    const wrong = spec.solution.map((bucket) => String((bucket + 1) % spec.buckets.length));
    expect(validateAnswer(spec, wrong).status).toBe('incorrect');
  });

  it('uses all twelve exercise formats', () => {
    const used = new Set(curriculumExercises().map((exercise) => exercise.curriculum!.format));
    for (const format of allFormats) expect(used.has(format), format).toBe(true);
  });

  it('gives every module at least three difficulty levels and several formats', () => {
    for (const module of curriculumModules) {
      const exercises = filterCurriculum({ moduleId: module.id });
      expect(exercises.length, module.id).toBeGreaterThanOrEqual(20);
      expect(new Set(exercises.map((exercise) => exercise.curriculum!.difficulty)).size, module.id).toBe(3);
      expect(new Set(exercises.map((exercise) => exercise.curriculum!.format)).size, module.id).toBeGreaterThanOrEqual(6);
      for (const step of module.path) {
        expect(filterCurriculum({ moduleId: module.id, stepId: step.id }).length, `${module.id}/${step.id}`).toBeGreaterThan(0);
      }
    }
  });

  it('is part of the global exercise pool (review, mistakes)', () => {
    const ids = new Set(allExercises().map((exercise) => exercise.id));
    expect(curriculumExercises().every((exercise) => ids.has(exercise.id))).toBe(true);
  });

  it('builds progressive path sessions', () => {
    const session = buildCurriculumSession({ moduleId: 'perfectum', limit: 12, seed: 1, progressive: true });
    expect(session).toHaveLength(12);
    const order = ['infinitief', 'participium', 'hulpwerkwoord', 'zin'];
    const steps = session.map((exercise) => order.indexOf(exercise.curriculum!.stepId));
    expect([...steps].sort((a, b) => a - b)).toEqual(steps);
  });
});

describe('workbook transcription', () => {
  it('keeps the 54 special verbs in printed order', () => {
    expect(specialVerbList).toHaveLength(54);
    expect(specialVerbList.map((entry) => entry.nr)).toEqual(Array.from({ length: 54 }, (_, index) => index + 1));
  });

  it('only lists printed pattern verbs that are on the special-verb list', () => {
    const list = new Set(specialVerbList.map((entry) => entry.infinitive));
    for (const pattern of printedPatterns) for (const verb of pattern.verbs) expect(list.has(verb), verb).toBe(true);
  });

  it('derives perfectum-table blanks from the printed columns', () => {
    for (const row of perfectumTable) {
      const entry = specialVerbList.find((verb) => verb.infinitive === row.infinitive)!;
      expect(row.participle).toBe(entry.participle);
      expect(row.blanks[1]).toBe(entry.participle);
      expect(entry.auxiliary).toContain(row.auxiliary);
      expect(row.perfectumFrame.split('___')).toHaveLength(3);
    }
  });

  it('marks workbook exercises as workbook and everything else as generated', () => {
    const workbookCount = curriculumExercises().filter((exercise) => exercise.curriculum!.origin === 'workbook').length;
    expect(workbookCount).toBeGreaterThan(80);
    for (const exercise of curriculumExercises()) {
      if (exercise.curriculum!.moduleId !== 'perfectum') expect(exercise.curriculum!.origin, exercise.id).toBe('generated');
    }
  });

  it('logs review items for unclear handwriting and missing pages', () => {
    expect(reviewItems.some((item) => item.id === 'rv-table-19')).toBe(true);
    expect(reviewItems.filter((item) => item.kind === 'missing-source').length).toBeGreaterThanOrEqual(7);
  });
});
