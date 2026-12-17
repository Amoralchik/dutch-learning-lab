import type { AnswerSpec } from '../content/types';
import { levenshtein, normalizeAnswer } from './validation';

export type DiffPart = { type: 'same' | 'extra' | 'missing'; text: string };

/**
 * Longest-common-subsequence diff between what the learner wrote and the
 * reference. `extra` = typed but not in the reference, `missing` = in the
 * reference but not typed. Units are characters or words.
 */
export function diffUnits(given: string[], expected: string[]): DiffPart[] {
  const rows = given.length;
  const cols = expected.length;
  const table: number[][] = Array.from({ length: rows + 1 }, () => new Array<number>(cols + 1).fill(0));
  for (let i = rows - 1; i >= 0; i -= 1) {
    for (let j = cols - 1; j >= 0; j -= 1) {
      table[i]![j] =
        given[i] === expected[j]
          ? table[i + 1]![j + 1]! + 1
          : Math.max(table[i + 1]![j]!, table[i]![j + 1]!);
    }
  }

  const parts: DiffPart[] = [];
  const push = (type: DiffPart['type'], text: string) => {
    const last = parts[parts.length - 1];
    if (last && last.type === type) last.text += text;
    else parts.push({ type, text });
  };

  let i = 0;
  let j = 0;
  while (i < rows && j < cols) {
    if (given[i] === expected[j]) {
      push('same', given[i]!);
      i += 1;
      j += 1;
    } else if (table[i + 1]![j]! >= table[i]![j + 1]!) {
      push('extra', given[i]!);
      i += 1;
    } else {
      push('missing', expected[j]!);
      j += 1;
    }
  }
  while (i < rows) push('extra', given[i++]!);
  while (j < cols) push('missing', expected[j++]!);
  return parts;
}

/** Character-level diff for single words and short phrases. */
export function diffChars(given: string, expected: string): DiffPart[] {
  return diffUnits([...given], [...expected]);
}

/** Word-level diff for sentences; spaces are kept inside the parts. */
export function diffWords(given: string, expected: string): DiffPart[] {
  const words = (value: string) => value.split(' ').filter(Boolean).map((word) => `${word} `);
  return diffUnits(words(given), words(expected));
}

/** The reference form closest to the learner's answer, so the diff is minimal. */
export function closestReference(spec: AnswerSpec, given: string): string {
  const normalized = normalizeAnswer(given);
  const candidates =
    spec.mode === 'text'
      ? [spec.display, ...spec.accept]
      : spec.mode === 'free'
        ? [spec.sample, ...spec.accept]
        : spec.mode === 'tokens'
          ? [spec.solution, ...(spec.accept ?? [])]
          : [];
  let best = '';
  let bestDistance = Number.POSITIVE_INFINITY;
  for (const candidate of candidates) {
    const distance = levenshtein(normalized, normalizeAnswer(candidate));
    if (distance < bestDistance) {
      best = candidate;
      bestDistance = distance;
    }
  }
  return normalizeAnswer(best);
}

/** Build the diff shown in the feedback panel, or null when it would not help. */
export function answerDiff(spec: AnswerSpec, given: string): DiffPart[] | null {
  if (spec.mode === 'choice' || spec.mode === 'match' || spec.mode === 'sort') return null;
  const normalized = normalizeAnswer(given);
  if (!normalized) return null;
  const reference = closestReference(spec, given);
  if (!reference || reference === normalized) return null;
  const byWord = spec.mode !== 'text' || reference.split(' ').length > 2;
  const parts = byWord ? diffWords(normalized, reference) : diffChars(normalized, reference);
  // A diff with nothing in common is just noise: the plain "Expected" line says it all.
  const shared = parts.filter((part) => part.type === 'same').reduce((sum, part) => sum + part.text.trim().length, 0);
  return shared > 0 ? parts : null;
}
