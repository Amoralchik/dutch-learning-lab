import type { Exercise } from '../content/types';
import { readingById } from '../content/reading';
import { buildExam, type ExamFormat } from '../engine/exam';
import { grammarById } from '../content';
import { exerciseSets } from '../content/games';
import {
  allExercises,
  buildLessonSession,
  buildReviewSession,
  classroomDrillExercises,
  gamePool,
  grammarPool,
  passageExercises,
} from '../engine/exercises';
import { getState, setListLastPractice, startSession } from './store';
import { outstandingMistakeIds } from './stats';
import { buildListSession, MIXED_PRACTICE, practiceTypeById } from '../engine/listPractice';
import { shuffle } from './utils';
import { buildCurriculumSession, filterCurriculum, type CurriculumSessionOptions } from '../engine/curriculum';
import type { SessionState } from './progress';

function state() {
  return getState();
}

export function beginSession(
  title: string,
  kind: string,
  exercises: Exercise[],
): SessionState | null {
  if (!exercises.length) return null;
  return startSession({
    title,
    kind,
    exercises,
    assistance: state().settings.assistance,
  });
}

export function launchGameSession(gameId: string): SessionState | null {
  const game = exerciseSets.find((entry) => entry.id === gameId);
  if (!game) return null;
  const current = state();
  const exercises = gamePool(game.kind, {
    level: current.profile.level,
    limit: current.settings.sessionLength,
    seed: Date.now(),
  });
  return beginSession(game.title, game.kind, exercises);
}

export function launchLessonSession(): SessionState | null {
  const current = state();
  const exercises = buildLessonSession({
    level: current.profile.level,
    limit: current.settings.sessionLength,
    seed: Date.now(),
  });
  return beginSession('Mixed lesson', 'lesson', exercises);
}

export function launchReviewSession(): SessionState | null {
  const current = state();
  const exercises = buildReviewSession({
    srs: current.srs,
    level: current.profile.level,
    limit: current.settings.sessionLength,
    seed: Date.now(),
  });
  return beginSession('Daily review', 'review', exercises);
}

export function launchTopicSession(topicId: string): SessionState | null {
  const topic = grammarById.get(topicId);
  const exercises = grammarPool(topicId);
  return beginSession(topic ? topic.title : 'Grammar practice', 'grammar', shuffle(exercises).slice(0, state().settings.sessionLength));
}

/** Every exercise not yet solved unaided, most recent mistakes first. */
export function mistakeDrillExercises(): Exercise[] {
  const byId = new Map(allExercises().map((exercise) => [exercise.id, exercise]));
  return outstandingMistakeIds(state().events)
    .map((id) => byId.get(id))
    .filter((exercise): exercise is Exercise => Boolean(exercise));
}

export function launchMistakeSession(): SessionState | null {
  const exercises = mistakeDrillExercises().slice(0, state().settings.sessionLength);
  return beginSession('Mistake drill', 'mistakes', exercises);
}

/** One exercise per starred word, preferring active recall formats. */
export function launchStarredSession(): SessionState | null {
  const starred = new Set(state().starred);
  if (!starred.size) return null;
  const recall = ['visual', 'listening', 'verb', 'adjective', 'article', 'translation'];
  const picks: Exercise[] = [];
  for (const wordId of shuffle([...starred])) {
    const candidates = allExercises().filter((exercise) => exercise.vocabIds.includes(wordId));
    const preferred = candidates.filter((exercise) => recall.includes(exercise.kind));
    const pool = preferred.length ? preferred : candidates;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick && !picks.some((existing) => existing.id === pick.id)) picks.push(pick);
    if (picks.length >= state().settings.sessionLength) break;
  }
  return beginSession('Starred words', 'starred', picks);
}

export function launchListSession(
  listId: string,
  practice: string,
  perWord = 1,
): SessionState | null {
  const list = state().wordLists.find((entry) => entry.id === listId);
  if (!list) return null;
  const exercises = buildListSession({ wordIds: list.wordIds, practice, perWord });
  const label = practice === MIXED_PRACTICE ? 'Mixed' : (practiceTypeById(practice)?.title ?? practice);
  const session = beginSession(`${list.name} · ${label}`, 'list', exercises);
  if (session) setListLastPractice(listId, practice);
  return session;
}

export function launchReadingSession(textId: string, mode: 'read' | 'listen'): SessionState | null {
  const text = readingById.get(textId);
  if (!text) return null;
  return beginSession(text.title, mode === 'read' ? 'reading' : 'listening', passageExercises(text, mode));
}

export function launchExam(format: ExamFormat): SessionState | null {
  const { exercises, skills } = buildExam(format, state().profile.level);
  if (!exercises.length) return null;
  return startSession({
    title: format.title,
    kind: 'exam',
    exercises,
    assistance: 0,
    exam: { durationMs: format.minutes * 60_000, skills },
  });
}

export function launchClassroomDrill(): SessionState | null {
  return beginSession('Classroom drill · Perfectum', 'list', classroomDrillExercises());
}

export function launchWordSession(wordId: string): SessionState | null {
  const exercises = allExercises().filter((exercise) => exercise.vocabIds.includes(wordId));
  return beginSession('Word practice', 'word', shuffle(exercises).slice(0, 6));
}

/**
 * Curriculum session. Exercises not yet solved come first, and the learner's
 * maximum difficulty applies unless the caller pins a difficulty.
 */
export function launchCurriculumSession(
  title: string,
  options: CurriculumSessionOptions = {},
): SessionState | null {
  const current = state();
  const solved = new Set(current.events.filter((event) => event.solved).map((event) => event.exerciseId));
  const unsolved = filterCurriculum(options)
    .filter((exercise) => !solved.has(exercise.id))
    .map((exercise) => exercise.id);
  const build = (maxDifficulty?: 1 | 2 | 3) =>
    buildCurriculumSession({
      limit: current.settings.sessionLength,
      seed: Date.now(),
      maxDifficulty,
      ...options,
      prefer: [...(options.prefer ?? []), ...unsolved],
    });
  let exercises = build(options.difficulty ? undefined : current.settings.maxDifficulty);
  // A difficulty cap must never leave a targeted session empty.
  if (!exercises.length) exercises = build(undefined);
  return beginSession(title, 'curriculum', exercises);
}
