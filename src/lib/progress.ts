import type { AssistanceLevel, CEFRLevel, Exercise } from '../content/types';
import { addDays, clamp, dayKey } from './utils';

/* ------------------------------------------------------------------ types */

export type MasteryStatus = 'new' | 'learning' | 'practicing' | 'familiar' | 'mastered';

export interface SrsCard {
  key: string;
  type: 'vocab' | 'grammar';
  /** Consecutive successful reviews (resets after a lapse). */
  reps: number;
  totalReviews: number;
  lapses: number;
  intervalDays: number;
  ease: number;
  /** Day key of the next scheduled review. */
  due: string;
  lastReviewed?: string;
  correct: number;
  wrong: number;
  createdAt: number;
}

export interface AttemptEvent {
  id: string;
  at: number;
  kind: string;
  exerciseId: string;
  level: CEFRLevel;
  vocabIds: string[];
  topicId?: string;
  /** Highest assistance level used while solving this exercise. */
  assistance: AssistanceLevel;
  revealed: boolean;
  firstTryCorrect: boolean;
  solved: boolean;
  selfAssessed: boolean;
  attempts: number;
  points: number;
  elapsedMs: number;
  answer: string;
  expected: string;
  /** Curriculum module, when the exercise belongs to one. */
  moduleId?: string;
  /** Curriculum exercise format (image-to-word, drag-drop, …). */
  format?: string;
}

export interface SessionItemState {
  input: string;
  choice: number | null;
  tokens: string[];
  submitted: boolean;
  status: 'unanswered' | 'correct' | 'incorrect' | 'review';
  attempts: number;
  revealed: boolean;
  assistance: AssistanceLevel;
  hintContext: boolean;
  hintTranslation: boolean;
  hintGrammar: boolean;
  hintExample: boolean;
  explanationOpened: boolean;
  startedAt: number;
  elapsedMs: number;
  eventId?: string;
  selfAssessed?: boolean;
}

export interface SessionItem {
  exerciseId: string;
  state: SessionItemState;
}

export interface SessionState {
  id: string;
  title: string;
  kind: string;
  createdAt: number;
  /** Full exercise snapshots so a refresh resumes exactly where you left off. */
  exercises: Exercise[];
  items: SessionItem[];
  index: number;
  assistance: AssistanceLevel;
  finishedAt?: number;
  /** Present on timed exams: no help, no feedback until the end. */
  exam?: {
    durationMs: number;
    /** Absolute, so a refresh or leaving the page does not stop the clock. */
    endsAt: number;
    /** Skill of each exercise, by position. */
    skills: Array<'reading' | 'listening' | 'vocabulary' | 'grammar' | 'writing'>;
  };
}

/* ---------------------------------------------------------------- scoring */

export const ASSISTANCE_CEILING: Record<AssistanceLevel, number> = {
  0: 100,
  1: 80,
  2: 60,
  3: 60,
};

export interface AssistanceMeta {
  id: AssistanceLevel;
  name: string;
  short: string;
  description: string;
  ceiling: number;
  features: string[];
}

export const assistanceLevels: AssistanceMeta[] = [
  {
    id: 0,
    name: 'Exam mode',
    short: 'Exam',
    description: 'No hints, no translation. You answer from memory and see the answer afterwards.',
    ceiling: 100,
    features: ['No hints', 'No translation', 'Feedback after submitting'],
  },
  {
    id: 1,
    name: 'Minimal help',
    short: 'Minimal',
    description: 'A short contextual nudge is available, without giving the answer away.',
    ceiling: 80,
    features: ['Contextual hint', 'No translation', 'Answer after submitting'],
  },
  {
    id: 2,
    name: 'Guided learning',
    short: 'Guided',
    description: 'English translation, the rule that applies and the first letter.',
    ceiling: 60,
    features: ['English translation', 'Grammar rule', 'First letter'],
  },
  {
    id: 3,
    name: 'Learning mode',
    short: 'Learning',
    description: 'Full support: vocabulary hints, example sentences and open explanations.',
    ceiling: 60,
    features: ['Everything in guided', 'Example sentence', 'Explanations any time'],
  },
];

