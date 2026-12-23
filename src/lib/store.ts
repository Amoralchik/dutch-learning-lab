import { useSyncExternalStore } from 'react';
import type { AssistanceLevel, CEFRLevel, Exercise } from '../content/types';
import { setCustomVocabulary } from '../content';
import { sanitizeCustomWords, toVocabularyItem, type CustomWord, type CustomWordDraft } from './customWords';
import {
  assistanceLevels,
  createCard,
  helpLevelUsed,
  isDue,
  qualityFor,
  rebuildCards,
  reviewCard,
  scoreAnswer,
  type AttemptEvent,
  type SessionItemState,
  type SessionState,
  type SrsCard,
} from './progress';
import { uid, clamp } from './utils';
import { validateAnswer, answerDisplay, arrangementComplete, describeArrangement } from './validation';

export type ThemeMode = 'light' | 'dark' | 'system';

export interface Settings {
  theme: ThemeMode;
  /** Default assistance level for every new exercise. */
  assistance: AssistanceLevel;
  dailyGoal: number;
  sessionLength: number;
  autoPlayAudio: boolean;
  speechRate: number;
  soundEffects: boolean;
  reduceMotion: boolean;
  /** Curriculum stages: all open, or guided (later stages recommended after earlier ones). */
  progression: 'open' | 'guided';
  /** Guided mode: share of a stage's exercises solved before the next stage is recommended. */
  stageThreshold: number;
  /** Highest curriculum difficulty to include in module sessions (1–3). */
  maxDifficulty: 1 | 2 | 3;
}

export interface Profile {
  name: string;
  level: CEFRLevel;
  createdAt: number;
}

export interface WordList {
  id: string;
  name: string;
  /** Vocabulary ids, in the order they were added. */
  wordIds: string[];
  createdAt: number;
  /** The practice type last started from this list, to pre-select it next time. */
  lastPractice?: string;
}

export interface AppState {
  version: 1;
  profile: Profile;
  settings: Settings;
  srs: Record<string, SrsCard>;
  /** Scheduler rules the cards were calculated with; older cards are rebuilt on load. */
  srsVersion: number;
  events: AttemptEvent[];
  session: SessionState | null;
  sessionsCompleted: number;
  /** Vocabulary ids the learner starred for extra practice. */
  starred: string[];
  wordLists: WordList[];
  /** Words the learner added; they join the built-in vocabulary everywhere. */
  customWords: CustomWord[];
  /** When the last backup file was saved. */
  lastBackupAt?: number;
  /** The backup reminder stays hidden until then. */
  backupSnoozedUntil?: number;
}

const STORAGE_KEY = 'dll:v1:state';
/** Cards as they were before the one-time recalculation, kept as a safety copy. */
const CARD_BACKUP_KEY = 'dll:v1:srs-before-v2';
const MAX_EVENTS = 4000;
/** 2: only reviews on or after the due date grow the interval. */
const SRS_VERSION = 2;

export const defaultSettings: Settings = {
  theme: 'system',
  assistance: 1,
  dailyGoal: 20,
  sessionLength: 10,
  autoPlayAudio: false,
  speechRate: 0.95,
  soundEffects: true,
  reduceMotion: false,
  progression: 'guided',
  stageThreshold: 0.6,
  maxDifficulty: 3,
};

function defaultState(): AppState {
  return {
    version: 1,
    profile: { name: '', level: 'A1', createdAt: Date.now() },
    settings: { ...defaultSettings },
    srs: {},
    srsVersion: SRS_VERSION,
    events: [],
    session: null,
    sessionsCompleted: 0,
    starred: [],
    wordLists: [],
    customWords: [],
  };
}

function sanitizeWordLists(value: unknown): WordList[] {
  if (!Array.isArray(value)) return [];
  const lists: WordList[] = [];
  for (const entry of value) {
    if (!entry || typeof entry !== 'object') continue;
    const candidate = entry as Partial<WordList>;
    if (typeof candidate.id !== 'string' || typeof candidate.name !== 'string') continue;
    lists.push({
      id: candidate.id,
      name: candidate.name,
      wordIds: sanitizeStarred(candidate.wordIds),
      createdAt: typeof candidate.createdAt === 'number' ? candidate.createdAt : Date.now(),
      lastPractice: typeof candidate.lastPractice === 'string' ? candidate.lastPractice : undefined,
    });
  }
  return lists;
}

