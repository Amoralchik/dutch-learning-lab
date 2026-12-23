import type { ExerciseKind } from '../content/types';
import type { AttemptEvent, MasteryStatus, SessionState, SrsCard } from './progress';
import { masteryOf, masteryOrder } from './progress';
import { addDays, dayKey, formatShortDate, formatWeekday } from './utils';

export interface DayActivity {
  day: string;
  label: string;
  weekday: string;
  exercises: number;
  correct: number;
  points: number;
  minutes: number;
}

export function uniqueStudyDays(events: AttemptEvent[]): string[] {
  return [...new Set(events.map((event) => dayKey(event.at)))].sort();
}

/** Streak counts back from today; a day not yet studied does not break it. */
export function currentStreak(events: AttemptEvent[], now = Date.now()): number {
  const days = new Set(uniqueStudyDays(events));
  if (days.size === 0) return 0;
  let cursor = dayKey(now);
  if (!days.has(cursor)) {
    cursor = dayKey(addDays(cursor, -1));
    if (!days.has(cursor)) return 0;
  }
  let streak = 0;
  while (days.has(cursor)) {
    streak += 1;
    cursor = dayKey(addDays(cursor, -1));
  }
  return streak;
}

export function longestStreak(events: AttemptEvent[]): number {
  const days = uniqueStudyDays(events);
  let best = 0;
  let current = 0;
  let previous: string | null = null;
  for (const day of days) {
    if (previous && dayKey(addDays(previous, 1)) === day) current += 1;
    else current = 1;
    best = Math.max(best, current);
    previous = day;
  }
  return best;
}

export function dailyActivity(events: AttemptEvent[], days = 14, now = Date.now()): DayActivity[] {
  const result: DayActivity[] = [];
  for (let offset = days - 1; offset >= 0; offset -= 1) {
    const date = addDays(dayKey(now), -offset);
    const key = dayKey(date);
    const dayEvents = events.filter((event) => dayKey(event.at) === key);
    result.push({
      day: key,
      label: formatShortDate(key),
      weekday: formatWeekday(key),
      exercises: dayEvents.length,
      correct: dayEvents.filter((event) => event.firstTryCorrect).length,
      points: dayEvents.reduce((sum, event) => sum + event.points, 0),
      minutes: Math.round(dayEvents.reduce((sum, event) => sum + event.elapsedMs, 0) / 60000),
    });
  }
  return result;
}

export function todayActivity(events: AttemptEvent[], now = Date.now()): DayActivity {
  const key = dayKey(now);
  const dayEvents = events.filter((event) => dayKey(event.at) === key);
  return {
    day: key,
    label: formatShortDate(key),
    weekday: formatWeekday(key),
    exercises: dayEvents.length,
    correct: dayEvents.filter((event) => event.firstTryCorrect).length,
    points: dayEvents.reduce((sum, event) => sum + event.points, 0),
    minutes: Math.round(dayEvents.reduce((sum, event) => sum + event.elapsedMs, 0) / 60000),
  };
}

export interface AccuracyRow {
  key: string;
  label: string;
  attempts: number;
  firstTryAccuracy: number;
  finalAccuracy: number;
}

export const kindLabels: Record<ExerciseKind, string> = {
  visual: 'Visual Vocabulary',
  'next-step': 'What Happens Next?',
  verb: 'Verb Challenge',
  adjective: 'Adjective Challenge',
  tense: 'Tense Challenge',
  family: 'Family & Relationships',
  sentence: 'Sentence Builder',
  article: 'Article Challenge',
  listening: 'Listening Challenge',
  translation: 'Translation Challenge',
  situation: 'Situation Simulator',
  reading: 'Reading',
  module: 'Curriculum modules',
};

export function accuracyByKind(events: AttemptEvent[]): AccuracyRow[] {
  const groups = new Map<string, AttemptEvent[]>();
  for (const event of events) {
    const list = groups.get(event.kind) ?? [];
    list.push(event);
    groups.set(event.kind, list);
  }
  return [...groups.entries()]
    .map(([kind, list]) => ({
      key: kind,
      label: kindLabels[kind as ExerciseKind] ?? kind,
      attempts: list.length,
      firstTryAccuracy: list.filter((event) => event.firstTryCorrect).length / list.length,
      finalAccuracy: list.filter((event) => event.solved).length / list.length,
    }))
    .sort((a, b) => b.attempts - a.attempts);
}

export function accuracyByTopic(events: AttemptEvent[], titles: Record<string, string>): AccuracyRow[] {
  const groups = new Map<string, AttemptEvent[]>();
  for (const event of events) {
    if (!event.topicId) continue;
    const list = groups.get(event.topicId) ?? [];
    list.push(event);
    groups.set(event.topicId, list);
  }
  return [...groups.entries()]
    .map(([topicId, list]) => ({
      key: topicId,
      label: titles[topicId] ?? topicId,
      attempts: list.length,
      firstTryAccuracy: list.filter((event) => event.firstTryCorrect).length / list.length,
      finalAccuracy: list.filter((event) => event.solved).length / list.length,
    }))
    .sort((a, b) => a.firstTryAccuracy - b.firstTryAccuracy);
}

