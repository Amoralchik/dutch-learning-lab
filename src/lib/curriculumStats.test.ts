import { describe, expect, it } from 'vitest';
import { filterCurriculum } from '../engine/curriculum';
import type { AttemptEvent } from './progress';
import { accuracyByRule, moduleProgress, recommendations, stageStatuses, weakAreas } from './curriculumStats';

function eventFor(exerciseId: string, correct: boolean, index: number): AttemptEvent {
  const exercise = filterCurriculum({}).find((entry) => entry.id === exerciseId)!;
  return {
    id: `e${index}`,
    at: 1_700_000_000_000 + index,
    kind: 'module',
    exerciseId,
    level: exercise.level,
    vocabIds: exercise.vocabIds,
    topicId: exercise.topicId,
    assistance: 1,
    revealed: false,
    firstTryCorrect: correct,
    solved: correct,
    selfAssessed: false,
    attempts: 1,
    points: correct ? 100 : 0,
    elapsedMs: 1000,
    answer: '',
    expected: '',
    moduleId: exercise.curriculum!.moduleId,
    format: exercise.curriculum!.format,
  };
}

const settings = { progression: 'guided' as const, stageThreshold: 0.6 };

describe('curriculum statistics', () => {
  it('reports a rule as weak after repeated first-try misses and recommends it first', () => {
    const ids = filterCurriculum({ ruleId: 'pf-hulpwerkwoord' }).slice(0, 4).map((exercise) => exercise.id);
    const events = ids.map((id, index) => eventFor(id, index === 0, index));
    const rule = accuracyByRule(events).find((row) => row.key === 'pf-hulpwerkwoord')!;
    expect(rule.attempts).toBe(4);
    expect(rule.accuracy).toBe(0.25);

    // Weakest first: a word missed every time can outrank the rule itself.
    const weak = weakAreas(events);
    const ruleArea = weak.find((area) => area.kind === 'rule');
    expect(ruleArea).toMatchObject({ key: 'pf-hulpwerkwoord', filter: { ruleId: 'pf-hulpwerkwoord' } });
    expect(weak.map((area) => area.accuracy)).toEqual([...weak.map((area) => area.accuracy)].sort((x, y) => x - y));

    const recs = recommendations(events, {}, settings);
    expect(recs[0]!.tone).toBe('weak');
    expect(recs.some((rec) => rec.filter.ruleId === 'pf-hulpwerkwoord')).toBe(true);
  });

  it('counts module progress from solved exercises only', () => {
    const [a, b] = filterCurriculum({ moduleId: 'family' });
    const events = [eventFor(a!.id, true, 0), eventFor(b!.id, false, 1)];
    const progress = moduleProgress('family', events, {});
    expect(progress.attempted).toBe(2);
    expect(progress.solved).toBe(1);
    expect(progress.accuracy).toBe(0.5);
  });

  it('never locks stages: guided recommends stage 1 only at the start, open recommends all', () => {
    const guided = stageStatuses([], {}, settings);
    expect(guided.filter((status) => status.recommended).map((status) => status.stage)).toEqual([1]);
    const open = stageStatuses([], {}, { ...settings, progression: 'open' });
    expect(open.every((status) => status.recommended)).toBe(true);
    // With nothing done, the first recommendation is to start the stage-1 module.
    expect(recommendations([], {}, settings)[0]).toMatchObject({ tone: 'next', filter: { moduleId: 'articles' } });
  });
});
