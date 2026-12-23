/** Timed mock exam: mixed skills, no hints, a score per skill. */
import type { CEFRLevel, Exercise } from '../content/types';
import { readingTexts } from '../content/reading';
import type { SessionState } from '../lib/progress';
import { mulberry32, shuffle } from '../lib/utils';
import { passageExercises, poolFor, selectExercises } from './exercises';

export type ExamSkill = 'reading' | 'listening' | 'vocabulary' | 'grammar' | 'writing';

export const examSkillLabels: Record<ExamSkill, string> = {
  reading: 'Reading',
  listening: 'Listening',
  vocabulary: 'Vocabulary',
  grammar: 'Grammar',
  writing: 'Writing',
};

export interface ExamFormat {
  id: 'short' | 'full';
  title: string;
  minutes: number;
  /** Texts read in full; every text brings its own questions. */
  texts: number;
  listening: number;
  vocabulary: number;
  grammar: number;
  writing: number;
}

export const examFormats: ExamFormat[] = [
  { id: 'short', title: 'Short exam', minutes: 15, texts: 1, listening: 4, vocabulary: 5, grammar: 5, writing: 3 },
  { id: 'full', title: 'Full exam', minutes: 35, texts: 2, listening: 8, vocabulary: 10, grammar: 10, writing: 6 },
];

export interface BuiltExam {
  exercises: Exercise[];
  /** Skill of each exercise, in the same order. */
  skills: ExamSkill[];
}

export function buildExam(format: ExamFormat, level: CEFRLevel, seed = Date.now()): BuiltExam {
  const random = mulberry32(seed);
  const take = (pool: Exercise[], limit: number, offset: number) =>
    selectExercises(pool, { level, limit, seed: seed + offset });
  const levelTexts = shuffle(readingTexts.filter((text) => level !== 'A1' || text.level === 'A1'), random);
  const read = levelTexts.slice(0, format.texts);
  // The text you hear is never one you have just read.
  const heard = levelTexts[format.texts];
  const longListening = heard ? passageExercises(heard, 'listen') : [];
  const shortListening = poolFor('listening').filter((exercise) => !exercise.id.startsWith('passage:'));
  const half = Math.ceil(format.grammar / 2);

  const sections: Array<[ExamSkill, Exercise[]]> = [
    ['reading', read.flatMap((text) => passageExercises(text, 'read'))],
    ['listening', [...take(shortListening, Math.max(0, format.listening - longListening.length), 1), ...longListening]],
    ['vocabulary', take(poolFor('visual'), format.vocabulary, 2)],
    ['grammar', [
      ...take(poolFor('tense'), half, 3),
      ...take([...poolFor('verb'), ...poolFor('adjective'), ...poolFor('article')], format.grammar - half, 4),
    ]],
    ['writing', take([...poolFor('sentence'), ...poolFor('translation')], format.writing, 5)],
  ];
  return {
    exercises: sections.flatMap(([, exercises]) => exercises),
    skills: sections.flatMap(([skill, exercises]) => exercises.map(() => skill)),
  };
}

export interface SkillScore {
  skill: ExamSkill;
  correct: number;
  total: number;
}

/** Questions you did not reach count as wrong, as in a real exam. */
export function examScores(session: SessionState): SkillScore[] {
  const scores = new Map<ExamSkill, SkillScore>();
  session.exam?.skills.forEach((skill, index) => {
    const score = scores.get(skill) ?? { skill, correct: 0, total: 0 };
    score.total += 1;
    if (session.items[index]?.state.status === 'correct') score.correct += 1;
    scores.set(skill, score);
  });
  return [...scores.values()];
}