export interface MistakeRow {
  expected: string;
  answer: string;
  count: number;
  kind: string;
  lastAt: number;
}

export function topMistakes(events: AttemptEvent[], limit = 8): MistakeRow[] {
  const groups = new Map<string, MistakeRow>();
  for (const event of events) {
    if (event.firstTryCorrect || event.revealed) continue;
    const key = `${event.expected}||${event.answer}`;
    const existing = groups.get(key);
    if (existing) {
      existing.count += 1;
      existing.lastAt = Math.max(existing.lastAt, event.at);
    } else {
      groups.set(key, {
        expected: event.expected,
        answer: event.answer || '—',
        count: 1,
        kind: event.kind,
        lastAt: event.at,
      });
    }
  }
  return [...groups.values()].sort((a, b) => b.count - a.count || b.lastAt - a.lastAt).slice(0, limit);
}

/**
 * Exercises whose most recent attempt was not right on the first try: the
 * learner has not yet shown they can do them unaided. Newest mistakes first.
 */
export function outstandingMistakeIds(events: AttemptEvent[]): string[] {
  const latest = new Map<string, AttemptEvent>();
  for (const event of events) {
    const previous = latest.get(event.exerciseId);
    if (!previous || event.at >= previous.at) latest.set(event.exerciseId, event);
  }
  return [...latest.values()]
    .filter((event) => !event.firstTryCorrect)
    .sort((a, b) => b.at - a.at)
    .map((event) => event.exerciseId);
}

export interface MasteryDistributionRow {
  status: MasteryStatus;
  label: string;
  count: number;
}

export function masteryDistribution(cards: SrsCard[]): MasteryDistributionRow[] {
  const counts = new Map<MasteryStatus, number>();
  for (const status of masteryOrder) counts.set(status, 0);
  for (const card of cards) {
    const status = masteryOf(card);
    counts.set(status, (counts.get(status) ?? 0) + 1);
  }
  return masteryOrder.map((status) => ({
    status,
    label: status[0]!.toUpperCase() + status.slice(1),
    count: counts.get(status) ?? 0,
  }));
}

export interface Totals {
  exercises: number;
  solved: number;
  firstTryCorrect: number;
  firstTryAccuracy: number;
  finalAccuracy: number;
  points: number;
  timeMs: number;
  revealed: number;
  hintsUsed: number;
  selfAssessed: number;
}

export function totals(events: AttemptEvent[]): Totals {
  const exercises = events.length;
  const solved = events.filter((event) => event.solved).length;
  const firstTryCorrect = events.filter((event) => event.firstTryCorrect).length;
  return {
    exercises,
    solved,
    firstTryCorrect,
    firstTryAccuracy: exercises ? firstTryCorrect / exercises : 0,
    finalAccuracy: exercises ? solved / exercises : 0,
    points: events.reduce((sum, event) => sum + event.points, 0),
    timeMs: events.reduce((sum, event) => sum + event.elapsedMs, 0),
    revealed: events.filter((event) => event.revealed).length,
    hintsUsed: events.filter((event) => event.assistance > 0).length,
    selfAssessed: events.filter((event) => event.selfAssessed).length,
  };
}

export interface SessionSummary {
  total: number;
  answered: number;
  correct: number;
  firstTry: number;
  points: number;
  timeMs: number;
  hints: number;
  revealed: number;
  answers: Array<{
    exerciseId: string;
    prompt: string;
    question: string;
    expected: string;
    given: string;
    correct: boolean;
    revealed: boolean;
    assistance: number;
    points: number;
    glyph?: string;
    audioText?: string;
  }>;
}

export function summariseSession(session: SessionState, events: AttemptEvent[]): SessionSummary {
  const byId = new Map(events.map((event) => [event.id, event]));
  const answers = session.items.map((item, index) => {
    const exercise = session.exercises[index];
    const event = item.state.eventId ? byId.get(item.state.eventId) : undefined;
    return {
      exerciseId: exercise?.id ?? item.exerciseId,
      prompt: exercise?.prompt ?? '',
      question: exercise?.question ?? '',
      expected: event?.expected ?? '',
      given: event?.answer ?? item.state.input,
      correct: item.state.status === 'correct',
      revealed: item.state.revealed,
      assistance: event?.assistance ?? 0,
      points: event?.points ?? 0,
      glyph: exercise?.illustration?.glyph,
      audioText: exercise?.audio?.text,
    };
  });
  return {
    total: session.items.length,
    answered: answers.filter((answer) => answer.expected).length,
    correct: answers.filter((answer) => answer.correct).length,
    firstTry: answers.filter((answer) => answer.points > 0).length,
    points: answers.reduce((sum, answer) => sum + answer.points, 0),
    timeMs: session.items.reduce((sum, item) => sum + item.state.elapsedMs, 0),
    hints: session.items.filter(
      (item) =>
        item.state.hintContext ||
        item.state.hintTranslation ||
        item.state.hintGrammar ||
        item.state.hintExample ||
        item.state.explanationOpened,
    ).length,
    revealed: session.items.filter((item) => item.state.revealed).length,
    answers,
  };
}