function sanitizeStarred(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((id): id is string => typeof id === 'string'))];
}

/* ------------------------------------------------------------- persistence */

function sanitizeCards(value: unknown): Record<string, SrsCard> {
  if (!value || typeof value !== 'object') return {};
  const result: Record<string, SrsCard> = {};
  for (const [key, card] of Object.entries(value as Record<string, unknown>)) {
    if (!card || typeof card !== 'object') continue;
    const candidate = card as Partial<SrsCard>;
    if (
      typeof candidate.intervalDays !== 'number' ||
      typeof candidate.ease !== 'number' ||
      typeof candidate.due !== 'string' ||
      typeof candidate.reps !== 'number'
    ) {
      continue;
    }
    result[key] = {
      ...createCard(key, candidate.type === 'grammar' ? 'grammar' : 'vocab'),
      ...candidate,
      key,
      type: candidate.type === 'grammar' ? 'grammar' : 'vocab',
    };
  }
  return result;
}

/** Reads saved cards, recalculating them if an older scheduler produced them. */
function restoreCards(saved: Partial<AppState>): Record<string, SrsCard> {
  const cards = sanitizeCards(saved.srs);
  if ((saved.srsVersion ?? 1) >= SRS_VERSION || !Array.isArray(saved.events)) return cards;
  return rebuildCards(cards, saved.events);
}

function backupCards(saved: Partial<AppState>): void {
  if ((saved.srsVersion ?? 1) >= SRS_VERSION || !saved.srs) return;
  try {
    if (localStorage.getItem(CARD_BACKUP_KEY)) return;
    localStorage.setItem(CARD_BACKUP_KEY, JSON.stringify(saved.srs));
  } catch {
    /* no room for a copy — the answer log itself is untouched */
  }
}

function isSettings(value: unknown): value is Settings {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<Settings>;
  return typeof candidate.theme === 'string' && typeof candidate.dailyGoal === 'number';
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    if (!parsed || parsed.version !== 1) return defaultState();

    backupCards(parsed);
    const base = defaultState();
    return {
      ...base,
      profile: { ...base.profile, ...(parsed.profile ?? {}) },
      settings: isSettings(parsed.settings)
        ? { ...base.settings, ...parsed.settings }
        : base.settings,
      srs: restoreCards(parsed),
      events: Array.isArray(parsed.events) ? parsed.events.slice(-MAX_EVENTS) : [],
      session: parsed.session ?? null,
      sessionsCompleted:
        typeof parsed.sessionsCompleted === 'number' ? parsed.sessionsCompleted : 0,
      starred: sanitizeStarred(parsed.starred),
      wordLists: sanitizeWordLists(parsed.wordLists),
      customWords: sanitizeCustomWords(parsed.customWords),
      lastBackupAt: typeof parsed.lastBackupAt === 'number' ? parsed.lastBackupAt : undefined,
      backupSnoozedUntil: typeof parsed.backupSnoozedUntil === 'number' ? parsed.backupSnoozedUntil : undefined,
    };
  } catch {
    return defaultState();
  }
}

let persistTimer: ReturnType<typeof setTimeout> | undefined;
let pending: AppState | null = null;

function flush(): void {
  if (!pending) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pending));
  } catch {
    /* storage full or unavailable — the in-memory session keeps working */
  }
  pending = null;
}

function persist(state: AppState): void {
  pending = state;
  if (persistTimer) return;
  persistTimer = setTimeout(() => {
    persistTimer = undefined;
    flush();
  }, 250);
}

if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flush();
  });
}

/* ------------------------------------------------------------------ store */

let state: AppState = loadState();
setCustomVocabulary(state.customWords.map(toVocabularyItem));
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) listener();
}

