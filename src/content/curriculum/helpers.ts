/** Small, pure builders that keep the module files readable. */
import type { AnswerSpec } from '../types';
import type { ContentSource, ExerciseDef, ModuleId } from './types';
import { mulberry32, seedFromString, shuffle } from '../../lib/utils';

export const workbook = (section: string, pages?: number[], note?: string): ContentSource => ({
  type: 'workbook',
  section,
  pages,
  note,
});

export const generated = (note?: string): ContentSource => ({ type: 'generated', note });

function seeded<T>(items: T[], key: string): T[] {
  return shuffle(items, mulberry32(seedFromString(key)));
}

/** Shuffle so the result never equals the input order (when that is possible). */
function scrambled<T>(items: T[], key: string): T[] {
  if (items.length < 2) return [...items];
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const result = seeded(items, `${key}#${attempt}`);
    if (result.some((item, index) => item !== items[index])) return result;
  }
  return [...items].reverse();
}

export function text(accept: string | string[], display?: string, optional?: string[]): AnswerSpec {
  const list = Array.isArray(accept) ? accept : [accept];
  return { mode: 'text', accept: list, display: display ?? list[0] ?? '', optional };
}

export function choice(options: string[], correct: string, key: string): AnswerSpec {
  const shuffled = seeded([...new Set(options)], key);
  return { mode: 'choice', options: shuffled, correct: shuffled.indexOf(correct) };
}

/** Choice with a fixed order, for options that have a natural sequence (de / het). */
export function fixedChoice(options: string[], correct: string): AnswerSpec {
  return { mode: 'choice', options, correct: options.indexOf(correct) };
}

export function tokens(solution: string, key: string, accept?: string[], distractors: string[] = []): AnswerSpec {
  const words = solution.replace(/[.,!?]/g, '').split(/\s+/).filter(Boolean);
  return {
    mode: 'tokens',
    tokens: scrambled([...words, ...distractors], key),
    solution,
    accept,
  };
}

export function match(pairs: Array<[string, string]>, key: string): AnswerSpec {
  const left = pairs.map(([l]) => l);
  const right = scrambled(
    pairs.map(([, r]) => r),
    key,
  );
  return { mode: 'match', left, right, pairs: pairs.map(([, r]) => right.indexOf(r)) };
}

export function sort(items: Array<[string, number]>, buckets: string[], key: string): AnswerSpec {
  const order = scrambled(items, key);
  return {
    mode: 'sort',
    items: order.map(([item]) => item),
    buckets,
    solution: order.map(([, bucket]) => bucket),
  };
}

export function free(sample: string, keywords: string[], accept: string[] = [sample]): AnswerSpec {
  return { mode: 'free', sample, keywords, accept };
}

/**
 * Per-module factory: fills in module id and a default source so every
 * exercise definition states where it came from.
 */
export function exerciseFactory(moduleId: ModuleId, defaultSource: ContentSource) {
  let counter = 0;
  return (def: Omit<ExerciseDef, 'moduleId' | 'source' | 'id'> & { id?: string; source?: ContentSource }): ExerciseDef => {
    counter += 1;
    return {
      ...def,
      id: `cur-${moduleId}-${def.id ?? String(counter).padStart(3, '0')}`,
      moduleId,
      source: def.source ?? defaultSource,
    };
  };
}

/** "Ik ___ veel boodschappen ___." from the two missing words. */
export function blanks(sentence: string, ...missing: string[]): string {
  let result = sentence;
  for (const word of missing) {
    result = result.replace(new RegExp(`\\b${word}\\b`), '___');
  }
  return result;
}
