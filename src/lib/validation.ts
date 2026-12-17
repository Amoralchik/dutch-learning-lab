import type { AnswerSpec } from '../content/types';

export type ValidationStatus = 'correct' | 'incorrect' | 'review';

export interface ValidationResult {
  status: ValidationStatus;
  /** Canonical answer for the feedback panel. */
  expected: string;
  /** What the learner produced, normalised. */
  given: string;
  /** Why a review is suggested (only for status = review). */
  reason?: string;
}

const PUNCTUATION = /[.,!?;:¿¡"“”„«»()[\]]/g;

/**
 * Normalise an answer before comparison.
 * Learners should not lose points for capitals, punctuation or a missing accent.
 */
export function normalizeAnswer(value: string): string {
  return value
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(PUNCTUATION, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Levenshtein distance, used for "close but not exact" answers. */
export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let row = 1; row <= a.length; row += 1) {
    const current = [row];
    for (let column = 1; column <= b.length; column += 1) {
      const cost = a[row - 1] === b[column - 1] ? 0 : 1;
      const insertion = (current[column - 1] ?? 0) + 1;
      const deletion = (previous[column] ?? 0) + 1;
      const substitution = (previous[column - 1] ?? 0) + cost;
      current[column] = Math.min(insertion, deletion, substitution);
    }
    previous = current;
  }
  return previous[b.length] ?? Math.max(a.length, b.length);
}

function fuzzyThreshold(target: string): number {
  if (target.length <= 3) return 0;
  if (target.length <= 6) return 1;
  if (target.length <= 12) return 2;
  return 3;
}

/**
 * A close answer is not wrong: it is flagged for review so the learner can
 * decide whether it is a valid alternative or a real mistake.
 */
export function isClose(given: string, target: string): boolean {
  const threshold = fuzzyThreshold(target);
  if (threshold === 0) return false;
  const distance = levenshtein(given, target);
  if (distance > threshold) return false;
  return distance / Math.max(target.length, 1) <= 0.34;
}

/** Answers where a word may be omitted, e.g. "ga naar school" vs "ga school". */
function optionalVariants(answer: string, optional: string[]): string[] {
  const normalized = normalizeAnswer(answer);
  const words = normalized.split(' ');
  const variants = new Set<string>([normalized]);
  for (const word of optional) {
    const filtered = words.filter((candidate) => candidate !== normalizeAnswer(word));
    if (filtered.length && filtered.length !== words.length) {
      variants.add(filtered.join(' '));
    }
  }
  return [...variants];
}

function acceptedForms(spec: Extract<AnswerSpec, { mode: 'text' }>): string[] {
  const forms = new Set<string>();
  for (const entry of spec.accept) {
    for (const variant of optionalVariants(entry, spec.optional ?? [])) {
      forms.add(variant);
    }
  }
  return [...forms];
}

export function answerDisplay(spec: AnswerSpec): string {
  switch (spec.mode) {
    case 'text':
      return spec.display;
    case 'choice':
      return spec.options[spec.correct] ?? '';
    case 'tokens':
      return spec.solution;
    case 'free':
      return spec.sample;
    case 'match':
      return spec.left.map((left, index) => `${left} – ${spec.right[spec.pairs[index] ?? -1] ?? '?'}`).join(' · ');
    case 'sort':
      return spec.buckets
        .map((bucket, bucketIndex) => {
          const members = spec.items.filter((_, index) => spec.solution[index] === bucketIndex);
          return `${bucket}: ${members.join(', ')}`;
        })
        .join(' · ');
  }
}

/** True when every slot of a match/sort answer has been filled in. */
export function arrangementComplete(spec: AnswerSpec, slots: string[]): boolean {
  if (spec.mode === 'match') return spec.left.every((_, index) => (slots[index] ?? '') !== '');
  if (spec.mode === 'sort') return spec.items.every((_, index) => (slots[index] ?? '') !== '');
  return slots.length > 0;
}

/** Human-readable version of what the learner arranged. */
export function describeArrangement(spec: AnswerSpec, slots: string[]): string {
  if (spec.mode === 'match') {
    return spec.left.map((left, index) => `${left} – ${spec.right[Number(slots[index])] ?? '?'}`).join(' · ');
  }
  if (spec.mode === 'sort') {
    return spec.buckets
      .map((bucket, bucketIndex) => {
        const members = spec.items.filter((_, index) => slots[index] === String(bucketIndex));
        return `${bucket}: ${members.join(', ') || '—'}`;
      })
      .join(' · ');
  }
  return slots.join(' ');
}

/** Which slots of a match/sort answer are right, for per-card feedback. */
export function arrangementResults(spec: AnswerSpec, slots: string[]): boolean[] {
  if (spec.mode === 'match') return spec.pairs.map((partner, index) => slots[index] === String(partner));
  if (spec.mode === 'sort') return spec.solution.map((bucket, index) => slots[index] === String(bucket));
  return [];
}

export function validateText(raw: string, spec: Extract<AnswerSpec, { mode: 'text' }>): ValidationResult {
  const given = normalizeAnswer(raw);
  const display = spec.display;
  if (!given) {
    return { status: 'incorrect', expected: display, given };
  }
  const forms = acceptedForms(spec);
  if (forms.includes(given)) {
    return { status: 'correct', expected: display, given };
  }
  // An omitted article is already covered by the accepted forms list, but a
  // *wrong* article ("de huis") must not slip through as correct.
  // A wrong article is a real mistake, not a spelling near-miss.
  const articleMatch = given.match(/^(de|het) (.+)$/);
  if (articleMatch) {
    const [, article, rest] = articleMatch;
    const target = forms.find((form) => /^(de|het) /.test(form) && form.endsWith(` ${rest}`));
    if (target && !target.startsWith(`${article} `)) {
      return {
        status: 'incorrect',
        expected: display,
        given,
        reason: `The article is wrong: it is “${target}”, not “${given}”.`,
      };
    }
  }

  // hebben vs zijn in the perfectum is a grammar choice, not a typo.
  const auxiliaryMix = wrongAuxiliary(given, forms);
  if (auxiliaryMix) {
    return {
      status: 'incorrect',
      expected: display,
      given,
      reason: `Wrong auxiliary: this verb needs “${auxiliaryMix.expected}”, not “${auxiliaryMix.given}”.`,
    };
  }

  for (const form of forms) {
    if (isClose(given, form) && Math.abs(given.length - form.length) <= fuzzyThreshold(form)) {
      return {
        status: 'review',
        expected: display,
        given,
        reason: 'Your answer is very close to the reference. Check the spelling, or confirm it as a valid alternative.',
      };
    }
  }
  return { status: 'incorrect', expected: display, given };
}

const HEBBEN = new Set(['heb', 'hebt', 'heeft', 'hebben']);
const ZIJN = new Set(['ben', 'bent', 'is', 'zijn']);

/** Detects answers that differ from a reference only by hebben ↔ zijn. */
function wrongAuxiliary(given: string, forms: string[]): { given: string; expected: string } | null {
  const words = given.split(' ');
  for (const form of forms) {
    const target = form.split(' ');
    if (target.length !== words.length) continue;
    const differences = target
      .map((word, index) => ({ expected: word, given: words[index]! }))
      .filter((pair) => pair.expected !== pair.given);
    if (differences.length !== 1) continue;
    const [pair] = differences;
    if (
      (HEBBEN.has(pair!.expected) && ZIJN.has(pair!.given)) ||
      (ZIJN.has(pair!.expected) && HEBBEN.has(pair!.given))
    ) {
      return pair!;
    }
  }
  return null;
}

export function validateAnswer(
  spec: AnswerSpec,
  input: string | number | string[] | null,
): ValidationResult {
  if (spec.mode === 'choice') {
    const index = typeof input === 'number' ? input : Number(input);
    const correct = index === spec.correct;
    return {
      status: correct ? 'correct' : 'incorrect',
      expected: spec.options[spec.correct] ?? '',
      given: Number.isInteger(index) ? (spec.options[index] ?? '—') : '—',
    };
  }

  if (spec.mode === 'match' || spec.mode === 'sort') {
    const slots = Array.isArray(input) ? input : typeof input === 'string' ? input.split('|') : [];
    const results = arrangementResults(spec, slots);
    const right = results.filter(Boolean).length;
    const correct = results.length > 0 && right === results.length;
    return {
      status: correct ? 'correct' : 'incorrect',
      expected: answerDisplay(spec),
      given: describeArrangement(spec, slots),
      reason: correct ? undefined : `${right} of ${results.length} ${spec.mode === 'match' ? 'pairs' : 'cards'} in the right place.`,
    };
  }

  if (spec.mode === 'tokens') {
    const tokens = Array.isArray(input)
      ? input
      : typeof input === 'string'
        ? input.split('|').filter(Boolean)
        : [];
    const given = normalizeAnswer(tokens.join(' '));
    const solutions = [spec.solution, ...(spec.accept ?? [])].map(normalizeAnswer);
    return {
      status: solutions.includes(given) ? 'correct' : 'incorrect',
      expected: spec.solution,
      given,
    };
  }

  const text = Array.isArray(input) ? input.join(' ') : typeof input === 'string' ? input : '';

  if (spec.mode === 'free') {
    return validateFree(text, spec);
  }

  return validateText(text, spec);
}

/**
 * Open production answers are graded with a transparent heuristic: every
 * keyword must appear, and the sentence must be close to a known phrasing.
 * Anything that passes on keywords but not on form is sent to review instead
 * of being marked wrong.
 */
function validateFree(text: string, spec: Extract<AnswerSpec, { mode: 'free' }>): ValidationResult {
  const given = normalizeAnswer(text);
  const display = spec.sample;
  if (!given) return { status: 'incorrect', expected: display, given };

  const accepted = spec.accept.map(normalizeAnswer);
  if (accepted.includes(given)) return { status: 'correct', expected: display, given };

  const givenWords = new Set(given.split(' '));
  const keywords = spec.keywords.map(normalizeAnswer);
  const missing = keywords.filter((keyword) => !givenWords.has(keyword));
  const bestMatch = accepted.reduce(
    (best, candidate) => Math.min(best, levenshtein(given, candidate)),
    Number.POSITIVE_INFINITY,
  );

  if (!missing.length) {
    return {
      status: 'review',
      expected: display,
      given,
      reason:
        bestMatch <= 8
          ? 'This is very close to a natural phrasing. Compare it with the sample and confirm.'
          : 'All key words are there, but the structure differs from the sample. You decide whether your sentence is acceptable Dutch.',
    };
  }

  return {
    status: 'incorrect',
    expected: display,
    given,
    reason: `Missing key word${missing.length > 1 ? 's' : ''}: ${missing.join(', ')}.`,
  };
}

/** Split a Dutch sentence into comparable tokens for the word bank. */
export function tokenizeSentence(sentence: string): string[] {
  return sentence
    .replace(/([.,!?;:])/g, '')
    .split(/\s+/)
    .filter(Boolean);
}