export function assistanceMeta(level: AssistanceLevel): AssistanceMeta {
  return assistanceLevels[level] ?? assistanceLevels[0]!;
}

/**
 * Points are capped by the help that was actually used, so independent
 * knowledge always outranks assisted success.
 */
export function scoreAnswer(options: {
  correct: boolean;
  revealed: boolean;
  assistance: AssistanceLevel;
}): number {
  if (!options.correct || options.revealed) return 0;
  return ASSISTANCE_CEILING[options.assistance] ?? 0;
}

/**
 * The help that was actually opened, not the level that was merely selected.
 * This is what the score and the answer log use.
 */
export function helpLevelUsed(state: SessionItemState): AssistanceLevel {
  if (state.revealed) return 3;
  if (state.hintExample) return 3;
  if (state.hintTranslation || state.hintGrammar || state.explanationOpened) return 2;
  if (state.hintContext) return 1;
  return 0;
}

/** Maps a solved exercise to the SM-2 quality grade. */
export function qualityFor(options: {
  firstTryCorrect: boolean;
  solved: boolean;
  assistance: AssistanceLevel;
  revealed: boolean;
}): number {
  if (options.revealed && !options.solved) return 0;
  if (!options.solved) return 0;
  if (!options.firstTryCorrect) return 2;
  if (options.assistance === 0) return 5;
  if (options.assistance === 1) return 4;
  return 3;
}

/* -------------------------------------------------------------------- SRS */

export function createCard(key: string, type: SrsCard['type'], now = Date.now()): SrsCard {
  return {
    key,
    type,
    reps: 0,
    totalReviews: 0,
    lapses: 0,
    intervalDays: 0,
    ease: 2.5,
    due: dayKey(now),
    correct: 0,
    wrong: 0,
    createdAt: now,
  };
}

/**
 * SM-2 inspired scheduler. Transparent on purpose: a failed item comes back
 * tomorrow, success grows the interval 1 → 3 → interval × ease.
 *
 * Practice before the due date is counted but cannot grow the interval, so
 * repeating a word or rule in one sitting never adds up to mastery. A mistake
 * always resets the card, but repeated mistakes before the next review are one lapse.
 */
export function reviewCard(card: SrsCard, quality: number, now = Date.now()): SrsCard {
  const today = dayKey(now);
  const updated: SrsCard = {
    ...card,
    totalReviews: card.totalReviews + 1,
    lastReviewed: today,
  };
  const early = card.totalReviews > 0 && !isDue(card, now);

  if (quality < 3) {
    if (early && card.reps === 0) {
      updated.wrong = card.wrong + 1;
      return updated;
    }
    updated.reps = 0;
    updated.lapses = card.lapses + 1;
    updated.intervalDays = 1;
    updated.wrong = card.wrong + 1;
    updated.ease = clamp(Number((card.ease - 0.2).toFixed(2)), 1.3, 2.8);
    updated.due = dayKey(addDays(today, 1));
    return updated;
  }

  if (early) {
    updated.correct = card.correct + 1;
    return updated;
  }

  const reps = card.reps + 1;
  let interval: number;
  if (reps === 1) interval = 1;
  else if (reps === 2) interval = 3;
  else interval = Math.max(3, Math.round(card.intervalDays * card.ease));

  updated.reps = reps;
  updated.intervalDays = interval;
  updated.correct = card.correct + 1;
  updated.ease = clamp(
    Number((card.ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))).toFixed(2)),
    1.3,
    2.8,
  );
  updated.due = dayKey(addDays(today, interval));
  return updated;
}

/**
 * Recalculates cards by replaying the answer log through the current scheduler.
 * Every logged event is exactly one review, so a card is replaced only when the
 * log still holds all of its reviews; cards with trimmed history stay as they are.
 */
