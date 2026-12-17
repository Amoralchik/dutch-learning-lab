/**
 * Curriculum progress, weak areas and recommendations, all derived from the
 * answer log and the SRS cards — never stored separately, so they cannot drift.
 */
import type { ExerciseFormat } from '../content/types';
import { vocabularyById } from '../content';
import { curriculumModules, moduleById, modulesForStage, ruleById, stages, type StageId } from '../content/curriculum';
import { filterCurriculum, formatLabels, type CurriculumFilter } from '../engine/curriculum';
import { isDue, masteryScore, type AttemptEvent, type SrsCard } from './progress';

export interface AccuracyStat {
  key: string;
  label: string;
  attempts: number;
  firstTry: number;
  /** First-try accuracy, 0–1. */
  accuracy: number;
}

function curriculumEvents(events: AttemptEvent[]): AttemptEvent[] {
  return events.filter((event) => event.moduleId);
}

function aggregate(
  events: AttemptEvent[],
  keyOf: (event: AttemptEvent) => string | string[] | undefined,
  labelOf: (key: string) => string,
): AccuracyStat[] {
  const groups = new Map<string, AttemptEvent[]>();
  for (const event of events) {
    const raw = keyOf(event);
    const keys = Array.isArray(raw) ? raw : raw ? [raw] : [];
    for (const key of keys) groups.set(key, [...(groups.get(key) ?? []), event]);
  }
  return [...groups.entries()].map(([key, list]) => {
    const firstTry = list.filter((event) => event.firstTryCorrect).length;
    return { key, label: labelOf(key), attempts: list.length, firstTry, accuracy: firstTry / list.length };
  });
}

export function accuracyByModule(events: AttemptEvent[]): AccuracyStat[] {
  return aggregate(curriculumEvents(events), (event) => event.moduleId, (key) => moduleById.get(key)?.title ?? key);
}

export function accuracyByRule(events: AttemptEvent[]): AccuracyStat[] {
  return aggregate(
    curriculumEvents(events),
    (event) => (event.topicId && ruleById.has(event.topicId) ? event.topicId : undefined),
    (key) => ruleById.get(key)?.title ?? key,
  ).sort((a, b) => a.accuracy - b.accuracy);
}

export function accuracyByFormat(events: AttemptEvent[]): AccuracyStat[] {
  return aggregate(
    curriculumEvents(events),
    (event) => event.format,
    (key) => formatLabels[key as ExerciseFormat] ?? key,
  ).sort((a, b) => a.accuracy - b.accuracy);
}

export function accuracyByVocabulary(events: AttemptEvent[]): AccuracyStat[] {
  return aggregate(
    curriculumEvents(events),
    (event) => event.vocabIds,
    (key) => vocabularyById.get(key)?.dutch ?? key,
  ).sort((a, b) => a.accuracy - b.accuracy || b.attempts - a.attempts);
}

/* ---------------------------------------------------------------- progress */

export interface ProgressStat {
  total: number;
  attempted: number;
  /** Distinct exercises solved at least once. */
  solved: number;
  /** solved / total, 0–1. */
  completion: number;
  /** First-try accuracy over all attempts, 0–1 (0 when nothing attempted). */
  accuracy: number;
  /** Average mastery (0–100) of the rules involved. */
  mastery: number;
  lastPracticed?: number;
}

export function progressFor(filter: CurriculumFilter, events: AttemptEvent[], srs: Record<string, SrsCard>): ProgressStat {
  const exercises = filterCurriculum(filter);
  const ids = new Set(exercises.map((exercise) => exercise.id));
  const relevant = events.filter((event) => ids.has(event.exerciseId));
  const attempted = new Set(relevant.map((event) => event.exerciseId));
  const solved = new Set(relevant.filter((event) => event.solved).map((event) => event.exerciseId));
  const rules = [...new Set(exercises.map((exercise) => exercise.curriculum!.ruleId))];
  const mastery = rules.length ? rules.reduce((sum, rule) => sum + masteryScore(srs[rule]), 0) / rules.length : 0;
  return {
    total: exercises.length,
    attempted: attempted.size,
    solved: solved.size,
    completion: exercises.length ? solved.size / exercises.length : 0,
    accuracy: relevant.length ? relevant.filter((event) => event.firstTryCorrect).length / relevant.length : 0,
    mastery,
    lastPracticed: relevant.length ? Math.max(...relevant.map((event) => event.at)) : undefined,
  };
}

export function moduleProgress(moduleId: string, events: AttemptEvent[], srs: Record<string, SrsCard>): ProgressStat {
  return progressFor({ moduleId }, events, srs);
}

export function stageProgress(stage: StageId, events: AttemptEvent[], srs: Record<string, SrsCard>): number {
  const modules = modulesForStage(stage);
  if (!modules.length) return 0;
  return modules.reduce((sum, module) => sum + moduleProgress(module.id, events, srs).completion, 0) / modules.length;
}

export interface StageStatus {
  stage: StageId;
  progress: number;
  /** In guided mode: has the previous stage reached the threshold? */
  recommended: boolean;
}