export function getState(): AppState {
  return state;
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function setState(updater: (current: AppState) => AppState): void {
  const next = updater(state);
  if (next === state) return;
  if (next.customWords !== state.customWords) setCustomVocabulary(next.customWords.map(toVocabularyItem));
  state = next;
  persist(state);
  emit();
}

export function useAppState(): AppState {
  return useSyncExternalStore(subscribe, getState, getState);
}

/* --------------------------------------------------------------- settings */

export function updateSettings(patch: Partial<Settings>): void {
  setState((current) => ({ ...current, settings: { ...current.settings, ...patch } }));
}

export function updateProfile(patch: Partial<Profile>): void {
  setState((current) => ({ ...current, profile: { ...current.profile, ...patch } }));
}

export function resetSettings(): void {
  setState((current) => ({ ...current, settings: { ...defaultSettings } }));
}

export function resetProgress(): void {
  setState((current) => ({
    ...current,
    srs: {},
    events: [],
    session: null,
    sessionsCompleted: 0,
  }));
}

export function toggleStar(wordId: string): void {
  setState((current) => ({
    ...current,
    starred: current.starred.includes(wordId)
      ? current.starred.filter((id) => id !== wordId)
      : [...current.starred, wordId],
  }));
}

/* -------------------------------------------------------------- word lists */

function patchList(listId: string, patch: (list: WordList) => WordList): void {
  setState((current) => {
    if (!current.wordLists.some((list) => list.id === listId)) return current;
    return {
      ...current,
      wordLists: current.wordLists.map((list) => (list.id === listId ? patch(list) : list)),
    };
  });
}

export function createWordList(name: string, wordIds: string[] = []): string {
  const id = uid('list');
  const list: WordList = {
    id,
    name: name.trim() || 'Untitled list',
    wordIds: [...new Set(wordIds)],
    createdAt: Date.now(),
  };
  setState((current) => ({ ...current, wordLists: [...current.wordLists, list] }));
  return id;
}

export function renameWordList(listId: string, name: string): void {
  const trimmed = name.trim();
  if (!trimmed) return;
  patchList(listId, (list) => ({ ...list, name: trimmed }));
}

export function deleteWordList(listId: string): void {
  setState((current) => ({
    ...current,
    wordLists: current.wordLists.filter((list) => list.id !== listId),
  }));
}

export function addWordsToList(listId: string, wordIds: string[]): void {
  patchList(listId, (list) => ({ ...list, wordIds: [...new Set([...list.wordIds, ...wordIds])] }));
}

export function removeWordFromList(listId: string, wordId: string): void {
  patchList(listId, (list) => ({ ...list, wordIds: list.wordIds.filter((id) => id !== wordId) }));
}

export function setListLastPractice(listId: string, practice: string): void {
  patchList(listId, (list) => ({ ...list, lastPractice: practice }));
}

/* --------------------------------------------------------------- own words */

/** Adds words and returns their ids, in the same order. */
export function addCustomWords(drafts: CustomWordDraft[]): string[] {
  const words = drafts.map((draft): CustomWord => ({ ...draft, id: uid('own'), createdAt: Date.now() }));
  if (words.length) setState((current) => ({ ...current, customWords: [...current.customWords, ...words] }));
  return words.map((word) => word.id);
}

export function updateCustomWord(id: string, draft: CustomWordDraft): void {
  setState((current) => ({
    ...current,
    customWords: current.customWords.map((word) =>
      word.id === id ? { ...draft, id, createdAt: word.createdAt } : word,
    ),
  }));
}

/** Removes the word with its review card, star and list entries. The answer log is kept. */
export function deleteCustomWord(id: string): void {
  setState((current) => {
    const srs = { ...current.srs };
    delete srs[id];
    return {
      ...current,
      srs,
      customWords: current.customWords.filter((word) => word.id !== id),
      starred: current.starred.filter((entry) => entry !== id),
      wordLists: current.wordLists.map((list) =>
        list.wordIds.includes(id) ? { ...list, wordIds: list.wordIds.filter((entry) => entry !== id) } : list,
      ),
    };
  });
}

export function clearSession(): void {
  setState((current) => ({ ...current, session: null }));
}

/* ---------------------------------------------------------------- sessions */

export function emptyItemState(startedAt = Date.now()): SessionItemState {
  return {
    input: '',
    choice: null,
    tokens: [],
    submitted: false,
    status: 'unanswered',
    attempts: 0,
    revealed: false,
    assistance: assistanceLevels[0]!.id,
    hintContext: false,
    hintTranslation: false,
    hintGrammar: false,
    hintExample: false,
    explanationOpened: false,
    startedAt,
    elapsedMs: 0,
  };
}

export interface StartSessionInput {
  title: string;
  kind: string;
  exercises: Exercise[];
  assistance: AssistanceLevel;
  /** Makes the session a timed exam; the clock starts now. */
  exam?: { durationMs: number; skills: NonNullable<SessionState['exam']>['skills'] };
}

export function startSession(input: StartSessionInput): SessionState {
  const createdAt = Date.now();
  const session: SessionState = {
    id: uid('session'),
    title: input.title,
    kind: input.kind,
    createdAt,
    exercises: input.exercises,
    items: input.exercises.map((exercise) => ({
      exerciseId: exercise.id,
      state: { ...emptyItemState(createdAt), assistance: input.assistance },
    })),
    index: 0,
    assistance: input.assistance,
    exam: input.exam ? { ...input.exam, endsAt: createdAt + input.exam.durationMs } : undefined,
  };
  setState((current) => ({ ...current, session }));
  return session;
}

function updateCurrentItem(
  updater: (item: SessionItemState, exercise: Exercise, session: SessionState) => SessionItemState,
): void {
  setState((current) => {
    const session = current.session;
    if (!session) return current;
    const item = session.items[session.index];
    const exercise = session.exercises[session.index];
    if (!item || !exercise) return current;
    const nextItem = updater(item.state, exercise, session);
    if (nextItem === item.state) return current;
    const items = session.items.map((entry, index) =>
      index === session.index ? { ...entry, state: nextItem } : entry,
    );
    return { ...current, session: { ...session, items } };
  });
}

export function setSessionAssistance(level: AssistanceLevel): void {
  setState((current) => {
    const session = current.session;
    if (!session) return current;
    const item = session.items[session.index];
    if (!item) return current;
    return { ...current, session: { ...session, assistance: level } };
  });
}

type HintKey = 'hintContext' | 'hintTranslation' | 'hintGrammar' | 'hintExample';

const HINT_LEVELS: Record<HintKey, AssistanceLevel> = {
  hintContext: 1,
  hintTranslation: 2,
  hintGrammar: 2,
  hintExample: 3,
};

export function openHint(key: HintKey): void {
  setState((current) => {
    const session = current.session;
    if (!session) return current;
    const item = session.items[session.index];
    if (!item || item.state.submitted) return current;
    const required = HINT_LEVELS[key];
    const assistance = Math.max(item.state.assistance, required) as AssistanceLevel;
    const items = session.items.map((entry, index) =>
      index === session.index
        ? { ...entry, state: { ...entry.state, [key]: true, assistance } }
        : entry,
    );
    return { ...current, session: { ...session, items } };
  });
}

export function openExplanationPanel(): void {
  setState((current) => {
    const session = current.session;
    if (!session) return current;
    const item = session.items[session.index];
    if (!item || item.state.submitted) return current;
    const items = session.items.map((entry, index) =>
      index === session.index
        ? { ...entry, state: { ...entry.state, explanationOpened: true } }
        : entry,
    );
    return { ...current, session: { ...session, items } };
  });
}

export function updateAnswer(update: { input?: string; choice?: number | null; tokens?: string[] }): void {
  updateCurrentItem((item) => {
    if (item.submitted) return item;
    return { ...item, ...update };
  });
}

function applyReview(
  cards: Record<string, SrsCard>,
  exercise: Exercise,
  quality: number,
  now: number,
): Record<string, SrsCard> {
  const next = { ...cards };
  for (const id of exercise.vocabIds) {
    next[id] = reviewCard(next[id] ?? createCard(id, 'vocab', now), quality, now);
  }
  if (exercise.topicId) {
    next[exercise.topicId] = reviewCard(
      next[exercise.topicId] ?? createCard(exercise.topicId, 'grammar', now),
      quality,
      now,
    );
  }
  return next;
}

function pushEvent(current: AppState, event: AttemptEvent): AttemptEvent[] {
  const events = [...current.events, event];
  return events.length > MAX_EVENTS ? events.slice(events.length - MAX_EVENTS) : events;
}

function patchEvent(
  events: AttemptEvent[],
  id: string | undefined,
  patch: Partial<AttemptEvent>,
): AttemptEvent[] {
  if (!id) return events;
  return events.map((event) => (event.id === id ? { ...event, ...patch } : event));
}

function elapsedFor(item: SessionItemState, now: number): number {
  return clamp(now - item.startedAt, 0, 10 * 60_000);
}

/** Validate the current answer and persist the outcome. */
export function submitAnswer(): void {
  const current = state;
  const session = current.session;
  if (!session) return;
  const item = session.items[session.index];
  const exercise = session.exercises[session.index];
  if (!item || !exercise || item.state.submitted) return;

  const mode = exercise.answer.mode;
  const usesSlots = mode === 'tokens' || mode === 'match' || mode === 'sort';
  const input = mode === 'choice' ? item.state.choice : usesSlots ? item.state.tokens : item.state.input;
  if (
    (mode === 'choice' && input === null) ||
    (mode === 'tokens' && (item.state.tokens.length === 0)) ||
    ((mode === 'match' || mode === 'sort') && !arrangementComplete(exercise.answer, item.state.tokens)) ||
    (mode === 'text' && String(input).trim() === '') ||
    (mode === 'free' && String(input).trim() === '')
  ) {
    return;
  }

  const result = validateAnswer(exercise.answer, input);
  const now = Date.now();
  const elapsedMs = elapsedFor(item.state, now);
  const attempts = item.state.attempts + 1;
  const assistance = helpLevelUsed(item.state);

  if (result.status === 'review') {
    updateCurrentItem((stateItem) => ({
      ...stateItem,
      submitted: true,
      status: 'review',
      attempts,
      elapsedMs,
    }));
    return;
  }

  if (result.status === 'correct') {
    const firstTry = attempts === 1;
    const points = firstTry ? scoreAnswer({ correct: true, revealed: false, assistance }) : 0;
    const eventId = item.state.eventId ?? uid('att');
    let events = current.events;

    if (firstTry) {
      events = pushEvent(current, {
        id: eventId,
        at: now,
        kind: exercise.kind,
        exerciseId: exercise.id,
        level: exercise.level,
        vocabIds: exercise.vocabIds,
        topicId: exercise.topicId,
        moduleId: exercise.curriculum?.moduleId,
        format: exercise.curriculum?.format,
        assistance,
        revealed: false,
        firstTryCorrect: true,
        solved: true,
        selfAssessed: false,
        attempts: 1,
        points,
        elapsedMs,
        answer: result.given,
        expected: answerDisplay(exercise.answer),
      });
    } else {
      events = patchEvent(events, item.state.eventId, { solved: true, selfAssessed: false });
    }

    const srs = firstTry
      ? applyReview(
          current.srs,
          exercise,
          qualityFor({
            firstTryCorrect: true,
            solved: true,
            assistance,
            revealed: false,
          }),
          now,
        )
      : current.srs;

    setState((latest) => ({
      ...latest,
      events,
      srs,
      session: latest.session
        ? {
            ...latest.session,
            items: latest.session.items.map((entry, index) =>
              index === latest.session!.index
                ? {
                    ...entry,
                    state: {
                      ...entry.state,
                      submitted: true,
                      status: 'correct',
                      attempts,
                      elapsedMs,
                      eventId,
                    },
                  }
                : entry,
            ),
          }
        : latest.session,
    }));
    return;
  }

  // Incorrect: record the first attempt so mistakes feed spaced repetition.
  const eventId = item.state.eventId ?? uid('att');
  const isFirst = attempts === 1;
  const events = isFirst
    ? pushEvent(current, {
        id: eventId,
        at: now,
        kind: exercise.kind,
        exerciseId: exercise.id,
        level: exercise.level,
        vocabIds: exercise.vocabIds,
        topicId: exercise.topicId,
        moduleId: exercise.curriculum?.moduleId,
        format: exercise.curriculum?.format,
        assistance,
        revealed: false,
        firstTryCorrect: false,
        solved: false,
        selfAssessed: false,
        attempts: 1,
        points: 0,
        elapsedMs,
        answer: result.given,
        expected: result.expected,
      })
    : current.events;

  const srs = isFirst
    ? applyReview(current.srs, exercise, 0, now)
    : current.srs;

  updateCurrentItem((stateItem) => ({
    ...stateItem,
    submitted: true,
    status: 'incorrect',
    attempts,
    elapsedMs,
    eventId,
  }));

  setState((latest) => ({ ...latest, events, srs }));
}

/** Let the learner try again after a mistake; points are already forfeited. */
export function retryAnswer(): void {
  updateCurrentItem((item) => ({
    ...item,
    submitted: false,
    status: 'unanswered',
    input: '',
    choice: null,
    tokens: [],
  }));
}

export function revealAnswer(): void {
  const current = state;
  const session = current.session;
  if (!session) return;
  const item = session.items[session.index];
  const exercise = session.exercises[session.index];
  if (!item || !exercise || item.state.revealed) return;

  const now = Date.now();
  const elapsedMs = elapsedFor(item.state, now);
  const eventId = item.state.eventId ?? uid('att');
  const isFirst = !item.state.eventId;

  const events = isFirst
    ? pushEvent(current, {
        id: eventId,
        at: now,
        kind: exercise.kind,
        exerciseId: exercise.id,
        level: exercise.level,
        vocabIds: exercise.vocabIds,
        topicId: exercise.topicId,
        moduleId: exercise.curriculum?.moduleId,
        format: exercise.curriculum?.format,
        assistance: helpLevelUsed(item.state),
        revealed: true,
        firstTryCorrect: false,
        solved: false,
        selfAssessed: false,
        attempts: item.state.attempts,
        points: 0,
        elapsedMs,
        answer: item.state.input,
        expected: answerDisplay(exercise.answer),
      })
    : patchEvent(current.events, eventId, { revealed: true, solved: false, points: 0 });

  const srs = isFirst ? applyReview(current.srs, exercise, 0, now) : current.srs;

  updateCurrentItem((stateItem) => ({
    ...stateItem,
    submitted: true,
    revealed: true,
    status: 'incorrect',
    attempts: Math.max(1, stateItem.attempts),
    elapsedMs,
    eventId,
  }));

  setState((latest) => ({ ...latest, events, srs }));
}

/**
 * A "close" answer is not marked wrong automatically. The learner confirms
 * whether it is a valid alternative, and the choice is recorded.
 */
export function confirmReview(accepted: boolean): void {
  const current = state;
  const session = current.session;
  if (!session) return;
  const item = session.items[session.index];
  const exercise = session.exercises[session.index];
  if (!item || !exercise) return;

  const now = Date.now();
  const eventId = item.state.eventId ?? uid('att');
  const mode = exercise.answer.mode;
  const raw =
    mode === 'choice'
      ? String(item.state.choice ?? '')
      : mode === 'tokens'
        ? item.state.tokens.join(' ')
        : mode === 'match' || mode === 'sort'
          ? describeArrangement(exercise.answer, item.state.tokens)
          : item.state.input;

  if (!accepted) {
    updateCurrentItem((stateItem) => ({
      ...stateItem,
      submitted: true,
      status: 'incorrect',
      attempts: Math.max(1, stateItem.attempts),
      eventId,
      selfAssessed: true,
    }));
    if (!item.state.eventId) {
      const event: AttemptEvent = {
        id: eventId,
        at: now,
        kind: exercise.kind,
        exerciseId: exercise.id,
        level: exercise.level,
        vocabIds: exercise.vocabIds,
        topicId: exercise.topicId,
        moduleId: exercise.curriculum?.moduleId,
        format: exercise.curriculum?.format,
        assistance: helpLevelUsed(item.state),
        revealed: false,
        firstTryCorrect: false,
        solved: false,
        selfAssessed: true,
        attempts: 1,
        points: 0,
        elapsedMs: elapsedFor(item.state, now),
        answer: raw,
        expected: answerDisplay(exercise.answer),
      };
      setState((latest) => ({
        ...latest,
        events: pushEvent(latest, event),
        srs: applyReview(latest.srs, exercise, 0, now),
      }));
    }
    return;
  }

  const assistance = helpLevelUsed(item.state);
  const points =
    item.state.attempts <= 1
      ? scoreAnswer({ correct: true, revealed: false, assistance })
      : 0;

  updateCurrentItem((stateItem) => ({
    ...stateItem,
    submitted: true,
    status: 'correct',
    attempts: Math.max(1, stateItem.attempts),
    eventId,
    selfAssessed: true,
  }));

  setState((latest) => {
    if (item.state.eventId) {
      return {
        ...latest,
        events: patchEvent(latest.events, eventId, {
          solved: true,
          selfAssessed: true,
          points,
        }),
      };
    }
    const event: AttemptEvent = {
      id: eventId,
      at: now,
      kind: exercise.kind,
      exerciseId: exercise.id,
      level: exercise.level,
      vocabIds: exercise.vocabIds,
      topicId: exercise.topicId,
      moduleId: exercise.curriculum?.moduleId,
      format: exercise.curriculum?.format,
      assistance,
      revealed: false,
      firstTryCorrect: true,
      solved: true,
      selfAssessed: true,
      attempts: 1,
      points,
      elapsedMs: elapsedFor(item.state, now),
      answer: raw,
      expected: answerDisplay(exercise.answer),
    };
    return {
      ...latest,
      events: pushEvent(latest, event),
      srs: applyReview(
        latest.srs,
        exercise,
        qualityFor({ firstTryCorrect: true, solved: true, assistance, revealed: false }),
        now,
      ),
    };
  });
}

export function nextExercise(): void {
  setState((current) => {
    const session = current.session;
    if (!session || session.finishedAt) return current;
    const nextIndex = session.index + 1;
    if (nextIndex >= session.items.length) {
      return {
        ...current,
        sessionsCompleted: current.sessionsCompleted + 1,
        session: { ...session, finishedAt: Date.now() },
      };
    }
    const items = session.items.map((entry, index) => {
      if (index !== nextIndex) return entry;
      // A new exercise inherits the assistance level currently chosen globally;
      // anything already attempted keeps the level it was actually solved at.
      if (entry.state.submitted || entry.state.attempts > 0) return entry;
      return {
        ...entry,
        state: {
          ...entry.state,
          startedAt: Date.now(),
          assistance: session.assistance,
        },
      };
    });
    return { ...current, session: { ...session, index: nextIndex, items } };
  });
}

/** Ends the session where it is, e.g. when the exam clock runs out. */
export function finishSession(): void {
  setState((current) => {
    if (!current.session || current.session.finishedAt) return current;
    return {
      ...current,
      sessionsCompleted: current.sessionsCompleted + 1,
      session: { ...current.session, finishedAt: Date.now() },
    };
  });
}

export function goToExercise(index: number): void {
  setState((current) => {
    const session = current.session;
    if (!session || index < 0 || index >= session.items.length) return current;
    return { ...current, session: { ...session, index } };
  });
}

export function restartSession(): void {
  setState((current) => {
    const session = current.session;
    if (!session) return current;
    const now = Date.now();
    return {
      ...current,
      session: {
        ...session,
        index: 0,
        finishedAt: undefined,
        exam: session.exam ? { ...session.exam, endsAt: now + session.exam.durationMs } : undefined,
        items: session.items.map((entry) => ({
          ...entry,
          state: { ...emptyItemState(now), assistance: session.assistance },
        })),
      },
    };
  });
}

/* ------------------------------------------------------------------ backup */

export function markBackup(): void {
  setState((current) => ({ ...current, lastBackupAt: Date.now(), backupSnoozedUntil: undefined }));
}

export function snoozeBackupReminder(days: number): void {
  setState((current) => ({ ...current, backupSnoozedUntil: Date.now() + days * 86_400_000 }));
}

export function exportProgress(): string {
  return JSON.stringify(state, null, 2);
}

export function importProgress(json: string): { ok: boolean; error?: string } {
  try {
    const parsed = JSON.parse(json) as Partial<AppState>;
    if (!parsed || parsed.version !== 1 || typeof parsed.srs !== 'object') {
      return { ok: false, error: 'This file is not a Dutch Learning Lab backup (version 1).' };
    }
    const base = defaultState();
    setState(() => ({
      ...base,
      profile: { ...base.profile, ...(parsed.profile ?? {}) },
      settings: isSettings(parsed.settings) ? { ...base.settings, ...parsed.settings } : base.settings,
      srs: restoreCards(parsed),
      events: Array.isArray(parsed.events) ? parsed.events.slice(-MAX_EVENTS) : [],
      session: parsed.session ?? null,
      sessionsCompleted: parsed.sessionsCompleted ?? 0,
      starred: sanitizeStarred(parsed.starred),
      wordLists: sanitizeWordLists(parsed.wordLists),
      customWords: sanitizeCustomWords(parsed.customWords),
      lastBackupAt: typeof parsed.lastBackupAt === 'number' ? parsed.lastBackupAt : undefined,
      backupSnoozedUntil: typeof parsed.backupSnoozedUntil === 'number' ? parsed.backupSnoozedUntil : undefined,
    }));
    return { ok: true };
  } catch {
    return { ok: false, error: 'The file could not be read as JSON.' };
  }
}

export function dueCardCount(now = Date.now()): number {
  return Object.values(state.srs).filter((card) => isDue(card, now)).length;
}