export function rebuildCards(
  cards: Record<string, SrsCard>,
  events: AttemptEvent[],
): Record<string, SrsCard> {
  const replayed: Record<string, SrsCard> = {};
  for (const event of events) {
    if (!event || typeof event.at !== 'number' || !Array.isArray(event.vocabIds)) continue;
    // Retries and self-corrections patch `solved` later, but never `firstTryCorrect`.
    const quality = event.firstTryCorrect
      ? qualityFor({ firstTryCorrect: true, solved: true, assistance: event.assistance, revealed: false })
      : 0;
    const keys = event.topicId ? [...event.vocabIds, event.topicId] : event.vocabIds;
    for (const key of keys) {
      const existing = cards[key];
      if (!existing) continue;
      const card = replayed[key] ?? createCard(key, existing.type, event.at);
      replayed[key] = reviewCard(card, quality, event.at);
    }
  }

  const result = { ...cards };
  for (const [key, card] of Object.entries(replayed)) {
    const existing = cards[key]!;
    if (card.totalReviews !== existing.totalReviews) continue;
    result[key] = { ...card, createdAt: existing.createdAt };
  }
  return result;
}

export function isDue(card: SrsCard, now = Date.now()): boolean {
  return card.due <= dayKey(now);
}

export function masteryOf(card: SrsCard | undefined): MasteryStatus {
  if (!card || card.totalReviews === 0) return 'new';
  if (card.intervalDays >= 21 && card.reps >= 4 && card.lapses <= 1) return 'mastered';
  if (card.intervalDays >= 7 && card.reps >= 3) return 'familiar';
  if (card.reps >= 2) return 'practicing';
  return 'learning';
}

export const masteryOrder: MasteryStatus[] = [
  'new',
  'learning',
  'practicing',
  'familiar',
  'mastered',
];

export interface MasteryMeta {
  id: MasteryStatus;
  label: string;
  description: string;
  className: string;
  dot: string;
  /** 0-100 for progress visuals. */
  progress: number;
}

export const masteryLevels: MasteryMeta[] = [
  {
    id: 'new',
    label: 'New',
    description: 'Not practised yet.',
    className: 'bg-surface-3 text-muted border-line',
    dot: 'bg-faint',
    progress: 0,
  },
  {
    id: 'learning',
    label: 'Learning',
    description: 'Seen once or twice; still needs support.',
    className: 'bg-blue-soft text-blue border-blue/25',
    dot: 'bg-blue',
    progress: 25,
  },
  {
    id: 'practicing',
    label: 'Practicing',
    description: 'Two successful reviews in a row.',
    className: 'bg-warn-soft text-warn border-warn/25',
    dot: 'bg-warn',
    progress: 50,
  },
  {
    id: 'familiar',
    label: 'Familiar',
    description: 'Recalled after a week without help.',
    className: 'bg-teal-soft text-teal border-teal/25',
    dot: 'bg-teal',
    progress: 75,
  },
  {
    id: 'mastered',
    label: 'Mastered',
    description: 'Stable for three weeks across several reviews.',
    className: 'bg-ok-soft text-ok border-ok/25',
    dot: 'bg-ok',
    progress: 100,
  },
];

export function masteryMeta(status: MasteryStatus): MasteryMeta {
  return masteryLevels.find((entry) => entry.id === status) ?? masteryLevels[0]!;
}

/** 0-100 confidence score used for sorting and progress rings. */
export function masteryScore(card: SrsCard | undefined): number {
  if (!card) return 0;
  const attempts = card.correct + card.wrong;
  const accuracy = attempts ? card.correct / attempts : 0;
  const intervalScore = Math.min(1, card.intervalDays / 21);
  const repsScore = Math.min(1, card.reps / 4);
  return Math.round((intervalScore * 0.45 + repsScore * 0.25 + accuracy * 0.3) * 100);
}