/** Guided progression never locks: it only says which stages are recommended now. */
export function stageStatuses(
  events: AttemptEvent[],
  srs: Record<string, SrsCard>,
  settings: { progression: 'open' | 'guided'; stageThreshold: number },
): StageStatus[] {
  let previousReady = true;
  return stages.map((stage) => {
    const progress = stageProgress(stage.id, events, srs);
    const recommended = settings.progression === 'open' || previousReady;
    previousReady = previousReady && progress >= settings.stageThreshold;
    return { stage: stage.id, progress, recommended };
  });
}

/* ------------------------------------------------------- weak areas & recs */

export interface WeakArea {
  kind: 'rule' | 'format' | 'module' | 'vocab';
  key: string;
  label: string;
  accuracy: number;
  attempts: number;
  reason: string;
  /** Filter that launches targeted practice for this weak area. */
  filter: CurriculumFilter;
}

const MIN_ATTEMPTS = 3;
const WEAK_BELOW = 0.7;

export function weakAreas(events: AttemptEvent[], limit = 6): WeakArea[] {
  const areas: WeakArea[] = [];
  for (const row of accuracyByRule(events)) {
    if (row.attempts < MIN_ATTEMPTS || row.accuracy >= WEAK_BELOW) continue;
    const rule = ruleById.get(row.key);
    areas.push({
      kind: 'rule',
      key: row.key,
      label: row.label,
      accuracy: row.accuracy,
      attempts: row.attempts,
      reason: `${Math.round(row.accuracy * 100)}% first-try in ${row.attempts} attempts`,
      filter: { moduleId: rule?.moduleId, ruleId: row.key },
    });
  }
  for (const row of accuracyByFormat(events)) {
    if (row.attempts < MIN_ATTEMPTS + 2 || row.accuracy >= WEAK_BELOW) continue;
    areas.push({
      kind: 'format',
      key: row.key,
      label: row.label,
      accuracy: row.accuracy,
      attempts: row.attempts,
      reason: `Exercise type: ${Math.round(row.accuracy * 100)}% first-try`,
      filter: { format: row.key as ExerciseFormat },
    });
  }
  for (const row of accuracyByVocabulary(events)) {
    if (row.attempts < MIN_ATTEMPTS || row.accuracy >= 0.5) continue;
    areas.push({
      kind: 'vocab',
      key: row.key,
      label: row.label,
      accuracy: row.accuracy,
      attempts: row.attempts,
      reason: `Word missed ${row.attempts - row.firstTry} of ${row.attempts} times`,
      filter: { vocabId: row.key },
    });
  }
  return areas.sort((a, b) => a.accuracy - b.accuracy || b.attempts - a.attempts).slice(0, limit);
}

export interface Recommendation {
  id: string;
  title: string;
  detail: string;
  /** Session title and filter for a one-click start. */
  sessionTitle: string;
  filter: CurriculumFilter;
  /** Prefer these exercise ids (e.g. never solved, or due). */
  prefer?: string[];
  tone: 'weak' | 'due' | 'next';
}

export function recommendations(
  events: AttemptEvent[],
  srs: Record<string, SrsCard>,
  settings: { progression: 'open' | 'guided'; stageThreshold: number },
  limit = 4,
): Recommendation[] {
  const recs: Recommendation[] = [];

  for (const area of weakAreas(events, 3)) {
    recs.push({
      id: `weak-${area.kind}-${area.key}`,
      title: `Strengthen: ${area.label}`,
      detail: area.reason,
      sessionTitle: `Targeted · ${area.label}`,
      filter: area.filter,
      tone: 'weak',
    });
  }

  const dueRules = Object.values(srs).filter((card) => card.type === 'grammar' && ruleById.has(card.key) && isDue(card));
  if (dueRules.length) {
    const ruleIds = dueRules.map((card) => card.key);
    const prefer = ruleIds.flatMap((ruleId) => filterCurriculum({ ruleId }).map((exercise) => exercise.id));
    const first = ruleById.get(ruleIds[0]!);
    recs.push({
      id: 'due-rules',
      title: `${dueRules.length} rule${dueRules.length === 1 ? '' : 's'} due for review`,
      detail: `Spaced repetition: ${dueRules.slice(0, 3).map((card) => ruleById.get(card.key)?.title).join(', ')}`,
      sessionTitle: 'Curriculum review',
      filter: dueRules.length === 1 && first ? { ruleId: first.id } : {},
      prefer,
      tone: 'due',
    });
  }

  const statuses = stageStatuses(events, srs, settings);
  for (const module of [...curriculumModules].sort((a, b) => a.stage - b.stage || a.order - b.order)) {
    const status = statuses.find((entry) => entry.stage === module.stage);
    if (!status?.recommended) continue;
    const progress = moduleProgress(module.id, events, srs);
    if (progress.completion >= 0.8) continue;
    const nextStep = module.path.find(
      (step) => progressFor({ moduleId: module.id, stepId: step.id }, events, srs).completion < 0.6,
    );
    recs.push({
      id: `next-${module.id}`,
      title: progress.attempted ? `Continue ${module.title}` : `Start ${module.title}`,
      detail: nextStep ? `Next step: ${nextStep.dutchTitle} — ${nextStep.description}` : 'Mixed practice',
      sessionTitle: `${module.title}${nextStep ? ` · ${nextStep.dutchTitle}` : ''}`,
      filter: { moduleId: module.id, stepId: nextStep?.id },
      tone: 'next',
    });
    break;
  }

  return recs.slice(0, limit);
}
