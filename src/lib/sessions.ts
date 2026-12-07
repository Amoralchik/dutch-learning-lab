import type { Exercise } from '../content/types';
import { grammarById } from '../content';
import { exerciseSets } from '../content/games';
import {
  allExercises,
  buildLessonSession,
  buildReviewSession,
  gamePool,
  grammarPool,
} from '../engine/exercises';
import { getState, startSession } from './store';
import { shuffle } from './utils';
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

export function launchWordSession(wordId: string): SessionState | null {
  const exercises = allExercises().filter((exercise) => exercise.vocabIds.includes(wordId));
  return beginSession('Word practice', 'word', shuffle(exercises).slice(0, 6));
}
