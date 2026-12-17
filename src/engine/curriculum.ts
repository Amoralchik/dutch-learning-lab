/**
 * Compiles curriculum exercise definitions into the shared `Exercise` shape
 * and builds module, path-step and rule sessions from them.
 */
import type { CEFRLevel, Difficulty, Exercise, ExerciseFormat } from '../content/types';
import { vocabularyById } from '../content';
import {
  curriculumModules,
  exerciseDefs,
  moduleById,
  ruleById,
  sourceLabel,
  type ExerciseDef,
} from '../content/curriculum';
import { mulberry32, shuffle } from '../lib/utils';

export const formatLabels: Record<ExerciseFormat, string> = {
  'image-to-word': 'Image to word',
  'multiple-choice': 'Multiple choice',
  'fill-blank': 'Fill in the blank',
  'word-transformation': 'Word transformation',
  'sentence-construction': 'Sentence construction',
  'drag-drop': 'Drag and drop',
  'matching-pairs': 'Matching pairs',
  'family-tree': 'Family tree',
  'picture-comparison': 'Picture comparison',
  'verb-conjugation': 'Verb conjugation',
  'grammar-correction': 'Grammar correction',
  'contextual-production': 'Contextual production',
};

export const allFormats = Object.keys(formatLabels) as ExerciseFormat[];

export const difficultyLabels: Record<Difficulty, string> = {
  1: 'Basis',
  2: 'Gevorderd',
  3: 'Uitdaging',
};

function levelFor(def: ExerciseDef): CEFRLevel {
  return def.difficulty === 3 ? 'A2' : 'A1';
}

export function compileExercise(def: ExerciseDef): Exercise {
  const rule = ruleById.get(def.ruleId);
  const module = moduleById.get(def.moduleId);
  const ruleText = rule?.explanation;
  const sourceRef =
    def.source.type === 'workbook'
      ? `${sourceLabel(def.source)}${def.sourceItem ? ` · ${def.sourceItem}` : ''}`
      : def.source.note;

  return {
    id: def.id,
    kind: 'module',
    level: levelFor(def),
    topicId: def.ruleId,
    vocabIds: def.vocabIds.filter((id) => vocabularyById.has(id)),
    prompt: def.prompt,
    question: def.question,
    questionLanguage: def.questionLanguage,
    illustration: def.illustration,
    comparison: def.comparison,
    scene: def.scene,
    answer: def.answer,
    hints: {
      grammar: rule?.summary,
      ...def.hints,
    },
    explanation: {
      rule: ruleText?.rule,
      whenToUse: ruleText?.whenToUse,
      commonMistakes: ruleText?.commonMistakes,
      exceptions: ruleText?.exceptions?.length ? ruleText.exceptions : undefined,
      ...def.explanation,
    },
    takeaway: def.takeaway ?? (module ? `${module.title} · ${rule?.title ?? ''}` : undefined),
    curriculum: {
      moduleId: def.moduleId,
      topicId: def.topicId,
      ruleId: def.ruleId,
      stepId: def.stepId,
      format: def.format,
      difficulty: def.difficulty,
      origin: def.source.type,
      sourceRef,
      needsReview: def.needsReview,
    },
  };
}

let cache: Exercise[] | null = null;

export function curriculumExercises(): Exercise[] {
  if (!cache) cache = exerciseDefs.map(compileExercise);
  return cache;
}

let byIdCache: Map<string, Exercise> | null = null;
export function curriculumExerciseById(id: string): Exercise | undefined {
  if (!byIdCache) byIdCache = new Map(curriculumExercises().map((exercise) => [exercise.id, exercise]));
  return byIdCache.get(id);
}

export interface CurriculumFilter {
  moduleId?: string;
  stepId?: string;
  ruleId?: string;
  topicId?: string;
  format?: ExerciseFormat;
  maxDifficulty?: Difficulty;
  difficulty?: Difficulty;
  vocabId?: string;
}

export function filterCurriculum(filter: CurriculumFilter): Exercise[] {
  return curriculumExercises().filter((exercise) => {
    const meta = exercise.curriculum!;
    if (filter.moduleId && meta.moduleId !== filter.moduleId) return false;
    if (filter.stepId && meta.stepId !== filter.stepId) return false;
    if (filter.ruleId && meta.ruleId !== filter.ruleId) return false;
    if (filter.topicId && meta.topicId !== filter.topicId) return false;
    if (filter.format && meta.format !== filter.format) return false;
    if (filter.difficulty && meta.difficulty !== filter.difficulty) return false;
    if (filter.maxDifficulty && meta.difficulty > filter.maxDifficulty) return false;
    if (filter.vocabId && !exercise.vocabIds.includes(filter.vocabId)) return false;
    return true;
  });
}

export interface CurriculumSessionOptions extends CurriculumFilter {
  limit?: number;
  seed?: number;
  /** Learning-path order: easy first, and a format mix instead of a random draw. */
  progressive?: boolean;
  /** Exercise ids to put first (e.g. unsolved ones). */
  prefer?: string[];
}

/**
 * Picks a balanced session: at most a few exercises of one format in a row,
 * easier items first when `progressive` is set.
 */
export function buildCurriculumSession(options: CurriculumSessionOptions): Exercise[] {
  const { limit = 10, seed = Date.now(), progressive = false, prefer = [] } = options;
  const random = mulberry32(seed);
  const pool = filterCurriculum(options);
  if (!pool.length) return [];

  const preferred = new Set(prefer);
  const ranked = shuffle(pool, random).sort((a, b) => {
    const pa = preferred.has(a.id) ? 0 : 1;
    const pb = preferred.has(b.id) ? 0 : 1;
    return pa - pb;
  });

  // Round-robin over formats so a session mixes exercise types.
  const byFormat = new Map<string, Exercise[]>();
  for (const exercise of ranked) {
    const key = exercise.curriculum!.format;
    byFormat.set(key, [...(byFormat.get(key) ?? []), exercise]);
  }
  const picked: Exercise[] = [];
  while (picked.length < limit && [...byFormat.values()].some((list) => list.length)) {
    for (const list of byFormat.values()) {
      const next = list.shift();
      if (next) picked.push(next);
      if (picked.length >= limit) break;
    }
  }

  if (progressive) {
    const stepOrder = new Map<string, number>();
    const module = options.moduleId ? moduleById.get(options.moduleId) : undefined;
    module?.path.forEach((step, index) => stepOrder.set(step.id, index));
    picked.sort(
      (a, b) =>
        (stepOrder.get(a.curriculum!.stepId) ?? 0) - (stepOrder.get(b.curriculum!.stepId) ?? 0) ||
        a.curriculum!.difficulty - b.curriculum!.difficulty,
    );
  }
  return picked;
}

export function moduleExerciseCount(moduleId: string): number {
  return filterCurriculum({ moduleId }).length;
}

export function curriculumSummary() {
  return curriculumModules.map((module) => {
    const exercises = filterCurriculum({ moduleId: module.id });
    return {
      module,
      exercises: exercises.length,
      workbook: exercises.filter((exercise) => exercise.curriculum!.origin === 'workbook').length,
      formats: new Set(exercises.map((exercise) => exercise.curriculum!.format)).size,
    };
  });
}
